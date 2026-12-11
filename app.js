const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const formatINR = n => '₹' + n.toLocaleString('en-IN');

const SITE_DATA = window.SITE_DATA || {};
const PHOTOS = SITE_DATA.PHOTOS || {};
const PHONE = SITE_DATA.PHONE || {};

/* Mandala SVG Generator */
function createMandala(size, strokeColor) {
  let petals = '';
  for (let i = 0; i < 12; i++) {
    petals += `<ellipse cx="50" cy="26" rx="6.5" ry="19" transform="rotate(${i * 30} 50 50)" fill="none" stroke="${strokeColor}" stroke-width="1.5"/>`;
  }
  for (let i = 0; i < 8; i++) {
    petals += `<circle cx="50" cy="${i % 2 ? 14 : 8}" r="1.8" transform="rotate(${i * 45} 50 50)" fill="${strokeColor}"/>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 100 100">${petals}<circle cx="50" cy="50" r="8" fill="${strokeColor}"/><circle cx="50" cy="50" r="40" fill="none" stroke="${strokeColor}" stroke-dasharray="3 4"/></svg>`;
}
$('#brand-mandala').innerHTML = createMandala(26, '#b58338');

/* Bespoke Architectural & Craft Vector Artwork (Replaces mismatched stock photos; automatically yields to PHOTOS[name] when you add real images) */
const PALETTES = [
  ['#4a0e22', '#8f2447', '#e6b86a'],
  ['#1d3557', '#3d6b99', '#d4a353'],
  ['#2d4a36', '#52795c', '#e6c88a'],
  ['#5c2018', '#a34828', '#f0c975'],
  ['#3b1d4a', '#703e85', '#e8b968'],
  ['#1f474d', '#3e7b82', '#e0b86b']
];

function getIllustratedPlate(title, category, seed = 0, label = '') {
  const [c1, c2, accent] = PALETTES[seed % PALETTES.length];
  let motif = '';

  if (/Forts|Palaces/.test(category)) {
    motif = `
      <circle cx="200" cy="72" r="28" fill="${accent}" opacity="0.28"/>
      <path d="M50,210 L50,145 L85,145 L85,112 Q115,78 145,112 L145,145 L175,145 L175,92 Q200,58 225,92 L225,145 L255,145 L255,112 Q285,78 315,112 L315,145 L350,145 L350,210 Z" fill="${c1}" opacity="0.88"/>
      <path d="M185,210 L185,155 Q200,132 215,155 L215,210 Z" fill="${accent}" opacity="0.75"/>
      <path d="M102,210 L102,165 Q115,148 128,165 L128,210 Z M272,210 L272,165 Q285,148 298,165 L298,210 Z" fill="${accent}" opacity="0.45"/>`;
  } else if (/Viewpoints/.test(category)) {
    motif = `
      <circle cx="200" cy="88" r="36" fill="${accent}" opacity="0.5"/>
      <path d="M0,210 L0,145 L95,95 L185,150 L285,85 L400,155 L400,210 Z" fill="${c1}" opacity="0.85"/>
      <path d="M0,210 L0,165 L130,125 L250,170 L400,120 L400,210 Z" fill="${c2}" opacity="0.65"/>`;
  } else if (/Gardens|Nature/.test(category)) {
    motif = `
      <circle cx="200" cy="105" r="56" fill="none" stroke="${accent}" stroke-width="1.2" stroke-dasharray="4 4"/>
      <path d="M200,45 Q230,95 200,155 Q170,95 200,45 Z" fill="${accent}" opacity="0.65"/>
      <path d="M145,105 Q195,75 255,105 Q195,135 145,105 Z" fill="${accent}" opacity="0.45"/>
      <rect x="40" y="168" width="320" height="42" fill="${c1}" opacity="0.7"/>`;
  } else if (/Rooftops|Cafes/.test(category)) {
    motif = `
      <path d="M70,190 L70,95 Q200,35 330,95 L330,190" fill="none" stroke="${accent}" stroke-width="2"/>
      <line x1="200" y1="55" x2="200" y2="95" stroke="${accent}" stroke-width="1.5"/>
      <ellipse cx="200" cy="106" rx="14" ry="18" fill="${accent}" opacity="0.8"/>
      <circle cx="200" cy="106" r="28" fill="${accent}" opacity="0.2"/>`;
  } else if (/Pottery/.test(category)) {
    motif = `
      <path d="M172,58 L228,58 L220,76 C252,96 254,148 224,174 L176,174 C146,148 148,96 180,76 Z" fill="#1d4e89" stroke="${accent}" stroke-width="2"/>
      <circle cx="200" cy="124" r="24" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 3"/>
      <circle cx="200" cy="124" r="10" fill="${accent}"/>`;
  } else if (/Textiles/.test(category)) {
    motif = `
      <rect x="95" y="42" width="210" height="126" rx="2" fill="none" stroke="${accent}" stroke-width="1.5"/>
      <g fill="${accent}" opacity="0.72">
        <circle cx="145" cy="82" r="12"/><circle cx="200" cy="82" r="12"/><circle cx="255" cy="82" r="12"/>
        <circle cx="145" cy="128" r="12"/><circle cx="200" cy="128" r="12"/><circle cx="255" cy="128" r="12"/>
      </g>`;
  } else if (/Jewellery/.test(category)) {
    motif = `
      <path d="M135,55 Q200,165 265,55" fill="none" stroke="${accent}" stroke-width="3"/>
      <polygon points="200,115 216,135 200,158 184,135" fill="${accent}"/>
      <circle cx="164" cy="102" r="6" fill="#fff" opacity="0.85"/>
      <circle cx="236" cy="102" r="6" fill="#fff" opacity="0.85"/>`;
  } else if (/Footwear/.test(category)) {
    motif = `
      <path d="M105,135 Q150,135 190,115 Q245,95 290,72 Q280,125 240,148 Q165,165 105,135 Z" fill="${accent}" opacity="0.85"/>
      <path d="M135,132 Q185,125 235,105" fill="none" stroke="${c1}" stroke-width="2" stroke-dasharray="4 3"/>`;
  } else {
    motif = `
      <circle cx="200" cy="105" r="46" fill="none" stroke="${accent}" stroke-width="1.5"/>
      <circle cx="200" cy="105" r="30" fill="none" stroke="${accent}" stroke-width="1" stroke-dasharray="3 3"/>
      <polygon points="200,72 212,105 200,138 188,105" fill="${accent}" opacity="0.8"/>`;
  }

  return `
    <div class="plate-art" style="background:linear-gradient(135deg, ${c1}, ${c2});">
      <svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect x="12" y="12" width="376" height="186" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
        ${motif}
      </svg>
      ${label ? `<span class="plate-label">${label}</span>` : ''}
    </div>`;
}

function renderMedia(name, category, seed = 0, photoIdx = 0, label = '') {
  const customPhoto = PHOTOS[name] && PHOTOS[name][photoIdx];
  if (customPhoto) {
    return `<img src="${customPhoto}" alt="${name}" loading="lazy">`;
  }
  return getIllustratedPlate(name, category, seed, label);
}

/* Toast */
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2400);
}

/* Theme Persistence */
const savedTheme = localStorage.getItem('jm_theme');
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
$('#theme-btn').onclick = () => {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const next = isDark ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('jm_theme', next);
};

