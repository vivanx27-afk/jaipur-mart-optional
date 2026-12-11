package com.jaipurmart.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.util.List;

/**
 * Jaipur Mart — Order & GST Invoice Engine (12% Handicraft Slab)
 * Handles subtotal calculation, complimentary shipping threshold (INR 1,999),
 * and inclusive GST extraction for artisanal goods.
 */
public class InvoiceService {

    private static final BigDecimal FREE_SHIPPING_THRESHOLD = new BigDecimal("1999.00");
    private static final BigDecimal STANDARD_SHIPPING = new BigDecimal("99.00");
    private static final BigDecimal GST_DIVISOR = new BigDecimal("1.12");

    public record LineItem(String name, String variant, int quantity, BigDecimal unitPrice) {
        public BigDecimal lineTotal() {
            return unitPrice.multiply(BigDecimal.valueOf(quantity));
        }
    }

    public record InvoiceSummary(
            String orderId,
            String customerName,
            String paymentMethod,
            BigDecimal subtotal,
            BigDecimal shipping,
            BigDecimal gstIncluded,
            BigDecimal grandTotal
    ) {}

    public InvoiceSummary generateInvoice(String customerName, String paymentMethod, List<LineItem> items) {
        BigDecimal subtotal = items.stream()
                .map(LineItem::lineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add)
                .setScale(2, RoundingMode.HALF_UP);

        BigDecimal shipping = (subtotal.compareTo(BigDecimal.ZERO) == 0 || subtotal.compareTo(FREE_SHIPPING_THRESHOLD) >= 0)
                ? BigDecimal.ZERO.setScale(2, RoundingMode.HALF_UP)
                : STANDARD_SHIPPING;

        BigDecimal grandTotal = subtotal.add(shipping).setScale(2, RoundingMode.HALF_UP);
        BigDecimal baseAmount = grandTotal.divide(GST_DIVISOR, 2, RoundingMode.HALF_UP);
        BigDecimal gstIncluded = grandTotal.subtract(baseAmount).setScale(2, RoundingMode.HALF_UP);

        String orderId = "JM-" + (Instant.now().toEpochMilli() % 1_000_000L);

        return new InvoiceSummary(
                orderId,
                customerName == null || customerName.isBlank() ? "Valued Guest" : customerName.trim(),
                paymentMethod == null ? "UPI" : paymentMethod,
                subtotal,
                shipping,
                gstIncluded,
                grandTotal
        );
    }
}
