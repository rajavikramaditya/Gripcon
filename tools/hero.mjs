import { extra } from './hero-extra.mjs';
// Creative hero slides (slides 2-5). Slide 1 (poster) lives in build.mjs.
export function heroSlides(I) {
  const tiles = Array.from({ length: 24 }, (_, i) => `<i style="--i:${i}"></i>`).join('');

  const myth = `
    <div class="hs-slide s-myth"><svg class="myth-bg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><radialGradient id="mglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff8a1f" stop-opacity=".45"/><stop offset="1" stop-color="#ff5a1f" stop-opacity="0"/></radialGradient>
      <filter id="blur20"><feGaussianBlur stdDeviation="22"/></filter></defs>
      <circle cx="1020" cy="560" r="430" fill="url(#mglow)" class="mglow"/>
      <g class="ruin-l"><path d="M0 900 V250 L74 232 L96 304 L156 282 L178 356 L240 334 L262 430 L318 410 L340 900Z" fill="#1c0e09"/>
        <g fill="#4a2414" opacity=".8"><rect x="30" y="330" width="30" height="40"/><rect x="90" y="400" width="30" height="40"/><rect x="30" y="470" width="30" height="40"/><rect x="150" y="470" width="30" height="40"/><rect x="90" y="540" width="30" height="40"/><rect x="220" y="540" width="30" height="40"/><rect x="30" y="610" width="30" height="40"/><rect x="150" y="610" width="30" height="40"/></g>
        <path d="M200 340 L184 410 L214 430 L196 520" fill="none" stroke="#ff7a2a" stroke-width="3" opacity=".6"/></g>
      <g class="ruin-r"><path d="M1440 900 V190 L1366 214 L1344 296 L1286 274 L1262 362 L1204 340 L1182 452 L1130 432 L1108 900Z" fill="#1c0e09"/>
        <g fill="#4a2414" opacity=".8"><rect x="1370" y="300" width="30" height="40"/><rect x="1310" y="390" width="30" height="40"/><rect x="1370" y="470" width="30" height="40"/><rect x="1240" y="470" width="30" height="40"/><rect x="1310" y="550" width="30" height="40"/><rect x="1370" y="630" width="30" height="40"/></g>
        <path d="M1240 360 L1262 430 L1228 452 L1250 540" fill="none" stroke="#ff7a2a" stroke-width="3" opacity=".6"/></g>
      <g class="debris" fill="#2a120a"><polygon points="560,120 600,100 616,140 576,160"/><polygon points="760,200 790,184 806,214 778,230"/><polygon points="1180,140 1212,126 1224,160 1194,172"/><polygon points="300,160 330,150 340,184 310,192"/><polygon points="940,90 966,84 972,112 946,118"/><polygon points="1040,260 1070,246 1082,278 1052,290"/></g>
      <g filter="url(#blur20)" fill="#ffb36b" opacity=".35"><ellipse cx="300" cy="880" rx="260" ry="46"/><ellipse cx="1150" cy="885" rx="300" ry="50"/><ellipse cx="720" cy="900" rx="400" ry="40"/></g>
    </svg><div class="wrap two">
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
            <g class="xmark" fill="none" stroke-linecap="round">
              <path pathLength="1" d="M52 78 L206 330" stroke="#2b0a0a" stroke-width="30"/><path pathLength="1" d="M206 78 L52 330" stroke="#2b0a0a" stroke-width="30"/>
              <path class="x1" pathLength="1" d="M52 78 L206 330" stroke="#ff2a2a" stroke-width="18"/><path class="x2" pathLength="1" d="M206 78 L52 330" stroke="#ff2a2a" stroke-width="18"/>
            </g>
            <g transform="translate(124,210) rotate(-14)"><g class="stamp">
              <rect x="-92" y="-26" width="184" height="52" rx="8" fill="#fff6f0" stroke="#ff2a2a" stroke-width="6"/>
              <text x="0" y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#ff2a2a" letter-spacing="2">BUSTED!</text>
            </g></g>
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
        <p class="lead">GRIPCON G307 — Type 2 · C2T adhesive for interior and exterior wall and floor tiles, built for an even bed and a lasting bond.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="product-g307.html">View G307 ${I.arrow}</a><a class="btn btn-ghost" href="calculator.html">Coverage Calculator</a></div>
      </div>
      <div class="art lay-art">
        <div class="wall">${tiles}</div>
        <img class="lay-bag" src="assets/img/g307.png" alt="GRIPCON G307 floor and wall tile adhesive, 20 kg bag">
        <div class="trowel" aria-hidden="true"><svg viewBox="0 0 220 120"><path d="M10 96 L150 36 L178 70 L38 112 Z" fill="#c8ced2" stroke="#02140d" stroke-width="4" stroke-linejoin="round"/><path d="M26 104 l8 8 m10 -12 l8 8 m10 -12 l8 8 m10 -12 l8 8 m10 -12 l8 8" stroke="#02140d" stroke-width="4" stroke-linecap="round"/><path d="M150 36 L196 12 L206 22 L178 70" fill="#f4ea16" stroke="#02140d" stroke-width="4" stroke-linejoin="round"/></svg></div>
      </div>
    </div></div>`;

  const { build, spot, thin } = extra(I);
  return build + myth + lay + spot + thin;
}