/* DATA: PLACES */
const PLACES = `Amber Palace (Amer Fort)|Forts & Palaces|Hilltop sandstone fort with Sheesh Mahal, courtyards and grand gates.|₹200 Indian / ₹1,000 Foreign
Hawa Mahal|Forts & Palaces|Five-storey pink sandstone facade with 953 jharokhas.|₹100 / ₹600
The City Palace|Forts & Palaces|Royal residence with Mubarak Mahal, Chandra Mahal and ornate gates.|₹300–400 / ₹1,000–1,250
Jal Mahal|Forts & Palaces|Water palace in the middle of Man Sagar Lake.|Free (promenade view)
Jantar Mantar|Forts & Palaces|18th-century astronomical observatory with giant stone instruments.|₹100 / ₹600
Albert Hall Museum|Forts & Palaces|Indo-Saracenic museum in Ram Niwas Garden, lit up at night.|₹100 / ₹600
Patrika Gate|Forts & Palaces|Colourful painted ceremonial gate at Jawahar Circle.|Free
Birla Mandir|Forts & Palaces|White marble Laxmi Narayan temple at the base of Moti Dungri.|Free
Galtaji Temple (Monkey Temple)|Forts & Palaces|Ancient pilgrimage site with natural springs in a rocky ravine.|Free (₹50 camera)
Panna Meena ka Kund|Forts & Palaces|Symmetrical historic stepwell near Amber Fort.|Free
Isarlat (Sargasooli)|Forts & Palaces|Seven-storey victory tower with 360° Old City views.|Composite or ₹50 / ₹200
Gatore Ki Chhatriyan|Forts & Palaces|Royal cenotaphs with marble domes below Nahargarh.|₹30 / ₹100
Nahargarh Fort|Viewpoints|Highest 360° panorama over the Pink City and Man Sagar Lake.|₹100 / ₹600
Nahargarh Sunset Point|Viewpoints|West-facing ramparts by Kali Burj and the Padao terrace.|Free
Maggie Point (View Point Nahargarh)|Viewpoints|Roadside hilltop overlook with top-down Jal Mahal views.|Free
Surya Mandir (Galta)|Viewpoints|Hilltop temple for sunrise and sunset over the valley.|Free
Jaigarh Fort|Viewpoints|Eagle’s Nest viewpoint over Amber Fort and Maota Lake.|₹150–200 / ₹200–700
Charan Mandir|Viewpoints|Quiet hilltop temple and sunrise spot between the forts.|Free
Sisodia Rani ka Bagh|Gardens & Nature|Multi-tiered 18th-century garden with fountains and wall murals.|₹50–100 / ₹200–300
Vidyadhar Bagh|Gardens & Nature|Terraced valley garden with pavilions and evening lights.|₹50–100 / ₹200–300
Kesar Kyari Garden|Gardens & Nature|Star-shaped Mughal garden on an island in Maota Lake.|Free (outer view)
Sagar Lake Amer|Gardens & Nature|Secluded twin reservoir in the forested hills behind Amber.|Free
Jai Niwas Garden|Gardens & Nature|Lush City Palace garden leading to Govind Dev Ji Temple.|Free
Chandlai Lake|Gardens & Nature|Peaceful reservoir known for winter flamingos and migratory birds.|Free
Smriti Van|Gardens & Nature|Biodiversity park with trails and hilltop viewpoints.|₹20–50
Central Park|Gardens & Nature|Urban green space with musical fountain and walking tracks.|Free
Nahargarh Biological Park|Gardens & Nature|Wildlife sanctuary with a Lion Safari bus.|₹50 / ₹300
Jhalana Leopard Safari|Gardens & Nature|Urban leopard reserve; 4x4 jeep safaris.|₹3,500–6,000 per jeep
GARH Rooftop Cafe|Rooftops & Cafes|Pure-veg rooftop opposite illuminated Amber Fort.|Pay for food
Dagla – The Rooftop|Rooftops & Cafes|5th-floor haveli terrace with 360° Pink City skyline.|Pay for food
SKYZA Rooftop Lounge|Rooftops & Cafes|8th-floor open-air lounge in C-Scheme.|Pay for food
Padao Open Air Restaurant|Rooftops & Cafes|Cliffside terrace inside Nahargarh Fort over the city lights.|Pay for food
The Tattoo Cafe & Lounge|Rooftops & Cafes|Rooftop cafe directly across from Hawa Mahal.|Pay for food
Wind View Cafe|Rooftops & Cafes|Casual rooftop with close-up Hawa Mahal facade views.|Pay for food
Chokhi Dhani Village|Culture & Bazaars|Ethnic Rajasthani village with folk shows and thali dinner.|₹1,100–1,900 (with dinner)
Anokhi Museum of Hand Printing|Culture & Bazaars|Restored haveli showing block-printing techniques.|₹50 / ₹100
Jawahar Kala Kendra|Culture & Bazaars|Charles Correa-designed arts centre with galleries and cafe.|Free
Masala Chowk|Culture & Bazaars|Open-air street food court at Ram Niwas Garden.|₹10–20 entry
Johri Bazaar|Culture & Bazaars|Historic market for jewellery, gemstones and traditional wear.|Free
Bapu Bazaar|Culture & Bazaars|Busy market for textiles, mojris and handicrafts.|Free
Tripolia Bazaar|Culture & Bazaars|Market for lac bangles, brassware and carpets.|Free`.split('\n').map(line => {
  const [name, cat, desc, fee] = line.split('|');
  return { name, cat, desc, fee, isFree: /^Free/.test(fee) };
});

/* DATA: PRODUCTS */
const PRODUCTS = `1|Blue Pottery Vase|Pottery|Amer Road Studio|1800|Blue Pottery Art Centre, Amer Road|1|
2|Blue Pottery Coaster Set|Pottery|Amer Road Studio|250|Blue Pottery Art Centre, Amer Road|1|Set of 4,Set of 6
3|Sanganeri Block-Print Bedsheet|Textiles|Sikar House|650|Sanganer Master Printers|0|Double,King
4|Bagru Print Fabric (per m)|Textiles|Sikar House|300|Bagru Dabu Artisans|0|
5|Jaipuri Razai Quilt|Textiles|Sireh Deori Bazaar|1800|Sireh Deori Quilt Makers|0|Single,Double,King
6|Bandhani Silk Dupatta|Textiles|Kishanpole Bazaar|800|Kishanpole Tie-Dye Guild|0|
7|Camel-Leather Mojri|Footwear|Bapu Bazaar|750|Bapu Bazaar Cobblers|0|UK 6,UK 7,UK 8,UK 9,UK 10
8|Embroidered Designer Jutti|Footwear|Nehru Bazaar|1800|Nehru Bazaar Embroiderers|0|UK 5,UK 6,UK 7,UK 8
9|Kundan Necklace Set|Jewellery|Johri Bazaar|4500|Johri Bazaar Jewellers|0|
10|Meenakari Silver Earrings|Jewellery|Johri Bazaar|1200|Johri Bazaar Meenakars|0|
11|Lac Bangles Set|Jewellery|Tripolia Bazaar|450|Tripolia Lac Artisans|1|2.4,2.6,2.8
12|Ghewar Gift Box|Food & Spice|Nehru Bazaar|550|Jaipur Heritage Halwais|0|500g,1kg
13|Dal Baati Churma Mix|Food & Spice|Bapu Bazaar|320|Rajasthani Kitchens|0|
14|Mathania Red Chilli Powder|Food & Spice|Bapu Bazaar|180|Mathania Growers|0|250g,500g
15|Jaipuri Ruh Khus Attar|Food & Spice|Nehru Bazaar|650|Old City Attar Houses|1|
16|Kathputli Puppet Pair|Decor & Gifts|Bapu Bazaar|300|Kathputli Puppeteers|0|
17|Brass Diya Lamp|Decor & Gifts|Tripolia Bazaar|1400|Tripolia Brass Workers|0|
18|Makrana Marble Elephant|Decor & Gifts|Chandpole Bazaar|2200|Chandpole Marble Carvers|1|
19|Carved Wooden Camel|Decor & Gifts|Kishanpole Bazaar|450|Kishanpole Woodcarvers|0|
20|Royal Festive Hamper|Decor & Gifts|Bapu Bazaar|1599|Curated by Jaipur Mart|0|`.split('\n').map(line => {
  const [id, name, cat, market, price, artisan, fragile, variants] = line.split('|');
  return {
    id: +id,
    name,
    cat,
    market,
    price: +price,
    artisan,
    fragile: fragile === '1',
    variants: variants ? variants.split(',') : []
  };
});

