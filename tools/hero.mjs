// Creative hero slides (slides 2-5). Slide 1 (poster) lives in build.mjs.
export function heroSlides(I) {
  const tiles = Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('');

  const myth = `
    <div class="hs-slide s-myth"><div class="wrap two">
      <div class="hero-copy">
        <span class="eyebrow">Myth vs Fact</span>
        <h2 class="mb">MYTH<br><span>BUSTERS</span></h2>
        <p class="hindi">सीमेंट-रेत से टाइल लगाना? सबसे बड़ा मिथ!</p>
        <p class="lead">Thick, uneven, hollow-sounding beds are the past. Fix every tile with a factory-blended adhesive.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="faq.html">Know the truth ${I.arrow}</a><a class="btn btn-ghost" href="products.html">Our Products</a></div>
      </div>
      <div class="art">
        <svg viewBox="0 0 640 460" role="img" aria-label="Cartoon: a grumpy sand-cement bag is out-shouted by a GRIPCON bag with a megaphone">
          <defs>
            <radialGradient id="blast" cx=".3" cy=".5" r=".7"><stop offset="0" stop-color="#fff7a8"/><stop offset=".4" stop-color="#ffb02e"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
          </defs>
          <g class="blastg"><circle cx="520" cy="190" r="150" fill="url(#blast)"/>
            <g stroke="#ffd34d" stroke-width="7" stroke-linecap="round"><path d="M430 150 L560 70M440 190 L600 180M435 225 L570 300M455 120 L500 30"/></g></g>
          <!-- cement bag -->
          <g class="bag-a" transform="translate(10,95)">
            <path d="M40 62 L205 62 L222 322 Q222 346 198 346 L48 346 Q26 346 26 322 Z" fill="#a3a39c" stroke="#2b2b29" stroke-width="5" stroke-linejoin="round"/>
            <path d="M36 64 L52 22 L104 42 L152 16 L192 40 L208 64 Z" fill="#c4c4bc" stroke="#2b2b29" stroke-width="5" stroke-linejoin="round"/>
            <circle cx="88" cy="132" r="27" fill="#fff" stroke="#2b2b29" stroke-width="4"/><circle cx="152" cy="132" r="27" fill="#fff" stroke="#2b2b29" stroke-width="4"/>
            <circle cx="96" cy="138" r="10" fill="#111"/><circle cx="144" cy="138" r="10" fill="#111"/>
            <path d="M58 98 L108 112M180 98 L132 112" stroke="#2b2b29" stroke-width="8" stroke-linecap="round"/>
            <path d="M68 190 Q112 160 118 190 Q124 160 168 190 Q150 222 118 206 Q88 222 68 190Z" fill="#171717"/>
            <rect x="52" y="248" width="150" height="40" rx="6" fill="#d9d9d1" stroke="#2b2b29" stroke-width="4" transform="rotate(-5 127 268)"/>
            <text x="127" y="276" text-anchor="middle" font-size="26" font-weight="800" fill="#2b2b29" transform="rotate(-5 127 268)">CEMENT</text>
            <path d="M222 60 l-26 46 l30 12 l-34 60" fill="none" stroke="#ff3b30" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" class="crack"/>
          </g>
          <!-- GRIPCON bag with megaphone -->
          <g class="bag-b" transform="translate(215,28)">
            <path d="M42 74 L238 74 L260 372 Q260 398 232 398 L56 398 Q28 398 28 372 Z" fill="#0f5a3c" stroke="#02140d" stroke-width="5" stroke-linejoin="round"/>
            <path d="M38 76 L56 26 L116 50 L178 20 L224 48 L240 76 Z" fill="#f4ea16" stroke="#02140d" stroke-width="5" stroke-linejoin="round"/>
            <path d="M34 262 L254 250 L258 316 L38 328 Z" fill="#c6f000" stroke="#02140d" stroke-width="4"/>
            <text x="146" y="304" text-anchor="middle" font-size="40" font-weight="800" font-style="italic" fill="#02140d" transform="rotate(-3 146 290)">GRIPCON</text>
            <circle cx="98" cy="150" r="30" fill="#fff" stroke="#02140d" stroke-width="5"/><circle cx="178" cy="150" r="30" fill="#fff" stroke="#02140d" stroke-width="5"/>
            <path d="M128 148 H148" stroke="#02140d" stroke-width="5"/>
            <circle cx="104" cy="154" r="11" fill="#111"/><circle cx="172" cy="154" r="11" fill="#111"/>
            <path d="M64 110 L116 126M214 110 L160 126" stroke="#02140d" stroke-width="9" stroke-linecap="round"/>
            <path d="M104 202 Q138 262 176 202 Z" fill="#2b0606" stroke="#02140d" stroke-width="4" stroke-linejoin="round"/>
            <path d="M120 226 Q140 244 160 226 Q140 216 120 226Z" fill="#ff6b6b"/>
            <path d="M250 190 L395 108 L395 262 L250 232 Z" fill="#c8ced2" stroke="#02140d" stroke-width="5" stroke-linejoin="round"/>
            <ellipse cx="395" cy="185" rx="18" ry="77" fill="#8a949a" stroke="#02140d" stroke-width="5"/>
            <text x="320" y="196" font-size="28" font-weight="800" fill="#0f5a3c" transform="rotate(-9 320 190)">GRIP!</text>
          </g>
        </svg>
      </div>
    </div></div>`;

  const lay = `
    <div class="hs-slide s-lay"><div class="wrap two">
      <div class="hero-copy">
        <span class="eyebrow">Every tile. Every time.</span>
        <h2 class="h1like">Tile by tile,<br><span class="lime">a perfect grip.</span></h2>
        <p class="hindi">हर टाइल को दे पक्का ग्रिप</p>
        <p class="lead">GRIPCON G307 — Type 2 · C2T adhesive for floor and wall tiles, built for an even bed and a lasting bond.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="product-g307.html">View G307 ${I.arrow}</a><a class="btn btn-ghost" href="calculator.html">Coverage Calculator</a></div>
      </div>
      <div class="art lay-art">
        <div class="wall">${tiles}</div>
        <img class="lay-bag" src="assets/img/g307.png" alt="GRIPCON G307 floor and wall tile adhesive, 20 kg bag">
        <div class="trowel" aria-hidden="true"><svg viewBox="0 0 220 120"><path d="M10 96 L150 36 L178 70 L38 112 Z" fill="#c8ced2" stroke="#02140d" stroke-width="4" stroke-linejoin="round"/><path d="M26 104 l8 8 m10 -12 l8 8 m10 -12 l8 8 m10 -12 l8 8 m10 -12 l8 8" stroke="#02140d" stroke-width="4" stroke-linecap="round"/><path d="M150 36 L196 12 L206 22 L178 70" fill="#f4ea16" stroke="#02140d" stroke-width="4" stroke-linejoin="round"/></svg></div>
      </div>
    </div></div>`;

  const spot = `
    <div class="hs-slide s-spot"><div class="spot-rays" aria-hidden="true"></div><div class="spot-frame" aria-hidden="true"></div><div class="wrap two">
      <div class="hero-copy">
        <span class="eyebrow">The GRIPCON range</span>
        <h2 class="h1like">Two grades.<br><span class="lime">One promise.</span></h2>
        <p class="hindi">भरोसे का जोड़, हर घर के लिए</p>
        <p class="lead"><b>303</b> for interior wall tiles. <b>G307</b> for floor and wall tiles. Both in 20 kg packs, from an ISO 9001:2015 certified company.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="products.html">Explore Range ${I.arrow}</a><a class="btn btn-ghost" href="contact.html">Find a Dealer</a></div>
      </div>
      <div class="art podium">
        <img class="pb a" src="assets/img/g303.png" alt="GRIPCON 303 tile adhesive bag">
        <img class="pb b" src="assets/img/g307.png" alt="GRIPCON G307 tile adhesive bag">
        <div class="pod" aria-hidden="true"><span></span><span></span></div>
      </div>
    </div></div>`;

  const thin = `
    <div class="hs-slide s-thin"><div class="wrap two">
      <div class="hero-copy">
        <span class="eyebrow">Smart fixing</span>
        <h2 class="h1like">Thin bed.<br><span class="lime">Thick bond.</span></h2>
        <p class="hindi">पतली परत, मज़बूत पकड़</p>
        <p class="lead">A few millimetres of adhesive replace a heavy 20–40 mm mortar bed — lighter walls, cleaner sites, faster work.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="applications.html">How to apply ${I.arrow}</a><a class="btn btn-ghost" href="calculator.html">Calculate bags</a></div>
      </div>
      <div class="art">
        <svg viewBox="0 0 600 420" role="img" aria-label="Cross-section: a thick sand-cement bed of 20 to 40 millimetres versus a thin GRIPCON adhesive bed of 3 to 6 millimetres">
          <defs><pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#2a3a33"/><path d="M0 0V14" stroke="#42584d" stroke-width="3"/></pattern></defs>
          <!-- left: mortar -->
          <g class="col-l">
            <rect x="30" y="330" width="230" height="60" fill="url(#hatch)"/>
            <rect class="bed bed-l" x="30" y="200" width="230" height="130" fill="#9a958a"/>
            <g class="tile tile-l"><rect x="22" y="170" width="246" height="30" rx="4" fill="#f1f4ee" stroke="#02140d" stroke-width="3"/></g>
            <path d="M285 200 V330" stroke="#ff6b57" stroke-width="3"/><path d="M277 200 h16 M277 330 h16" stroke="#ff6b57" stroke-width="3"/>
            <text x="145" y="124" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">Sand–cement</text>
            <text x="145" y="152" text-anchor="middle" font-size="26" font-weight="800" fill="#ff8a78">20–40 mm</text>
          </g>
          <!-- right: GRIPCON -->
          <g class="col-r">
            <rect x="340" y="330" width="230" height="60" fill="url(#hatch)"/>
            <rect class="bed bed-r" x="340" y="316" width="230" height="14" fill="#c6f000"/>
            <g class="tile tile-r"><rect x="332" y="286" width="246" height="30" rx="4" fill="#f1f4ee" stroke="#02140d" stroke-width="3"/></g>
            <path d="M595 316 V330" stroke="#c6f000" stroke-width="3"/><path d="M587 316 h16 M587 330 h16" stroke="#c6f000" stroke-width="3"/>
            <text x="455" y="124" text-anchor="middle" font-size="22" font-weight="800" fill="#fff">GRIPCON</text>
            <text x="455" y="152" text-anchor="middle" font-size="26" font-weight="800" fill="#c6f000">3–6 mm</text>
            <path class="tick" d="M520 270 l12 14 l24 -28" fill="none" stroke="#c6f000" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>
      </div>
    </div></div>`;

  return myth + lay + spot + thin;
}
