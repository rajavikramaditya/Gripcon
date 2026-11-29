// Static site generator for GRIPCON. Run: node tools/build.mjs  (writes HTML into repo root)
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
import { readFileSync as rf } from 'node:fs';
const CFG = (() => { const w = {}; new Function('window', rf(join(ROOT, 'assets/js/config.js'), 'utf8'))(w); return w.GRIPCON; })();
const SITE_URL = 'https://gripcon.vercel.app'; // change when the final domain is connected
const LD = '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'GRIPCON', alternateName: 'GRIPCON by The Homez', url: SITE_URL, logo: SITE_URL + '/assets/img/logo-full.png', slogan: 'Building Trust Creating Homes', telephone: CFG.phone, address: { '@type': 'PostalAddress', addressLocality: 'Orai', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' } }) + '</script>';

const ic = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" ${extra} aria-hidden="true">${d}</svg>`;
const I = {
  link: ic('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>'),
  shield: ic('<path d="M12 3 4 6v6c0 5 3.4 8.2 8 9 4.6-.8 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>'),
  snow: ic('<path d="M12 2v20M4.2 7l15.6 10M19.8 7 4.2 17"/><path d="m9 4 3 2 3-2M9 20l3-2 3 2"/>'),
  trowel: ic('<path d="M3 20 14 9"/><path d="m13 6 5 5 3-3-5-5z"/><path d="M3 20h5"/>'),
  clock: ic('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>'),
  thumb: ic('<path d="M7 11v9H4v-9z"/><path d="M7 11l4-8c1.5 0 2.5 1 2.5 2.5V9H19a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7"/>'),
  drop: ic('<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>'),
  layers: ic('<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>'),
  leaf: ic('<path d="M5 19c0-9 5-14 15-15 0 10-5 15-14 15z"/><path d="M5 19c3-5 6-8 10-10"/>'),
  home: ic('<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'),
  check: ic('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
  x: ic('<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>'),
  arrow: ic('<path d="M4 12h16M14 6l6 6-6 6"/>'),
  phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>'),
  pin: ic('<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
  mail: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  bath: ic('<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V6a2 2 0 0 1 4 0"/><path d="M7 19l-1 2M17 19l1 2"/>'),
  kitchen: ic('<path d="M5 10h14v8a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M3 10h18M9 6h6M12 3v3"/>'),
  floor: ic('<path d="M3 8h18v12H3z"/><path d="M3 14h18M9 8v12M15 14v6M13 8v6"/>'),
  wall: ic('<path d="M3 4h18v16H3z"/><path d="M3 9h18M3 14h18M9 4v5M15 9v5M9 14v6"/>'),
  stairs: ic('<path d="M3 20h5v-5h5v-5h5V5h3"/>'),
  building: ic('<path d="M5 21V4h9v17M14 9h5v12"/><path d="M8 8h3M8 12h3M8 16h3"/>'),
  ruler: ic('<path d="m3 17 14-14 4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>'),
  whatsapp: ic('<path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .7a4 4 0 0 1-2-2l.7-1-1-2z"/>'),
  up: ic('<path d="m6 15 6-6 6 6"/>'),
};

const SITE = 'GRIPCON';
const TAG = 'Building Trust. Creating Homes.';
const NAV = [
  ['index.html', 'Home'], ['products.html', 'Products'], ['applications.html', 'Applications'],
  ['calculator.html', 'Calculator'], ['about.html', 'About'], ['faq.html', 'FAQ'],
];

const PRODUCTS = {
  '303': {
    slug: 'product-303.html', img: 'assets/img/g303.png', dark: false,
    code: '303', name: 'Tile Adhesive', sub: 'For interior wall tiles',
    type: 'Type 1', pitch: 'The everyday interior wall-tile adhesive — a strong, easy-to-apply bond for bathrooms, kitchens and living-room walls.',
    chips: ['Type 1', 'Interior wall tiles', '20 kg pack'],
    packFeat: [['link', 'Strong Bond'], ['shield', 'High Adhesion'], ['wall', 'For Interior Wall Tiles'], ['trowel', 'Easy Application'], ['clock', 'Long Durability']],
    packIcons: ['Easy to use', 'Water resistant', 'Interior use only', 'Eco friendly'],
    uses: ['Ceramic and glazed wall tiles on interior walls', 'Bathroom, kitchen and living-room wall cladding', 'Dry interior areas on sound, clean cement plaster or concrete', 'Residential apartments, villas and independent houses'],
    notFor: ['Exterior or façade fixing', 'Floors and heavy-traffic areas (choose G307)', 'Continuously immersed areas such as swimming pools'],
    spec: [['Product', 'GRIPCON 303 — Tile Adhesive'], ['Classification', 'Type 1 (as printed on pack)'], ['Intended use', 'Interior wall tiles'], ['Net weight', '20 kg (when packed)'], ['Pack highlights', 'Easy to use · Water resistant · Interior use only · Eco friendly']],
  },
  g307: {
    slug: 'product-g307.html', img: 'assets/img/g307.png', dark: true,
    code: 'G307', name: 'Floor & Wall Tile Adhesive', sub: 'For floor and wall tiles',
    type: 'Type 2 · C2T', pitch: 'The all-rounder — an upgraded Type 2 (C2T) adhesive for both floor and wall tiles, with good coverage and frost resistance.',
    chips: ['Type 2 · C2T', 'Floor & wall', 'Frost resistant', '20 kg pack'],
    packFeat: [['link', 'Strong Bond'], ['shield', 'High Adhesion'], ['snow', 'Frost Resistant'], ['trowel', 'Easy Application'], ['clock', 'Long Durability']],
    packIcons: ['Easy to use', 'Water resistant', 'Good coverage', 'Eco friendly'],
    uses: ['Floor and wall tiles — ceramic, porcelain and vitrified', 'Living areas, bedrooms, kitchens and bathrooms', 'Commercial interiors such as showrooms, shops and offices', 'Projects where a higher-grade (C2T) adhesive is specified'],
    notFor: ['Substrates that are loose, dusty, oily or structurally unsound', 'Constant water immersion (use a dedicated pool system)', 'Movement joints — never tile across them'],
    spec: [['Product', 'GRIPCON G307 — Floor and Wall Tile Adhesive'], ['Classification', 'Type 2 · C2T (as printed on pack)'], ['Intended use', 'Floor and wall tiles'], ['Net weight', '20 kg (when packed)'], ['Pack highlights', 'Easy to use · Water resistant · Good coverage · Eco friendly · Frost resistant']],
  },
};

const FAQ = [
  ['What is tile adhesive and how is it different from sand–cement mortar?', 'Tile adhesive is a factory-blended, cement-based powder with polymers and fine fillers. You only add clean water. It is spread as a thin, uniform bed with a notched trowel, whereas traditional sand–cement mortar is mixed on site and laid thick. Because the blend is controlled, adhesive gives a more consistent bond, less hollow sound and less wastage.'],
  ['Which GRIPCON product should I choose?', 'Use GRIPCON 303 (Type 1) for interior wall tiles. Use GRIPCON G307 (Type 2 · C2T) when you are fixing floor tiles or both floor and wall tiles, or whenever you want the higher-grade option. If you are unsure, try our product selector on the home page or ask your dealer.'],
  ['How much adhesive do I need?', 'Coverage depends on the tile size, the trowel notch size and how flat the surface is. Use our coverage calculator for a quick estimate — it assumes typical thin-bed coverage and adds a wastage allowance. Always confirm with the technical data sheet and your applicator.'],
  ['Can I fix tiles over old tiles?', 'Yes, in many cases, provided the old tiles are firmly bonded, clean, degreased and roughened/primed as recommended. Remove any loose or hollow-sounding tiles first. For critical areas speak to us before starting.'],
  ['How do I mix and apply it?', 'Add the powder to clean water in the recommended ratio on the pack, mix to a lump-free paste, let it rest briefly and re-mix. Spread with the straight edge of a trowel, comb with the notched edge, and press each tile firmly with a slight twisting motion. Fix only as much area as you can tile before a skin forms.'],
  ['When can I grout and walk on the tiles?', 'Wait until the adhesive has cured as stated on the pack or data sheet before grouting and light foot traffic. Allow longer in cold or humid conditions and for heavy loads.'],
  ['What does “Type 1” and “Type 2 · C2T” mean?', 'These are performance classes for cementitious tile adhesives. Type 2 is the higher-performance class, generally intended for denser tiles and more demanding conditions. The “T” indicates reduced slip, so tiles stay in place on vertical surfaces. GRIPCON 303 is Type 1; GRIPCON G307 is Type 2 · C2T.'],
  ['Where can I buy GRIPCON?', 'GRIPCON is brought to you by The Homez, Orai. Use the enquiry form or call us for the nearest stockist, bulk project pricing and delivery.'],
];

const cfg = '<script src="assets/js/config.js"></script>';

const head = (title, desc, page) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#02140d">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="${SITE_URL}/assets/img/banner-duo.jpg">
<meta property="og:url" content="${SITE_URL}/${page === 'index' ? '' : page + '.html'}">
<link rel="canonical" href="${SITE_URL}/${page === 'index' ? '' : page + '.html'}">
<link rel="icon" href="assets/img/icon.png" type="image/png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Exo+2:ital,wght@0,600;0,700;0,800;1,700;1,800&family=Inter:wght@400;500;600;700&family=Noto+Sans+Devanagari:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
${page === 'index' ? LD : ''}
</head>
<body data-page="${page}">`;

const header = (active) => `
<header class="hdr" id="hdr"><div class="wrap">
  <a class="brand" href="index.html" aria-label="GRIPCON home"><img src="assets/img/wordmark.png" alt="GRIPCON — Building Trust Creating Homes" width="190" height="46"></a>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span></button>
  <nav class="nav" id="nav">
    ${NAV.map(([h, l]) => `<a href="${h}"${h === active ? ' class="on"' : ''}>${l}</a>`).join('')}
    <a class="btn btn-primary" href="contact.html">Enquire Now</a>
  </nav>
</div></header>`;

const footer = () => `
<footer class="ftr"><div class="wrap">
  <div class="fgrid">
    <div><img src="assets/img/logo-full.png" alt="GRIPCON by The Homez" width="140" height="70" style="height:90px;width:auto"><p>Premium tile adhesive engineered for strong bonds and lasting finishes. ${TAG}</p></div>
    <div><h5>Explore</h5><ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
    <div><h5>Products</h5><ul><li><a href="product-303.html">GRIPCON 303</a></li><li><a href="product-g307.html">GRIPCON G307</a></li><li><a href="calculator.html">Coverage Calculator</a></li><li><a href="contact.html">Dealer Enquiry</a></li></ul></div>
    <div><h5>Contact</h5><ul>
      <li data-addr></li>
      <li data-hide-empty="phone"><a data-phone href="#"></a></li>
      <li data-hide-empty="email"><a data-email href="#"></a></li>
    </ul></div>
  </div>
  <div class="fbot"><span>© <span id="yr">2026</span> GRIPCON · A brand by The Homez, Orai. All rights reserved.</span><span><a href="privacy-policy.html">Privacy Policy</a> · <a href="terms-and-conditions.html">Terms &amp; Conditions</a></span></div>
  <p class="fnote">ISO 9001:2015 certified company · Specifications as per product pack &amp; technical data sheet.</p>
  <p class="credit">Designed &amp; developed by <b>OrbitCore</b></p>
</div></footer>
<div class="fab"><a class="up" id="up" href="#" aria-label="Back to top">${I.up}</a><a class="call" id="callfab" href="contact.html" aria-label="Call us" style="display:none">${I.phone}</a><a href="contact.html" id="wa" aria-label="WhatsApp enquiry" target="_blank" rel="noopener">${I.whatsapp}</a></div>
${cfg}<script src="assets/js/main.js"></script>
</body></html>`;

const rv = (n = 0) => `rv${n ? ' d' + n : ''}`;

const ctaBlock = `
<section class="section"><div class="wrap"><div class="cta rv">
  <span class="eyebrow">Let’s build together</span>
  <h2>Planning a project? Get the right adhesive, right on time.</h2>
  <p class="lead">Talk to The Homez team for dealer pricing, bulk orders and on-site guidance.</p>
  <div class="hero-cta"><a class="btn btn-primary" href="contact.html">Send an Enquiry ${I.arrow}</a><a class="btn btn-ghost" href="products.html">View Products</a></div>
</div></div></section>`;

const prodCard = (k) => {
  const p = PRODUCTS[k];
  return `<a class="pcard ${p.dark ? 'dark' : ''} ${rv(k === 'g307' ? 2 : 0)}" href="${p.slug}">
  <div class="pstage"><span class="ptag">${p.type}</span><img src="${p.img}" alt="GRIPCON ${p.code} ${p.name} 20 kg bag" loading="lazy"></div>
  <div class="pbody"><h3>GRIP<span>CON</span> ${p.code}</h3><p>${p.pitch}</p>
  <div class="chips">${p.chips.map((c, i) => `<span class="chip${i === 0 ? ' y' : ''}">${c}</span>`).join('')}</div>
  <span class="link-arrow">View details ${I.arrow}</span></div></a>`;
};

const page = (file, title, desc, active, body) => writeFileSync(join(ROOT, file), head(title, desc, file.replace('.html', '')) + header(active) + body + footer());

/* ---------- HOME ---------- */
page('index.html', 'GRIPCON — Premium Tile Adhesive | Building Trust Creating Homes', 'GRIPCON premium tile adhesive by The Homez, Orai. 303 for interior wall tiles and G307 (Type 2 · C2T) for floor and wall tiles. 20 kg packs, ISO 9001:2015 certified company.', 'index.html', `
<section class="hs" id="hs" aria-roledescription="carousel" aria-label="GRIPCON highlights">
  <div class="hs-track">
    <div class="hs-slide s1 active"><div class="wrap"><div class="hero-copy">
      <span class="eyebrow">Premium Tiles Adhesive · by The Homez</span>
      <h1>Strong Bonds.<span class="lime">Lasting Homes.</span></h1>
      <p class="hindi">हर ब्लॉक को दे मज़बूत जोड़</p>
      <p class="lead">GRIPCON is a premium tile adhesive range engineered for a secure, even bond — from bathroom walls to living-room floors.</p>
      <div class="hero-cta"><a class="btn btn-primary" href="products.html">Explore Products ${I.arrow}</a><a class="btn btn-ghost" href="contact.html">Find a Dealer</a></div>
    </div></div></div>
    <a class="hs-slide s-img" href="products.html" style="--bg:url(../img/banner-duo.jpg)" aria-label="Explore GRIPCON products">
      <img src="assets/img/banner-duo.jpg" alt="GRIPCON 303 and G307 premium tiles adhesive — हर ब्लॉक को दे मज़बूत जोड़" width="1600" height="900">
      <div class="hs-cap"><h2>Two grades. Every tiling job.</h2><span class="btn btn-primary">Explore Products ${I.arrow}</span></div></a>
    <a class="hs-slide s-img" href="applications.html" style="--bg:url(../img/banner-wide.jpg)" aria-label="How to apply GRIPCON">
      <img src="assets/img/banner-wide.jpg" alt="The right adhesive for tile and stone installation — GRIPCON" width="1600" height="800">
      <div class="hs-cap"><h2>The right adhesive for tile &amp; stone installation.</h2><span class="btn btn-primary">How to apply ${I.arrow}</span></div></a>
    <div class="hs-slide s4"><div class="wrap s4-grid">
      <div class="hero-copy">
        <span class="eyebrow">New · Type 2 · C2T</span>
        <h2 class="h1like">GRIPCON <span class="lime">G307</span></h2>
        <p class="hindi">फ़्लोर और वॉल, दोनों के लिए</p>
        <p class="lead">Floor and wall tile adhesive with good coverage and frost resistance — the all-rounder for homes and commercial interiors.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="product-g307.html">View G307 ${I.arrow}</a><a class="btn btn-ghost" href="calculator.html">Coverage Calculator</a></div>
      </div>
      <div class="s4-bag"><img src="assets/img/g307.png" alt="GRIPCON G307 floor and wall tile adhesive, 20 kg bag"></div>
    </div></div>
  </div>
  <button class="hs-arrow prev" aria-label="Previous slide">${I.arrow}</button><button class="hs-arrow next" aria-label="Next slide">${I.arrow}</button>
  <div class="hs-dots" role="tablist" aria-label="Choose slide"></div>
</section>

<div class="trust"><div class="wrap">
  <div class="trust-i">${I.shield}<div>ISO 9001:2015<small>Quality certified company</small></div></div>
  <div class="trust-i">${I.layers}<div>Type 1 &amp; Type 2 · C2T<small>Two grades, one trusted brand</small></div></div>
  <div class="trust-i">${I.home}<div>Floor &amp; Wall<small>Made for homes and projects</small></div></div>
  <div class="trust-i">${I.leaf}<div>20 kg Packs<small>Easy to use · Eco friendly</small></div></div>
</div></div>

<section class="section"><div class="wrap">
  <div class="head center"><span class="eyebrow rv">Why GRIPCON</span><h2 class="rv d1">Built to <span class="lime">grip.</span> Made to last.</h2><p class="lead rv d2">Every bag is formulated around the five things that decide whether tiles stay beautiful for years.</p></div>
  <div class="feat-row">
    ${[['link', 'Strong Bond', 'A firm grip that holds tiles securely to the surface.'], ['shield', 'High Adhesion', 'Reliable adhesion to prepared cement-based surfaces.'], ['snow', 'Frost Resistant', 'G307 is built to stay firm through cold conditions.'], ['trowel', 'Easy Application', 'Smooth, workable paste that spreads and combs easily.'], ['clock', 'Long Durability', 'A lasting finish that keeps tiles in place for years.']].map(([i, t, d], n) => `<div class="feat ${rv(n % 4 + 1)}">${I[i]}<h4>${t}</h4><p>${d}</p></div>`).join('')}
  </div>
</div></section>

<section class="section alt"><div class="wrap">
  <div class="head"><span class="eyebrow rv">Our Range</span><h2 class="rv d1">Two grades. <span class="lime">Every tiling job.</span></h2><p class="lead rv d2">Pick the adhesive that matches your tile and surface — or let our selector guide you.</p></div>
  <div class="prod-grid">${prodCard('303')}${prodCard('g307')}</div>
</div></section>

<section class="section"><div class="wrap">
  <div class="sel rv" id="selector">
    <div>
      <span class="eyebrow">Product Selector</span>
      <h2 style="margin:14px 0 8px">What are you <span class="lime">tiling?</span></h2>
      <p class="lead">Tap the option closest to your job and see the GRIPCON that fits.</p>
      <div class="opts" role="group" aria-label="Choose application">
        <button class="opt" data-pick="303">${I.wall} Interior wall tiles — bathroom, kitchen, living room</button>
        <button class="opt" data-pick="g307">${I.floor} Floor tiles — rooms, kitchens, passages</button>
        <button class="opt" data-pick="g307">${I.layers} Floor and wall together / vitrified or porcelain tiles</button>
        <button class="opt" data-pick="g307">${I.building} Commercial space — showroom, shop, office</button>
      </div>
    </div>
    <div class="result" id="result" aria-live="polite"><img src="assets/img/g307.png" alt="" style="opacity:.25;filter:grayscale(1)"><p>Your recommendation will appear here.</p></div>
  </div>
</div></section>

<section class="section paper"><div class="wrap">
  <div class="head center"><span class="eyebrow rv">The smarter way to fix tiles</span><h2 class="rv d1">Tile adhesive vs. <span style="color:#4a6b00">traditional mortar</span></h2><p class="lead rv d2">Replacing site-mixed sand–cement with a factory-blended adhesive is one of the simplest upgrades to the quality of a tiling job.</p></div>
  <div class="vs">
    <div class="vs-col rv"><h3>Sand–cement mortar</h3><ul class="no">
      ${['Thick bed of 20–40 mm adds weight and wall load', 'Mix quality varies with sand, water and labour', 'Tiles often need soaking and tapping to settle', 'Higher chance of hollow spots under tiles', 'Slower — more material handling and curing time'].map(t => `<li>${I.x}<span>${t}</span></li>`).join('')}</ul></div>
    <div class="vs-col win rv d2"><h3>GRIPCON tile adhesive</h3><ul>
      ${['Thin bed of just a few millimetres — lighter and cleaner', 'Factory-controlled blend: just add clean water', 'No soaking of tiles, simple to spread with a notched trowel', 'Consistent contact for a firm, even bond', 'Faster fixing, tidier site and less wastage'].map(t => `<li>${I.check}<span>${t}</span></li>`).join('')}</ul></div>
  </div>
</div></section>

<section class="section"><div class="wrap">
  <div class="head"><span class="eyebrow rv">Applications</span><h2 class="rv d1">Wherever tiles go, <span class="lime">GRIPCON holds.</span></h2></div>
  <div class="app-grid">
    ${[['bath', 'Bathrooms', 'Wall tiles in bathrooms and washrooms.', '303 · G307'], ['kitchen', 'Kitchens', 'Backsplash and counter-side walls, plus kitchen floors.', '303 · G307'], ['floor', 'Living Floors', 'Rooms, halls and passages with ceramic or vitrified tiles.', 'G307'], ['building', 'Commercial', 'Showrooms, shops, offices and public interiors.', 'G307']].map(([i, t, d, f], n) => `<div class="app ${rv(n + 1)}">${I[i]}<h4>${t}</h4><p>${d}</p><span class="for">Use ${f}</span></div>`).join('')}
  </div>
  <p style="margin-top:28px"><a class="link-arrow" href="applications.html">All applications &amp; how to apply ${I.arrow}</a></p>
</div></section>

<section class="section alt"><div class="wrap"><div class="quality">
  <div class="seal rv"><div><b>ISO</b><b style="font-size:1.4rem;margin:6px 0">9001:2015</b><span>Certified Company</span></div></div>
  <div class="rv d1"><span class="eyebrow">Quality you can trust</span>
    <h2 style="margin:14px 0 12px">Backed by a <span class="lime">certified</span> quality system.</h2>
    <p class="lead">GRIPCON is produced by an ISO 9001:2015 certified company, with consistency from batch to batch as the goal of every bag.</p>
    <ul class="qlist">${['Consistent, factory-blended formulation', 'Clearly classified: Type 1 and Type 2 · C2T', 'Packed in 20 kg bags for easy handling', 'Dealer and project support from The Homez'].map(t => `<li>${I.check}<span>${t}</span></li>`).join('')}</ul>
  </div>
</div></div></section>

<section class="section paper"><div class="wrap"><div class="about">
  <div class="about-img rv"><img src="assets/img/banner-duo.jpg" alt="GRIPCON 303 and G307 tile adhesive bags" loading="lazy"></div>
  <div class="rv d2"><span class="eyebrow">The Brand</span>
    <h2 style="margin:14px 0 16px">GRIPCON by <span style="color:#4a6b00">The Homez</span></h2>
    <p class="muted">GRIPCON is the new tile-adhesive brand from The Homez, Orai, led by <b>Sanchay Gupta</b>. Our promise is in the tagline — <i>Building Trust, Creating Homes</i> — a product you can rely on, and a team that stands behind every bag.</p>
    <div class="statrow"><div class="stat"><b>2</b><span>Products in the range</span></div><div class="stat"><b>20 kg</b><span>Convenient pack size</span></div><div class="stat"><b>ISO</b><span>9001:2015 certified</span></div></div>
    <p style="margin-top:28px"><a class="btn btn-primary" href="about.html">About GRIPCON ${I.arrow}</a></p>
  </div>
</div></div></section>
${ctaBlock}`);

/* ---------- PRODUCTS ---------- */
page('products.html', 'Products — GRIPCON 303 & G307 Tile Adhesive', 'Explore the GRIPCON tile adhesive range: 303 (Type 1) for interior wall tiles and G307 (Type 2 · C2T) for floor and wall tiles.', 'products.html', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Products</div><h1>Tile <span class="lime">Adhesives</span></h1><p class="lead">A focused range of premium cement-based adhesives for ceramic, porcelain and vitrified tiles.</p></div></section>
<section class="section"><div class="wrap">
  <div class="prod-grid">${prodCard('303')}${prodCard('g307')}</div>
</div></section>
<section class="section paper"><div class="wrap">
  <div class="head"><span class="eyebrow">Side by side</span><h2>Compare the <span style="color:#4a6b00">range</span></h2></div>
  <div class="tw"><table class="cmp">
    <thead><tr><th></th><th>GRIPCON 303</th><th>GRIPCON G307</th></tr></thead>
    <tbody>
      <tr><th>Name</th><td>Tile Adhesive</td><td>Floor and Wall Tile Adhesive</td></tr>
      <tr><th>Classification</th><td>Type 1</td><td>Type 2 · C2T</td></tr>
      <tr><th>Best for</th><td>Interior wall tiles</td><td>Floor and wall tiles</td></tr>
      <tr><th>Frost resistant</th><td>—</td><td>Yes</td></tr>
      <tr><th>Interior use only</th><td>Yes</td><td>—</td></tr>
      <tr><th>Water resistant</th><td>Yes</td><td>Yes</td></tr>
      <tr><th>Coverage</th><td>—</td><td>Good coverage</td></tr>
      <tr><th>Easy to use · Eco friendly</th><td>Yes</td><td>Yes</td></tr>
      <tr><th>Pack size</th><td>20 kg</td><td>20 kg</td></tr>
    </tbody></table></div>
  <p class="note" style="margin-top:14px">Details shown are as printed on the product packs. Refer to the technical data sheet for complete performance data.</p>
</div></section>${ctaBlock}`);

/* ---------- PRODUCT DETAIL ---------- */
for (const k of Object.keys(PRODUCTS)) {
  const p = PRODUCTS[k];
  const other = PRODUCTS[k === '303' ? 'g307' : '303'];
  page(p.slug, `GRIPCON ${p.code} ${p.name} — ${p.type}`, `${p.pitch} ${p.type}, 20 kg pack.`, 'products.html', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / <a href="products.html">Products</a> / ${p.code}</div><h1>GRIP<span class="lime">CON</span> ${p.code}</h1><p class="lead">${p.name} — ${p.sub.toLowerCase()}.</p></div></section>
<section class="section"><div class="wrap"><div class="pd">
  <div class="pd-stage ${p.dark ? 'dark' : ''}"><img src="${p.img}" alt="GRIPCON ${p.code} 20 kg bag"></div>
  <div>
    <span class="eyebrow">${p.type}</span>
    <h2 style="margin:14px 0 12px">${p.sub}</h2>
    <p class="lead">${p.pitch}</p>
    <div class="chips" style="margin-top:18px">${p.chips.map((c, i) => `<span class="chip${i === 0 ? ' y' : ''}">${c}</span>`).join('')}</div>
    <div class="block"><h3>Key features</h3><div class="feat-row sm">${p.packFeat.map(([i, t]) => `<div class="feat">${I[i]}<h4>${t}</h4></div>`).join('')}</div>
    <p class="note" style="margin-top:12px">Also: ${p.packIcons.join(' · ')}</p></div>
    <div class="block"><h3>Specifications</h3><table class="spec"><tbody>${p.spec.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>
      <p class="note">Full technical data (pot life, open time, bond strength, mixing ratio, coverage) is available in the technical data sheet — ask your dealer or send an enquiry.</p></div>
    <div class="block"><h3>Suitable for</h3><ul class="ticks">${p.uses.map(t => `<li>${I.check}<span>${t}</span></li>`).join('')}</ul></div>
    <div class="block"><h3>Not intended for</h3><ul class="ticks x">${p.notFor.map(t => `<li>${I.x}<span>${t}</span></li>`).join('')}</ul></div>
    <div class="hero-cta" style="margin-top:36px"><a class="btn btn-primary" href="contact.html?product=${p.code}">Enquire about ${p.code} ${I.arrow}</a><a class="btn btn-ghost" href="calculator.html">Coverage Calculator</a></div>
  </div>
</div></div></section>
<section class="section alt"><div class="wrap"><div class="head"><span class="eyebrow">Also in the range</span><h2>GRIPCON <span class="lime">${other.code}</span></h2></div><div class="prod-grid">${prodCard(k === '303' ? 'g307' : '303')}<div class="about" style="grid-template-columns:1fr;align-content:center"><p class="lead">${k === '303' ? 'Need a floor-grade adhesive as well? G307 handles floor and wall tiles with Type 2 · C2T performance.' : 'Only fixing interior wall tiles? GRIPCON 303 is a dependable Type 1 option for dry interior walls.'}</p><p><a class="link-arrow" href="products.html">Compare both ${I.arrow}</a></p></div></div></div></section>`);
}

/* ---------- APPLICATIONS ---------- */
page('applications.html', 'Applications & How to Apply — GRIPCON Tile Adhesive', 'Where to use GRIPCON 303 and G307, and a step-by-step guide to fixing tiles with a notched trowel for a long-lasting finish.', 'applications.html', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Applications</div><h1>Applications &amp; <span class="lime">How to apply</span></h1><p class="lead">Where each GRIPCON adhesive belongs, and the best-practice steps for a lasting finish.</p></div></section>
<section class="section"><div class="wrap">
  <div class="head"><span class="eyebrow">Where to use</span><h2>Solutions for <span class="lime">every space</span></h2></div>
  <div class="app-grid">
    ${[['bath', 'Bathrooms & washrooms', 'Wall tiles in wet-area bathrooms; use G307 for floors.', '303 · G307'], ['kitchen', 'Kitchens', 'Walls, backsplash zones and floors.', '303 · G307'], ['wall', 'Living room walls', 'Feature walls and accent cladding in dry interiors.', '303'], ['floor', 'Floors', 'Rooms, halls and corridors with ceramic, porcelain or vitrified tiles.', 'G307'], ['stairs', 'Stairs & landings', 'Risers and treads in interior stairways.', 'G307'], ['building', 'Showrooms & offices', 'High-footfall interior commercial spaces.', 'G307'], ['home', 'Residential projects', 'Apartments, villas and independent homes.', '303 · G307'], ['layers', 'Tile-on-tile', 'Over sound, clean old tiles after proper preparation.', 'G307']].map(([i, t, d, f], n) => `<div class="app ${rv(n % 4 + 1)}">${I[i]}<h4>${t}</h4><p>${d}</p><span class="for">Use ${f}</span></div>`).join('')}
  </div>
</div></section>
<section class="section paper"><div class="wrap">
  <div class="head"><span class="eyebrow">Step by step</span><h2>How to apply <span style="color:#4a6b00">GRIPCON</span></h2><p class="lead">General best practice. Always follow the instructions printed on the bag and the technical data sheet.</p></div>
  <div class="steps">
    ${[['Prepare the surface', 'Surface must be sound, clean, dry, free of dust, oil, paint and laitance. Repair cracks and level uneven areas.'], ['Mix', 'Add powder to clean water as per the pack. Mix to a smooth, lump-free paste; rest briefly and re-mix.'], ['Spread & comb', 'Apply with the straight edge of a notched trowel, then comb the bed in one direction with the notched edge.'], ['Set the tile', 'Press tiles firmly with a slight twisting motion. Use spacers; lift a tile now and then to check full contact.'], ['Cure & grout', 'Let the adhesive cure as specified before grouting and use. Keep movement joints free of adhesive.']].map(([t, d], n) => `<div class="step ${rv(n % 4 + 1)}"><h4>${t}</h4><p>${d}</p></div>`).join('')}
  </div>
  <div class="vs" style="margin-top:50px">
    <div class="vs-col"><h3>Do</h3><ul>${['Use a notched trowel sized to the tile', 'Back-butter large-format tiles', 'Keep movement joints through the tile layer', 'Protect fresh work from rain, sun and traffic'].map(t => `<li>${I.check}<span style="color:#2c4300">${t}</span></li>`).join('')}</ul></div>
    <div class="vs-col"><h3>Don’t</h3><ul class="no">${['Re-temper adhesive that has started to set', 'Add cement or sand to the powder', 'Spread more adhesive than you can tile in time', 'Fix over dusty, oily or loose surfaces'].map(t => `<li>${I.x}<span>${t}</span></li>`).join('')}</ul></div>
  </div>
</div></section>${ctaBlock}`);

/* ---------- CALCULATOR ---------- */
page('calculator.html', 'Tile Adhesive Coverage Calculator — GRIPCON', 'Estimate how many 20 kg bags of GRIPCON tile adhesive you need based on area, tile size and trowel notch.', 'calculator.html', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Calculator</div><h1>Coverage <span class="lime">Calculator</span></h1><p class="lead">Estimate how many 20 kg bags you need for your project.</p></div></section>
<section class="section paper"><div class="wrap"><div class="calc">
  <form class="panel" id="calcForm" onsubmit="return false">
    <div class="row2">
      <div class="field"><label for="area">Area to tile</label><input id="area" type="number" min="1" step="any" value="500"></div>
      <div class="field"><label for="unit">Unit</label><select id="unit"><option value="sqft">Square feet</option><option value="sqm">Square metres</option></select></div>
    </div>
    <div class="field"><label for="tile">Tile size</label><select id="tile">
      <option value="6">Small — up to 300 × 300 mm (6 mm notch)</option>
      <option value="8" selected>Medium — 300 × 600 / 600 × 600 mm (8 mm notch)</option>
      <option value="10">Large — 600 × 1200 / 800 × 800 mm (10 mm notch)</option>
      <option value="12">Extra large — 800 × 1600 mm and above (12 mm notch)</option>
    </select></div>
    <div class="row2">
      <div class="field"><label for="waste">Wastage allowance (%)</label><input id="waste" type="number" min="0" max="30" value="8"></div>
      <div class="field"><label for="prod">Product</label><select id="prod"><option value="303">GRIPCON 303 (interior wall)</option><option value="g307">GRIPCON G307 (floor &amp; wall)</option></select></div>
    </div>
    <p class="note">This is an indicative estimate. Actual consumption depends on tile back, surface flatness, trowel and applicator. Confirm with the technical data sheet.</p>
  </form>
  <div class="out"><span class="eyebrow">You will need approx.</span>
    <div class="big"><span id="bags">0</span><small>× 20 kg bags</small></div>
    <dl><div><dt>Total quantity</dt><dd id="kg">—</dd></div><div><dt>Area</dt><dd id="sqm">—</dd></div><div><dt>Assumed use</dt><dd id="rate">—</dd></div></dl>
    <a class="btn btn-primary" id="calcCta" href="contact.html" style="justify-self:start">Get a quote ${I.arrow}</a>
  </div>
</div></div></section>`);

/* ---------- ABOUT ---------- */
page('about.html', 'About GRIPCON — Building Trust Creating Homes', 'GRIPCON is a premium tile adhesive brand by The Homez, Orai, led by Sanchay Gupta. ISO 9001:2015 certified company.', 'about.html', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / About</div><h1>Building Trust. <span class="lime">Creating Homes.</span></h1><p class="lead">The story and promise behind GRIPCON.</p></div></section>
<section class="section"><div class="wrap"><div class="about">
  <div class="rv"><img style="border-radius:28px;border:1px solid var(--line)" src="assets/img/banner-wide.jpg" alt="GRIPCON tile adhesive range" loading="lazy"></div>
  <div class="rv d2"><span class="eyebrow">Who we are</span><h2 style="margin:14px 0 16px">A brand built on <span class="lime">grip.</span></h2>
    <p class="lead">GRIPCON is a new premium tile-adhesive brand launched by <b style="color:#fff">The Homez</b> in Orai, Uttar Pradesh. We believe a great tile job starts with what you cannot see — the bond beneath the tile.</p>
    <p class="lead" style="margin-top:14px">Under the leadership of <b style="color:#fff">Sanchay Gupta</b>, our focus is simple: dependable products, honest guidance and service that earns the trust of homeowners, contractors and dealers.</p>
  </div>
</div></div></section>
<section class="section alt"><div class="wrap">
  <div class="head center"><span class="eyebrow">Our promise</span><h2>Four things we <span class="lime">stand for</span></h2></div>
  <div class="app-grid">${[['shield', 'Quality', 'An ISO 9001:2015 certified company behind every bag.'], ['link', 'Reliability', 'A bond that stays strong for the life of the tile.'], ['thumb', 'Ease', 'Workable, easy-to-apply formulations that applicators like.'], ['home', 'Homes', 'We exist to help people create homes they are proud of.']].map(([i, t, d], n) => `<div class="app ${rv(n + 1)}">${I[i]}<h4>${t}</h4><p>${d}</p></div>`).join('')}</div>
</div></section>
<section class="section"><div class="wrap"><div class="quality">
  <div class="seal rv"><div><b>ISO</b><b style="font-size:1.4rem;margin:6px 0">9001:2015</b><span>Certified Company</span></div></div>
  <div class="rv d1"><span class="eyebrow">Certification</span><h2 style="margin:14px 0 12px">Quality that is <span class="lime">verified.</span></h2><p class="lead">GRIPCON packs carry the ISO 9001:2015 quality-certified-company mark. Ask us for a copy of the certificate and technical data sheets for your project file.</p><p style="margin-top:22px"><a class="btn btn-primary" href="contact.html">Request documents ${I.arrow}</a></p></div>
</div></div></section>${ctaBlock}`);

/* ---------- FAQ ---------- */
page('faq.html', 'FAQ — GRIPCON Tile Adhesive', 'Answers to common questions about tile adhesive, GRIPCON 303 and G307, coverage, application and classification.', 'faq.html', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / FAQ</div><h1>Frequently Asked <span class="lime">Questions</span></h1><p class="lead">Quick answers about tile adhesive and the GRIPCON range.</p></div></section>
<section class="section paper"><div class="wrap"><div class="faq">${FAQ.map(([q, a], n) => `<details${n === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}</script>
${ctaBlock}`);

/* ---------- CONTACT ---------- */
page('contact.html', 'Contact & Dealer Enquiry — GRIPCON', 'Contact The Homez, Orai for GRIPCON tile adhesive: dealer enquiries, bulk project orders and technical support.', 'contact.html', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / Contact</div><h1>Contact &amp; <span class="lime">Dealer Enquiry</span></h1><p class="lead">Tell us what you are building — we will get back with the right product, pricing and delivery.</p></div></section>
<section class="section paper"><div class="wrap"><div class="contact">
  <div class="cinfo">
    <div class="ci" style="background:var(--bg-solid);color:#fff">${I.pin}<div><b>The Homez</b><span data-addr></span></div></div>
    <div class="ci" data-hide-empty="phone" style="background:var(--bg-solid);color:#fff">${I.phone}<div><b>Call / WhatsApp</b><span><a data-phone href="#"></a></span></div></div>
    <div class="ci" data-hide-empty="email" style="background:var(--bg-solid);color:#fff">${I.mail}<div><b>Email</b><span><a data-email href="#"></a></span></div></div>
    <div class="ci" style="background:var(--bg-solid);color:#fff">${I.shield}<div><b>Owner</b><span>Sanchay Gupta</span></div></div>
  </div>
  <form class="panel" id="enqForm" novalidate>
    <div class="row2"><div class="field"><label for="n">Your name</label><input id="n" required autocomplete="name"></div><div class="field"><label for="p">Phone</label><input id="p" type="tel" required autocomplete="tel"></div></div>
    <div class="row2"><div class="field"><label for="w">I am a</label><select id="w"><option>Homeowner</option><option>Contractor / Mason</option><option>Architect / Designer</option><option>Dealer / Retailer</option><option>Builder / Developer</option></select></div>
    <div class="field"><label for="pr">Product</label><select id="pr"><option>GRIPCON 303</option><option>GRIPCON G307</option><option>Not sure — advise me</option></select></div></div>
    <div class="field"><label for="c">City / Site location</label><input id="c" value="Orai" autocomplete="address-level2"></div>
    <div class="field"><label for="m">Message / quantity required</label><textarea id="m" rows="4" placeholder="e.g. 500 sq ft bathroom wall tiles"></textarea></div>
    <button class="btn btn-primary" type="submit">Send Enquiry ${I.arrow}</button>
    <div class="form-ok" id="formOk"></div>
  </form>
</div></div></section>`);


/* ---------- LEGAL ---------- */
const LEGAL_DATE = 'November 2026';
const legal = (file, title, desc, h1, body) => page(file, title + ' — GRIPCON', desc, '', `
<section class="phero"><div class="wrap"><div class="crumb"><a href="index.html">Home</a> / ${h1}</div><h1>${h1}</h1><p class="lead">Last updated: ${LEGAL_DATE}</p></div></section>
<section class="section paper"><div class="wrap"><article class="legal">${body}</article></div></section>`);

legal('privacy-policy.html', 'Privacy Policy', 'How GRIPCON by The Homez collects, uses and protects information submitted through this website.', 'Privacy Policy', `
<p>This Privacy Policy explains how <b>The Homez</b> (“we”, “us”), the company behind the <b>GRIPCON</b> brand, handles information when you use this website. By using the site you agree to this policy.</p>
<h2>1. Information we collect</h2>
<ul><li><b>Enquiry details</b> you choose to send us through the contact form, WhatsApp, phone or email — such as your name, phone number, city, the product you are interested in and your message.</li>
<li><b>Basic technical data</b> that web servers record automatically, such as IP address, browser type and pages visited, used for security and to keep the site running.</li></ul>
<p>We do not ask for payment information, passwords or sensitive personal data on this website.</p>
<h2>2. How we use it</h2>
<ul><li>To reply to your enquiry, share product information, quotations and nearest-dealer details.</li><li>To arrange delivery, technical support or follow-up on your project.</li><li>To maintain, secure and improve the website.</li></ul>
<h2>3. Contact form and WhatsApp</h2>
<p>When you submit the enquiry form, your message is prepared in WhatsApp (or your email app) for you to send to us. The details travel through that service and are subject to its own privacy terms.</p>
<h2>4. Cookies and third-party services</h2>
<p>This website does not use advertising or tracking cookies. Fonts are loaded from Google Fonts, and the site is hosted on Vercel; these providers may receive standard technical data (such as your IP address) when you load a page.</p>
<h2>5. Sharing</h2>
<p>We do not sell your personal information. We may share it only with our authorised dealers, transporters or service partners where needed to fulfil your request, or where required by law.</p>
<h2>6. Retention and security</h2>
<p>We keep enquiry details only as long as needed for the purposes above and take reasonable steps to protect them. No method of transmission over the internet is completely secure.</p>
<h2>7. Your choices</h2>
<p>You can ask us to access, correct or delete the details you have shared, or to stop contacting you, by reaching us using the details below.</p>
<h2>8. Children</h2>
<p>This website is intended for adults and is not directed at children.</p>
<h2>9. Changes</h2>
<p>We may update this policy from time to time. The latest version will always be on this page.</p>
<h2>10. Contact</h2>
<p>The Homez, ${CFG.address.replace('The Homez, ', '')}<br>Phone / WhatsApp: <a href="tel:${CFG.phone.replace(/[^+\d]/g, '')}">${CFG.phone}</a></p>`);

legal('terms-and-conditions.html', 'Terms & Conditions', 'Terms of use for the GRIPCON website and the information provided about GRIPCON tile adhesives.', 'Terms &amp; Conditions', `
<p>Welcome to the GRIPCON website, operated by <b>The Homez</b>, Orai. By using this website you agree to the following terms.</p>
<h2>1. Use of the website</h2>
<p>The website is provided for general information about GRIPCON tile adhesives. You agree to use it lawfully and not to misuse, copy or attempt to disrupt it.</p>
<h2>2. Product information</h2>
<p>Descriptions, classifications, coverage estimates and application guidance are indicative. Always follow the instructions printed on the pack and the latest technical data sheet. Actual performance depends on tile type, substrate, workmanship, site and weather conditions. We may update product details without prior notice.</p>
<h2>3. Coverage calculator</h2>
<p>The calculator gives an approximate estimate only. Final quantities should be confirmed by your applicator or with us before ordering.</p>
<h2>4. Enquiries, prices and orders</h2>
<p>An enquiry is not a contract. Prices, availability and delivery terms are confirmed in writing (including by WhatsApp or invoice) at the time of order and may change without notice.</p>
<h2>5. Warranties and liability</h2>
<p>Information on this website is provided “as is”. To the extent permitted by law, The Homez is not liable for any loss arising from reliance on the website content or from use of products contrary to the pack and data-sheet instructions. Nothing here limits any right you have under applicable consumer law.</p>
<h2>6. Intellectual property</h2>
<p>GRIPCON, the GRIPCON logo, product names, packaging designs and website content belong to The Homez or its licensors. You may not reproduce or use them for commercial purposes without written permission.</p>
<h2>7. Third-party links</h2>
<p>Any third-party links or services (for example WhatsApp) are outside our control and governed by their own terms.</p>
<h2>8. Governing law</h2>
<p>These terms are governed by the laws of India. Courts at Orai, Uttar Pradesh shall have jurisdiction, subject to applicable law.</p>
<h2>9. Changes to these terms</h2>
<p>We may revise these terms at any time by updating this page.</p>
<h2>10. Contact</h2>
<p>The Homez, ${CFG.address.replace('The Homez, ', '')}<br>Phone / WhatsApp: <a href="tel:${CFG.phone.replace(/[^+\d]/g, '')}">${CFG.phone}</a></p>`);

/* ---------- 404, robots, sitemap ---------- */
page('404.html', 'Page not found — GRIPCON', 'The page you are looking for could not be found.', '', `
<section class="phero" style="min-height:80vh;display:grid;align-items:center"><div class="wrap"><span class="eyebrow">Error 404</span><h1 style="margin-top:14px">This page <span class="lime">isn’t bonded.</span></h1><p class="lead">The page you are looking for has moved or doesn’t exist.</p><p style="margin-top:26px"><a class="btn btn-primary" href="index.html">Back to Home ${I.arrow}</a></p></div></section>`);
const pages = ['', 'products.html', 'product-303.html', 'product-g307.html', 'applications.html', 'calculator.html', 'about.html', 'faq.html', 'contact.html', 'privacy-policy.html', 'terms-and-conditions.html'];
writeFileSync(join(ROOT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + pages.map(p => '  <url><loc>' + SITE_URL + '/' + p + '</loc></url>').join('\n') + '\n</urlset>\n');
writeFileSync(join(ROOT, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + SITE_URL + '/sitemap.xml\n');

console.log('built');