/* DATA: MARKETS */
const MARKETS = [
  ['Street Bazaars (Negotiable)', [
    ['Bapu Bazaar', 'Mojris, puppets, block-print bedsheets, razais, blue pottery', '₹150–2,500'],
    ['Kishanpole Bazaar', 'Wooden furniture and showpieces, Bandhani textiles', '₹150–5,000+'],
    ['Tripolia Bazaar', 'Lac bangles, brassware, copper utensils, dhurries', '₹200–10,000+'],
    ['Chandpole Bazaar', 'Marble statues, miniature paintings, carpets, turbans', '₹300–50,000+'],
    ['Sireh Deori Bazaar', 'Light razais, camel-leather bags, embroidered pouches', '₹250–4,000'],
    ['Nehru Bazaar', 'Cushion covers, budget juttis, block prints, attars', '₹200–2,000'],
    ['Johri Bazaar', 'Kundan, Meenakari, silver jewellery, Bandhej and Leheriya sarees', '₹500–50,000+'],
    ['Sikar House (Haaji Market)', 'Wholesale Sanganeri and Bagru fabrics, bedsheets, kurtas', '₹200–1,200']
  ]],
  ['Fixed-Price Emporiums', [
    ['Rajasthali (MI Road)', 'Certified blue pottery, paintings, brassware, carpets', '₹180–25,000+'],
    ['Jaipur Blue Pottery Art Centre (Amer Rd)', 'Handmade quartz blue pottery tiles, mugs, planters', '₹150–5,000'],
    ['Chokhi Dhani Kalagram (Tonk Rd)', 'Terracotta, wooden temples, brass lamps, decor', '₹250–15,000'],
    ['Bubber Handicrafts House', 'Antique-finish brass, wall decor, gifts', '₹300–10,000']
  ]],
  ['Luxury Design Showrooms', [
    ['Anantaya Jaipur (Narain Niwas)', 'Thikri mirror-inlay tables, Dhokra sculptures, designer brass', '₹1,650–1,85,000+'],
    ['Marwar Handicrafts (Amer Rd)', 'Makrana marble statues, sandstone artefacts, rosewood furniture', '₹5,000–2,00,000+'],
    ['Rajgharana Handicrafts (Raja Park)', 'Gold-leaf marble plates, German silver, carved furniture', '₹1,500–75,000+'],
    ['Bubber Handicrafts INC & Anokha Shilpkar', 'Religious idols, luxury brass sculptures, high-finish decor', '₹2,000–60,000+']
  ]]
];

/* DATA: HOTELS */
const HOTELS = `Amber & Jaigarh|Budget|Hotel Amer Classic (4.3★)|₹644|Free breakfast, Wi-Fi, near Amber
Amber & Jaigarh|Budget|Hotel Amer Fort (4.3★)|₹1,315|Opposite Maota Lake and fort entrance
Amber & Jaigarh|Mid-Range|Hotel Royal Amer (4.2★)|₹2,641|Rooftop fort views, outdoor pool
Amber & Jaigarh|Boutique|Hotel Surya Haveli (4.6★)|Heritage rooms|Steps from Sun Gate, pool, 3 dining venues
Nahargarh|Budget|Shri Jagannath Palace Hotel (5.0★)|₹700|At the base of Nahargarh hill road
Nahargarh|Budget|Hostel Ivory (4.7★)|₹893|Quiet Brahampuri, 2 km away
Nahargarh|Budget|The Hosteller Bam Jaipur (4.8★)|₹1,005|Rooftop pool and cafe, Nahargarh views
Jal Mahal|Budget|Hotel Lake Palace Jaipur (4.2★)|₹1,778|Across the road from Jal Mahal
Jal Mahal|Mid-Range|Hotel Jaipur Heritage (4.5★)|₹2,215|Rooftop dining and pool
Jal Mahal|Upscale|LilyPool The Heritage (4.1★)|₹5,109|Pool, folk shows, 10% off F&B
Jal Mahal|Resort|Club Mahindra Resort (4.2★)|₹6,779|Haveli-style resort, 1.4 km away
Pink City|Budget|Jaipur View (4.4★)|₹1,035|Old City rooftop views, 24h desk
Pink City|Budget|Hotel Khandaka Palace (4.6★)|₹1,164|50 m from Hawa Mahal
Pink City|Mid-Range|Jaipur The Lodge B&B (4.1★)|₹1,827|Walk to City Palace and Hawa Mahal
Pink City|Boutique|Bloom Boutique Chelon Haveli (4.6★)|₹9,729|Palace Suite with upgrade
Albert Hall & Bazaars|Budget|Hotel Rajdeep (3.7★)|₹960|Steps from Bapu Bazaar
Albert Hall & Bazaars|Mid-Range|Hotel Jaisingh Palace (4.1★)|₹2,510|Off MI Road, Nahargarh views
Albert Hall & Bazaars|Upscale|Hotel Indo Prime (4.6★)|₹4,654|Walk to Bapu Bazaar and Albert Hall
Birla Mandir|Mid-Range|Hotel Sukhvilas (4.5★)|₹1,773|Quiet garden next to Birla Mandir
Birla Mandir|Mid-Range|Hotel Dodas Palace (4.1★)|₹2,538|Lively Raja Park, 1 km away
Birla Mandir|Upscale|Rajasthan Palace Boutique (4.6★)|₹9,254|Heritage architecture, rooftop pool
Birla Mandir|Luxury|Rambagh Palace (4.7★)|~₹37,196 avg|Former Maharaja residence on 47 acres
Sisodia & Vidyadhar Bagh|Budget|Sneh Deep Guest House (4.2★)|₹899|Free breakfast, home-style meals
Sisodia & Vidyadhar Bagh|Mid-Range|Broadway Inn (3.7★)|₹2,335|Rooftop pool, near Agra Road
Sisodia & Vidyadhar Bagh|Boutique|Sunar Bagh (4.6★)|Check live dates|Restored palace by the gardens
Patrika Gate|Budget|The Orion Express (4.2★)|₹1,123|Clean rooms, Malviya Nagar
Patrika Gate|Budget|Hotel Royal Empire (3.9★)|₹1,320|Rooftop pool, free breakfast
Patrika Gate|Mid-Range|Treebo Anchorage (3.9★)|₹1,876|Free breakfast and Wi-Fi, 5 min away`.split('\n').map(l => l.split('|'));

/* PERSISTENT STATE */
let cart = JSON.parse(localStorage.getItem('jm_cart') || '{}');
let wishlist = new Set(JSON.parse(localStorage.getItem('jm_wish') || '[]'));

function saveState() {
  localStorage.setItem('jm_cart', JSON.stringify(cart));
  localStorage.setItem('jm_wish', JSON.stringify([...wishlist]));
}

/* SCROLL REVEAL & ANIMATED COUNTERS */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

function observeReveals() {
  $$('.reveal:not(.in), .card:not(.reveal)').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
}

function animateCounters() {
  $$('[data-count-to]').forEach(el => {
    const target = Number(el.dataset.countTo);
    let start = null;
    const step = ts => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* RENDER HELPERS */
function renderPills(containerId, items, activeItem, onChange) {
  const el = $(containerId);
  el.innerHTML = items.map(label =>
    `<button class="pill${label === activeItem ? ' active' : ''}" data-val="${label}">${label}</button>`
  ).join('');
  el.onclick = e => {
    const btn = e.target.closest('.pill');
    if (!btn) return;
    el.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    onChange(btn.dataset.val);
  };
}

function placeCardHTML(p, idx) {
  return `
    <article class="card tilt-card" data-place="${idx}" style="cursor:pointer">
      <div class="card-media">
        ${renderMedia(p.name, p.cat, idx, 0, p.cat)}
      </div>
      <div class="card-body">
        <div class="meta-row">
          <span class="tag">${p.cat}</span>
          <span class="entry-badge ${p.isFree ? 'free' : 'paid'}">${p.isFree ? 'Free Entry' : 'Ticketed'}</span>
        </div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="card-footer">
          <span class="ticket-fee">${p.fee}</span>
          <span style="font-size:12px;color:var(--muted)">View Guide →</span>
        </div>
      </div>
    </article>`;
}

function productCardHTML(p) {
  const saved = wishlist.has(p.id);
  const variantSelect = p.variants.length
    ? `<select class="var-sel" data-var="${p.id}" style="padding:6px 8px;font-size:12px;border:1px solid var(--border);border-radius:var(--radius);background:var(--bg);margin-top:8px;">
        ${p.variants.map(v => `<option value="${v}">${v}</option>`).join('')}
       </select>`
    : '';

  return `
    <article class="card tilt-card">
      <button class="wish-btn${saved ? ' saved' : ''}" data-wish="${p.id}" title="Save item">${saved ? '♥' : '♡'}</button>
      <div class="card-media">
        ${renderMedia(p.name, p.cat, p.id, 0, p.market)}
      </div>
      <div class="card-body">
        <div class="meta-row">
          <span class="tag">${p.market}</span>
          <span class="tag" style="color:var(--gold)">${p.cat}</span>
        </div>
        <h3>${p.name}</h3>
        <p>Crafted by ${p.artisan}</p>
        ${p.fragile ? '<p class="fragile-note">Double-boxed fragile packaging included</p>' : ''}
        ${variantSelect}
        <div class="card-footer">
          <span class="price">${formatINR(p.price)}</span>
          <button class="btn sm magnetic" data-add="${p.id}">Add to Bag</button>
        </div>
      </div>
    </article>`;
}

/* HOME INIT */
const marqueeWords = 'Blue Pottery · Sanganeri Block Prints · Camel-Leather Mojris · Johri Kundan · Bandhani Silk · Jaipuri Razai · Ruh Khus Attar · Makrana Marble · ';
$('#marquee-track').textContent = marqueeWords.repeat(3);

$('#home-tiles').innerHTML = [
  ['places', 'Forts & Palaces', 'Architectural marvels & sunset viewpoints', 'Forts & Palaces', 0],
  ['shop', 'The Craft Mart', 'Blue pottery, textiles & heirloom jewellery', 'Pottery', 1],
  ['markets', 'Bazaar Directory', 'Where locals buy & price benchmarks', 'Textiles', 2],
  ['stay', 'Heritage Stays', 'Hotels & havelis near every landmark', 'Viewpoints', 3]
].map(([route, title, sub, cat, idx]) => `
  <a class="f-tile tilt-card" href="#/${route}">
    <div class="f-tile-art">${createMandala(62, '#b58338')}</div>
    <div>
      <h3>${title}</h3>
      <p>${sub}</p>
    </div>
  </a>`).join('');

const MOODS = {
  'Golden Hour & Sunsets': ['Nahargarh Sunset', 'Maggie', 'Surya Mandir', 'Padao'],
  'Royal Heritage': ['Amber', 'Hawa', 'The City', 'Jantar'],
  'Bazaars & Craft': ['Johri', 'Bapu', 'Tripolia', 'Anokhi'],
  'Culinary & Rooftops': ['Masala', 'GARH', 'Chokhi', 'Dagla'],
  'Gardens & Wildlife': ['Sagar', 'Chandlai', 'Vidyadhar', 'Jhalana']
};

function renderMood(moodKey) {
  const indices = MOODS[moodKey].map(prefix => PLACES.findIndex(p => p.name.startsWith(prefix)));
  $('#mood-grid').innerHTML = indices.filter(i => i >= 0).map(i => placeCardHTML(PLACES[i], i)).join('');
  observeReveals();
}
renderPills('#mood-pills', Object.keys(MOODS), 'Golden Hour & Sunsets', renderMood);
renderMood('Golden Hour & Sunsets');

$('#featured-crafts').innerHTML = PRODUCTS.slice(0, 8).map(productCardHTML).join('');

/* PLACES PAGE */
let placeFilter = 'All';
const placeCategories = [
  'All',
  `Free Entry (${PLACES.filter(p => p.isFree).length})`,
  `Ticketed (${PLACES.filter(p => !p.isFree).length})`
];

function renderPlaces() {
  const q = $('#place-search').value.toLowerCase();
  const list = PLACES.map((p, idx) => ({ p, idx })).filter(({ p }) => {
    const matchFilter = placeFilter === 'All' || (placeFilter.startsWith('Free') ? p.isFree : !p.isFree);
    const matchQuery = (p.name + p.desc + p.cat).toLowerCase().includes(q);
    return matchFilter && matchQuery;
  });
  $('#place-grid').innerHTML = list.map(({ p, idx }) => placeCardHTML(p, idx)).join('') || '<p>No landmarks match your search.</p>';
  observeReveals();
}
renderPills('#place-pills', placeCategories, 'All', v => { placeFilter = v; renderPlaces(); });
$('#place-search').oninput = renderPlaces;
renderPlaces();

/* SHOP PAGE */
let shopCat = 'All';
$('#shop-market').innerHTML = '<option value="">All Bazaars &amp; Studios</option>' +
  [...new Set(PRODUCTS.map(p => p.market))].map(m => `<option value="${m}">${m}</option>`).join('');

function renderShop() {
  const q = $('#shop-search').value.toLowerCase();
  const m = $('#shop-market').value;
  const list = PRODUCTS.filter(p =>
    (shopCat === 'All' || p.cat === shopCat) &&
    (!m || p.market === m) &&
    (p.name + p.artisan).toLowerCase().includes(q)
  );
  $('#shop-grid').innerHTML = list.map(productCardHTML).join('') || '<p>No crafts match your filter.</p>';
  observeReveals();
}
renderPills('#shop-pills', ['All', ...new Set(PRODUCTS.map(p => p.cat))], 'All', v => { shopCat = v; renderShop(); });
$('#shop-search').oninput = renderShop;
$('#shop-market').onchange = renderShop;
renderShop();

/* MARKETS PAGE */
$('#markets-list').innerHTML = MARKETS.map(([title, rows]) => `
  <h3 class="sub-heading reveal">${title}</h3>
  <div class="table-wrap reveal">
    <table>
      <thead><tr><th>Market / Studio</th><th>Specialties</th><th>Indicative Range</th></tr></thead>
      <tbody>
        ${rows.map(r => `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td class="ticket-fee">${r[2]}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>`).join('') + `
  <div class="buying-guide reveal">
    <h3>Artisan Price Benchmarks</h3>
    <p><strong>Blue Pottery:</strong> ₹150–350 for coasters; ₹600–3,500 for vases &amp; bowls · <strong>Jaipuri Razai:</strong> ₹900–2,000 cotton; ₹2,500–6,000 silk-velvet · <strong>Mojris:</strong> ₹400–900 street bazaar; ₹1,200–2,500 designer · <strong>Block Print:</strong> ₹200–350/m market; ₹500–1,500/m studio.</p>
  </div>`;

/* STAY PAGE */
let hotelTier = 'All';
function renderHotels() {
  $('#hotel-body').innerHTML = HOTELS.filter(h => hotelTier === 'All' || h[1] === hotelTier)
    .map(h => `<tr><td>${h[0]}</td><td><strong>${h[2]}</strong></td><td><span class="tag">${h[1]}</span></td><td class="ticket-fee">${h[3]}</td><td>${h[4]}</td></tr>`).join('');
}
renderPills('#hotel-pills', ['All', 'Budget', 'Mid-Range', 'Boutique', 'Upscale', 'Resort', 'Luxury'], 'All', v => { hotelTier = v; renderHotels(); });
renderHotels();

/* FLY-TO-BAG ANIMATION */
function flyToBag(sourceEl, labelText) {
  const start = sourceEl.getBoundingClientRect();
  const end = $('#cart-btn').getBoundingClientRect();
  const dot = document.createElement('div');
  dot.textContent = '✦';
  dot.style.cssText = `
    position: fixed; z-index: 200; pointer-events: none;
    left: ${start.left + start.width / 2}px; top: ${start.top}px;
    width: 26px; height: 26px; border-radius: 50%;
    background: var(--maroon); color: var(--gold-light);
    display: grid; place-items: center; font-size: 13px;
    box-shadow: 0 6px 18px rgba(74, 14, 34, 0.35);
  `;
  document.body.appendChild(dot);
  const dx = end.left - start.left;
  const dy = end.top - start.top;
  dot.animate([
    { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    { transform: `translate(${dx * 0.5}px, ${dy - 90}px) scale(1.25)`, offset: 0.45 },
    { transform: `translate(${dx}px, ${dy}px) scale(0.3)`, opacity: 0.2 }
  ], { duration: 680, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }).onfinish = () => dot.remove();
}

/* CART & WISHLIST LOGIC */
function getCartItems() {
  return Object.entries(cart).map(([key, qty]) => {
    const [idStr, variant] = key.split('::');
    const prod = PRODUCTS.find(p => p.id === +idStr);
    return prod ? { key, prod, variant: variant || '', qty } : null;
  }).filter(Boolean);
}

function getSubtotal() {
  return getCartItems().reduce((sum, item) => sum + item.prod.price * item.qty, 0);
}

function getShipping() {
  const s = getSubtotal();
  return s >= 1999 || s === 0 ? 0 : 99;
}

function updateBadgesAndDrawers() {
  const items = getCartItems();
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const cc = $('#cart-count');
  cc.textContent = totalQty;
  cc.dataset.count = totalQty;

  const wc = $('#wish-count');
  wc.textContent = wishlist.size;
  wc.dataset.count = wishlist.size;

  $('#cart-items').innerHTML = items.length ? items.map(({ key, prod, variant, qty }) => `
    <div class="drawer-item">
      <div class="drawer-thumb">${renderMedia(prod.name, prod.cat, prod.id)}</div>
      <div style="flex:1">
        <strong>${prod.name}</strong>${variant ? ` <span class="tag">(${variant})</span>` : ''}
        <div style="font-size:13px;color:var(--muted)">${formatINR(prod.price)}</div>
      </div>
      <div class="qty-ctrl">
        <button data-qty="${key}|-1">−</button>
        <span>${qty}</span>
        <button data-qty="${key}|1">+</button>
      </div>
    </div>`).join('') : '<p style="text-align:center;color:var(--muted);margin-top:60px;">Your shopping bag is currently empty.</p>';

  $('#cart-totals').innerHTML = `
    <div class="sum-row"><span>Subtotal</span><strong>${formatINR(getSubtotal())}</strong></div>
    <div class="sum-row"><span>Shipping (Complimentary over ₹1,999)</span><strong>${formatINR(getShipping())}</strong></div>
    <div class="sum-row" style="font-size:16px;margin-top:8px;padding-top:8px;border-top:1px solid var(--border)">
      <span>Estimated Total</span><strong style="color:var(--maroon)">${formatINR(getSubtotal() + getShipping())}</strong>
    </div>`;

  const savedProducts = PRODUCTS.filter(p => wishlist.has(p.id));
  $('#wish-items').innerHTML = savedProducts.length ? savedProducts.map(p => `
    <div class="drawer-item">
      <div class="drawer-thumb">${renderMedia(p.name, p.cat, p.id)}</div>
      <div style="flex:1">
        <strong>${p.name}</strong>
        <div style="font-size:13px;color:var(--muted)">${formatINR(p.price)} · ${p.market}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button class="btn sm" data-move-cart="${p.id}">Move to Bag</button>
        <button style="background:none;border:0;font-size:11px;color:var(--muted)" data-wish="${p.id}">Remove</button>
      </div>
    </div>`).join('') : '<p style="text-align:center;color:var(--muted);margin-top:60px;">Tap the heart icon on any piece to save it for later.</p>';

  updateDeliveryEstimate();
  saveState();
}

function updateDeliveryEstimate() {
  const pin = $('#pincode').value.trim();
  const box = $('#delivery-est');
  if (!/^\d{6}$/.test(pin)) { box.style.display = 'none'; return; }
  const isJaipur = pin.startsWith('302');
  const hasFragile = getCartItems().some(i => i.prod.fragile);
  box.style.display = 'block';
  box.textContent = `Estimated delivery in ${isJaipur ? '1–2 business days' : '4–6 business days'}${hasFragile ? ' · Includes double-boxed foam protection' : ''}.`;
}
$('#pincode').oninput = updateDeliveryEstimate;

function closeDrawers() {
  $('#cart-drawer').classList.remove('open');
  $('#wish-drawer').classList.remove('open');
  $('#veil').classList.remove('open');
}
$('#cart-btn').onclick = () => { closeDrawers(); $('#cart-drawer').classList.add('open'); $('#veil').classList.add('open'); };
$('#wish-btn').onclick = () => { closeDrawers(); $('#wish-drawer').classList.add('open'); $('#veil').classList.add('open'); };
$('#cart-close').onclick = $('#wish-close').onclick = $('#veil').onclick = closeDrawers;

/* GLOBAL CLICK DELEGATION */
document.addEventListener('click', e => {
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    const id = +addBtn.dataset.add;
    const prod = PRODUCTS.find(p => p.id === id);
    const card = addBtn.closest('.card');
    const varSel = card ? card.querySelector('.var-sel') : null;
    const variant = varSel ? varSel.value : (prod.variants[0] || '');
    const key = variant ? `${id}::${variant}` : `${id}`;
    cart[key] = (cart[key] || 0) + 1;
    flyToBag(addBtn, prod.name);
    updateBadgesAndDrawers();
    toast(`${prod.name}${variant ? ` (${variant})` : ''} added to bag`);
    return;
  }

  const moveBtn = e.target.closest('[data-move-cart]');
  if (moveBtn) {
    const id = +moveBtn.dataset.moveCart;
    const prod = PRODUCTS.find(p => p.id === id);
    const variant = prod.variants[0] || '';
    const key = variant ? `${id}::${variant}` : `${id}`;
    cart[key] = (cart[key] || 0) + 1;
    wishlist.delete(id);
    updateBadgesAndDrawers();
    renderShop();
    $('#featured-crafts').innerHTML = PRODUCTS.slice(0, 8).map(productCardHTML).join('');
    toast(`Moved ${prod.name} to bag`);
    return;
  }

  const wishBtn = e.target.closest('[data-wish]');
  if (wishBtn) {
    const id = +wishBtn.dataset.wish;
    if (wishlist.has(id)) wishlist.delete(id); else wishlist.add(id);
    updateBadgesAndDrawers();
    renderShop();
    $('#featured-crafts').innerHTML = PRODUCTS.slice(0, 8).map(productCardHTML).join('');
    return;
  }

  const qtyBtn = e.target.closest('[data-qty]');
  if (qtyBtn) {
    const [key, delta] = qtyBtn.dataset.qty.split('|');
    cart[key] = (cart[key] || 0) + Number(delta);
    if (cart[key] <= 0) delete cart[key];
    updateBadgesAndDrawers();
    return;
  }

  const placeCard = e.target.closest('[data-place]');
  if (placeCard) {
    openPlaceDetail(+placeCard.dataset.place);
    return;
  }
});

/* MODAL & BACKEND-READY CHECKOUT */
function openModal(html) { $('#modal-box').innerHTML = html; $('#modal').classList.add('open'); }
function closeModal() { $('#modal').classList.remove('open'); }
$('#modal').onclick = e => { if (e.target.id === 'modal' || e.target.dataset.close) closeModal(); };

$('#bulk-quote-btn').onclick = () => {
  openModal(`
    <h2>Bulk &amp; Wedding Commissions</h2>
    <p style="color:var(--muted);font-size:14px">Direct artisan pricing for wedding favours, hospitality gifts, and bespoke orders.</p>
    <label>Your Name</label><input id="bq-name" placeholder="Full name">
    <label>Craft &amp; Estimated Quantity</label><input id="bq-qty" placeholder="e.g., 100 Blue Pottery Coaster Sets">
    <label>Occasion</label><select><option>Wedding Favours</option><option>Corporate Gifting</option><option>Interior / Hospitality</option></select>
    <div style="display:flex;gap:10px;margin-top:20px">
      <button class="btn" id="bq-send">Submit Inquiry</button>
      <button class="btn outline" data-close="1">Cancel</button>
    </div>`);
  $('#bq-send').onclick = () => { closeModal(); toast('Inquiry received. Our Jaipur studio will reply shortly.'); };
};

$('#checkout-btn').onclick = () => {
  if (!getSubtotal()) { toast('Your shopping bag is empty.'); return; }
  closeDrawers();
  openModal(`
    <h2>Checkout</h2>
    <p style="color:var(--muted);font-size:13px">Connects to <code>InvoiceService.java</code> / <code>app.py</code> when hosted on backend, or generates instant local GST invoice on GitHub Pages.</p>
    <label>Recipient Name</label><input id="chk-name" placeholder="Full name">
    <label>Delivery Address &amp; Pincode</label><input id="chk-addr" placeholder="Street, City, Pincode">
    <label>Payment Method</label>
    <div class="pay-methods">
      <label><input type="radio" name="pay" value="UPI" checked> UPI</label>
      <label><input type="radio" name="pay" value="Card"> Credit / Debit Card</label>
      <label><input type="radio" name="pay" value="COD"> Cash on Delivery</label>
    </div>
    <p style="margin-top:18px;font-size:16px"><strong>Payable Total: ${formatINR(getSubtotal() + getShipping())}</strong></p>
    <div style="display:flex;gap:10px;margin-top:16px">
      <button class="btn" id="place-order-btn">Confirm Order</button>
      <button class="btn outline" data-close="1">Cancel</button>
    </div>`);

  $('#place-order-btn').onclick = async () => {
    const name = $('#chk-name').value.trim() || 'Valued Guest';
    const addr = $('#chk-addr').value.trim() || 'Jaipur, Rajasthan';
    const method = document.querySelector('[name="pay"]:checked').value;
    const itemsSnapshot = getCartItems();
    const subTotal = getSubtotal();
    const shipCost = getShipping();
    const grandTotal = subTotal + shipCost;
    const gstIncluded = Math.round(grandTotal - grandTotal / 1.12);
    let orderId = 'JM-' + Date.now().toString().slice(-6);
    let engineNote = 'Client GST Engine';

    // Attempt Python/Java backend API if running locally or via Docker
    try {
      const resp = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: name,
          address: addr,
          paymentMethod: method,
          items: itemsSnapshot.map(i => ({ name: i.prod.name, variant: i.variant, qty: i.qty, price: i.prod.price }))
        })
      });
      if (resp.ok) {
        const data = await resp.json();
        if (data.orderId) orderId = data.orderId;
        engineNote = 'Java InvoiceService Verified';
      }
    } catch (_) {
      // Fallback seamlessly when hosted on static GitHub Pages
    }

    cart = {};
    updateBadgesAndDrawers();

    openModal(`
      <span class="eyebrow">Order Confirmed · ${engineNote}</span>
      <h2>Thank you, ${name}</h2>
      <p style="color:var(--muted);font-size:14px">Reference <strong>${orderId}</strong> · Settled via ${method} · Delivering to ${addr}</p>
      <div class="order-steps">
        <div class="done"><i>✓</i>Confirmed</div>
        <div><i>2</i>Artisan Pack</div>
        <div><i>3</i>Dispatched</div>
        <div><i>4</i>Delivered</div>
      </div>
      <h3 style="margin:18px 0 10px;font-size:20px">Tax Invoice</h3>
      <table style="min-width:0;border:1px solid var(--border)">
        <tbody>
          ${itemsSnapshot.map(i => `<tr><td>${i.prod.name}${i.variant ? ` (${i.variant})` : ''} × ${i.qty}</td><td style="text-align:right">${formatINR(i.prod.price * i.qty)}</td></tr>`).join('')}
          <tr><td>Shipping</td><td style="text-align:right">${formatINR(shipCost)}</td></tr>
          <tr><td>GST 12% (Inclusive)</td><td style="text-align:right">${formatINR(gstIncluded)}</td></tr>
          <tr><td><strong>Total Paid</strong></td><td style="text-align:right"><strong>${formatINR(grandTotal)}</strong></td></tr>
        </tbody>
      </table>
      <div class="no-print" style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap">
        <button class="btn" onclick="window.print()">Print / Save Invoice PDF</button>
        <button class="btn outline" data-close="1">Continue Browsing</button>
      </div>`);
  };
};

/* PLACE DETAIL OVERLAY */
const AREA_RULES = [
  ['Amber & Jaigarh', /Amber|Amer|Jaigarh|Panna|Kesar|Sagar|Anokhi|GARH/],
  ['Nahargarh', /Nahargarh|Gatore|Maggie|Charan|Padao/],
  ['Jal Mahal', /Jal Mahal/],
  ['Albert Hall & Bazaars', /Albert|Bapu|Masala|Central|SKYZA|Jawahar Kala/],
  ['Birla Mandir', /Birla|Smriti|Jhalana|Galta|Surya Mandir/],
  ['Sisodia & Vidyadhar Bagh', /Sisodia|Vidyadhar/],
  ['Patrika Gate', /Patrika|Chokhi|Chandlai/]
];
const getArea = name => (AREA_RULES.find(r => r[1].test(name)) || ['Pink City'])[0];

const RESTAURANTS = {
  'Amber & Jaigarh': [['GARH Rooftop Cafe', 'Vegetarian rooftop dining overlooking illuminated Amber Fort'], ['1135 AD', 'Royal Rajasthani fine dining inside Amber Palace'], ['Shahi Rasoda', 'Traditional local thali and regional dishes']],
  'Nahargarh': [['Padao Open Air Restaurant', 'Cliffside terrace inside Nahargarh Fort'], ['Maggie Point Overlook', 'Hilltop tea and snacks overlooking Jal Mahal']],
  'Jal Mahal': [['Rainbow Restaurant', 'Classic family dining along Amer Road']],
  'Albert Hall & Bazaars': [['Masala Chowk', 'Curated open-air street food courtyard'], ['SKYZA Rooftop Lounge', '8th-floor evening lounge in C-Scheme']],
  'Birla Mandir': [['Suvarna Mahal (Rambagh Palace)', 'Historic palace dining room'], ['Chokhi Dhani Village', 'Traditional Rajasthani thali and folk performances']],
  'Sisodia & Vidyadhar Bagh': [['Laxmi Misthan Bhandar (LMB)', 'Iconic Johri Bazaar vegetarian dining & sweets']],
  'Patrika Gate': [['Chokhi Dhani Village', 'Ethnic village dining and cultural performances']],
  'Pink City': [['Laxmi Misthan Bhandar (LMB)', 'Heritage sweets and thali in Johri Bazaar'], ['The Tattoo Cafe & Lounge', 'Terrace directly facing Hawa Mahal'], ['Wind View Cafe', 'Close-up facade views of Hawa Mahal']]
};

function closePlaceDetail() {
  $('#detail-view').classList.remove('open');
  document.body.style.overflow = '';
}

function openPlaceDetail(idx) {
  const p = PLACES[idx];
  const area = getArea(p.name);
  const nearbyHotels = HOTELS.filter(h => h[0] === area);
  const nearbyFood = RESTAURANTS[area] || RESTAURANTS['Pink City'];
  const galleryCaptions = ['Architectural Facade', 'Courtyard & Grounds', 'Evening Atmosphere'];

  const dv = $('#detail-view');
  dv.innerHTML = `
    <div class="detail-container">
      <button class="btn outline sm" id="close-detail-btn">← Back to Guide</button>
      <div class="detail-hero">
        <div class="detail-hero-media">${renderMedia(p.name, p.cat, idx, 0, p.name)}</div>
        <div class="detail-hero-info">
          <span class="entry-badge ${p.isFree ? 'free' : 'paid'}">${p.isFree ? 'Free Entry' : 'Ticketed Monument'}</span>
          <h2>${p.name}</h2>
          <p>${p.desc}</p>
          <p style="font-size:14px;color:var(--ink)"><strong>Entry Tariff:</strong> ${p.fee}</p>
          <p style="font-size:13px"><strong>District:</strong> ${area}</p>
          <div class="contact-links" style="justify-content:flex-start;margin-top:16px">
            <a class="contact-pill" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.name + ' Jaipur')}">Open in Google Maps ↗</a>
          </div>
        </div>
      </div>

      <div class="gallery-grid">
        ${galleryCaptions.map((cap, k) => `
          <div class="gal-item" data-gal-idx="${k}">
            ${renderMedia(p.name, p.cat, idx + k, k, cap)}
            <span>${cap}</span>
          </div>`).join('')}
      </div>

      <div class="filter-bar" id="detail-tabs"></div>
      <div id="detail-tab-body"></div>
    </div>`;

  const tabs = {
    'Nearby Stays': () => nearbyHotels.map(h => {
      const cleanName = h[2].replace(/\s*\(.*?\)\s*$/, '');
      const tel = PHONE[cleanName] ? `tel:${PHONE[cleanName]}` : `https://www.google.com/search?q=${encodeURIComponent(cleanName + ' Jaipur phone')}`;
      return `<div class="nearby-item">
        <div><strong>${h[2]}</strong><p>${h[4]} · <span class="tag">${h[1]}</span></p></div>
        <div style="text-align:right">
          <div class="price">${h[3]} / night</div>
          <div class="contact-links">
            <a class="contact-pill" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanName + ' Jaipur')}">Map</a>
            <a class="contact-pill" ${PHONE[cleanName] ? '' : 'target="_blank" rel="noopener"'} href="${tel}">Call</a>
          </div>
        </div>
      </div>`;
    }).join(''),
    'Dining & Rooftops': () => nearbyFood.map(r => `
      <div class="nearby-item">
        <div><strong>${r[0]}</strong><p>${r[1]}</p></div>
        <div class="contact-links">
          <a class="contact-pill" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r[0] + ' Jaipur')}">Directions ↗</a>
        </div>
      </div>`).join('')
  };

  renderPills('#detail-tabs', Object.keys(tabs), 'Nearby Stays', key => {
    $('#detail-tab-body').innerHTML = tabs[key]();
  });
  $('#detail-tab-body').innerHTML = tabs['Nearby Stays']();
  $('#close-detail-btn').onclick = closePlaceDetail;

  dv.scrollTop = 0;
  requestAnimationFrame(() => dv.classList.add('open'));
  document.body.style.overflow = 'hidden';
}

/* GLOBAL SEARCH */
$('#search-btn').onclick = () => {
  const ov = $('#search-overlay');
  ov.classList.toggle('open');
  if (ov.classList.contains('open')) $('#global-q').focus();
};
$('#search-close').onclick = () => $('#search-overlay').classList.remove('open');

$('#global-q').oninput = e => {
  const q = e.target.value.trim().toLowerCase();
  const res = $('#global-results');
  if (!q) { res.innerHTML = ''; return; }
  const matchedPlaces = PLACES.map((p, idx) => ({ p, idx }))
    .filter(({ p }) => (p.name + p.cat + p.desc).toLowerCase().includes(q)).slice(0, 4)
    .map(({ p, idx }) => `<div class="sr-item" data-go-place="${idx}"><span>${p.name}</span><small>${p.cat} · ${p.isFree ? 'Free' : 'Ticketed'}</small></div>`);
  const matchedProds = PRODUCTS
    .filter(p => (p.name + p.cat + p.market).toLowerCase().includes(q)).slice(0, 4)
    .map(p => `<div class="sr-item" data-go-prod="${p.name}"><span>${p.name}</span><small>${formatINR(p.price)} · ${p.market}</small></div>`);
  res.innerHTML = matchedPlaces.concat(matchedProds).join('') || '<div class="sr-item"><span>No matching landmarks or crafts</span></div>';
};

document.addEventListener('click', e => {
  const gp = e.target.closest('[data-go-place]');
  if (gp) {
    $('#search-overlay').classList.remove('open');
    $('#global-q').value = '';
    openPlaceDetail(+gp.dataset.goPlace);
  }
  const gc = e.target.closest('[data-go-prod]');
  if (gc) {
    $('#search-overlay').classList.remove('open');
    $('#global-q').value = '';
    $('#shop-search').value = gc.dataset.goProd;
    renderShop();
    location.hash = '#/shop';
  }
});

/* ROUTER WITH CURTAIN SWEEP */
const PAGES = ['home', 'places', 'shop', 'markets', 'stay'];
let currentRoute = '';

function handleRoute() {
  const raw = location.hash.replace('#/', '') || 'home';
  const activeId = PAGES.includes(raw) ? raw : 'home';
  if (activeId === currentRoute) return;
  const isFirstLoad = !currentRoute;
  currentRoute = activeId;

  const activate = () => {
    $$('.page').forEach(p => p.classList.toggle('active', p.id === activeId));
    $$('nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#/' + activeId));
    window.scrollTo({ top: 0, behavior: 'instant' });
    observeReveals();
    if (activeId === 'home') animateCounters();
  };

  if (isFirstLoad) {
    activate();
  } else {
    const curtain = $('#page-curtain');
    curtain.classList.remove('sweep');
    void curtain.offsetWidth;
    curtain.classList.add('sweep');
    setTimeout(activate, 290);
  }
}
window.addEventListener('hashchange', handleRoute);
handleRoute();

/* SUBTLE 3D CARD TILT & MAGNETIC BUTTONS (Throttled via rAF) */
let activeTilt = null;
let activeMag = null;
let pointerScheduled = false;
let lastPointerEvent = null;

window.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  lastPointerEvent = e;
  if (pointerScheduled) return;
  pointerScheduled = true;

  requestAnimationFrame(() => {
    pointerScheduled = false;
    const ev = lastPointerEvent;
    if (!ev) return;

    const card = ev.target.closest && ev.target.closest('.tilt-card');
    if (activeTilt && activeTilt !== card) {
      activeTilt.style.transform = '';
    }
    activeTilt = card;
    if (card) {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
    }

    const mag = ev.target.closest && ev.target.closest('.magnetic');
    if (activeMag && activeMag !== mag) {
      activeMag.style.transform = '';
    }
    activeMag = mag;
    if (mag) {
      const r = mag.getBoundingClientRect();
      const dx = ((ev.clientX - r.left) / r.width - 0.5) * 8;
      const dy = ((ev.clientY - r.top) / r.height - 0.5) * 6;
      mag.style.transform = `translate(${dx}px, ${dy}px)`;
    }
  });
}, { passive: true });

/* SCROLL PROGRESS & HERO PARALLAX */
window.addEventListener('scroll', () => {
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  $('#progress').style.width = (window.scrollY / max) * 100 + '%';
  const sun = $('.arch-sun');
  if (sun && window.scrollY < 700) {
    sun.style.transform = `translateY(${window.scrollY * 0.16}px)`;
  }
}, { passive: true });

/* AMBIENT CANVAS: DRIFTING JAIPUR KITES (PATANG) & GOLDEN DUST */
(function initAmbientCanvas() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = $('#bg-canvas');
  const ctx = canvas.getContext('2d');
  let W = 0, H = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const kiteColors = ['#9e2a4b', '#b58338', '#4a0e22', '#3b6344'];
  const kiteCount = W < 700 ? 3 : 6;
  const kites = Array.from({ length: kiteCount }, (_, i) => ({
    x: Math.random() * W,
    y: Math.random() * H,
    size: 13 + Math.random() * 11,
    color: kiteColors[i % kiteColors.length],
    phase: Math.random() * Math.PI * 2,
    speed: 0.18 + Math.random() * 0.22
  }));

  const dustCount = W < 700 ? 18 : 36;
  const dust = Array.from({ length: dustCount }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.8 + Math.random() * 1.4,
    speed: 0.12 + Math.random() * 0.25,
    phase: Math.random() * Math.PI * 2
  }));

  let tick = 0;
  function renderLoop() {
    requestAnimationFrame(renderLoop);
    tick++;
    ctx.clearRect(0, 0, W, H);

    // Golden Palace Dust Motes
    dust.forEach(m => {
      m.y -= m.speed;
      m.x += Math.sin(tick / 90 + m.phase) * 0.25;
      if (m.y < -8) { m.y = H + 8; m.x = Math.random() * W; }
      ctx.fillStyle = 'rgba(181, 131, 56, 0.28)';
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Drifting Jaipur Kites
    kites.forEach(k => {
      k.x += k.speed * 1.25;
      k.y -= k.speed * 0.45 + Math.sin(tick / 95 + k.phase) * 0.22;
      if (k.x > W + 50 || k.y < -60) {
        k.x = -50;
        k.y = H * (0.35 + Math.random() * 0.6);
      }
      ctx.save();
      ctx.translate(k.x, k.y);
      ctx.rotate(Math.sin(tick / 75 + k.phase) * 0.16 + 0.32);
      ctx.globalAlpha = 0.26;
      ctx.fillStyle = k.color;
      ctx.beginPath();
      ctx.moveTo(0, -k.size);
      ctx.lineTo(k.size * 0.65, 0);
      ctx.lineTo(0, k.size * 0.95);
      ctx.lineTo(-k.size * 0.65, 0);
      ctx.closePath();
      ctx.fill();

      // Bamboo spars & tail
      ctx.strokeStyle = '#4a0e22';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, -k.size); ctx.lineTo(0, k.size * 0.95);
      ctx.moveTo(-k.size * 0.65, 0); ctx.lineTo(k.size * 0.65, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, k.size * 0.95);
      for (let s = 1; s <= 6; s++) {
        ctx.lineTo(Math.sin(tick / 14 + s) * (s * 1.1), k.size * 0.95 + s * k.size * 0.34);
      }
      ctx.stroke();
      ctx.restore();
    });
  }
  renderLoop();
})();

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closePlaceDetail();
    closeModal();
    closeDrawers();
    $('#search-overlay').classList.remove('open');
  }
});

updateBadgesAndDrawers();
observeReveals();
