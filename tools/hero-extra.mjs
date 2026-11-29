// Hero slides 1, 4 and 5 (original illustrations).
export function extra(I) {
  /* ---------- mascot bags (shared by the thin-bed slide) ---------- */
  const cementMascot = (x, yb, s) => `
    <g class="mas"><g transform="translate(${x},${yb - 346 * s}) scale(${s})">
      <path d="M40 62 L205 62 L222 322 Q222 346 198 346 L48 346 Q26 346 26 322 Z" fill="#a3a39c" stroke="#2b2b29" stroke-width="6" stroke-linejoin="round"/>
      <path d="M36 64 L52 22 L104 42 L152 16 L192 40 L208 64 Z" fill="#c4c4bc" stroke="#2b2b29" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="88" cy="132" r="27" fill="#fff" stroke="#2b2b29" stroke-width="5"/><circle cx="152" cy="132" r="27" fill="#fff" stroke="#2b2b29" stroke-width="5"/>
      <circle cx="90" cy="144" r="10" fill="#111"/><circle cx="150" cy="144" r="10" fill="#111"/>
      <path d="M58 118 L110 98M182 118 L130 98" stroke="#2b2b29" stroke-width="9" stroke-linecap="round"/>
      <path d="M68 196 Q112 168 118 196 Q124 168 168 196 Q150 228 118 212 Q88 228 68 196Z" fill="#171717"/>
      <path d="M196 96 q14 22 0 34 q-14 -12 0 -34z" fill="#6ec1ff" stroke="#2b2b29" stroke-width="3"/>
      <rect x="52" y="252" width="150" height="40" rx="6" fill="#d9d9d1" stroke="#2b2b29" stroke-width="4" transform="rotate(-5 127 272)"/>
      <text x="127" y="280" text-anchor="middle" font-size="26" font-weight="800" fill="#2b2b29" transform="rotate(-5 127 272)">CEMENT</text>
    </g></g>`;
  const gripMascot = (x, yb, s) => `
    <g class="mas"><g transform="translate(${x},${yb - 398 * s}) scale(${s})">
      <path d="M42 74 L238 74 L260 372 Q260 398 232 398 L56 398 Q28 398 28 372 Z" fill="#0f5a3c" stroke="#02140d" stroke-width="6" stroke-linejoin="round"/>
      <path d="M38 76 L56 26 L116 50 L178 20 L224 48 L240 76 Z" fill="#f4ea16" stroke="#02140d" stroke-width="6" stroke-linejoin="round"/>
      <path d="M34 262 L254 250 L258 316 L38 328 Z" fill="#c6f000" stroke="#02140d" stroke-width="5"/>
      <text x="146" y="304" text-anchor="middle" font-size="40" font-weight="800" font-style="italic" fill="#02140d" transform="rotate(-3 146 290)">GRIPCON</text>
      <circle cx="98" cy="150" r="30" fill="#fff" stroke="#02140d" stroke-width="5"/><circle cx="178" cy="150" r="30" fill="#fff" stroke="#02140d" stroke-width="5"/>
      <path d="M128 148 H148" stroke="#02140d" stroke-width="5"/>
      <circle cx="104" cy="144" r="11" fill="#111"/><circle cx="172" cy="144" r="11" fill="#111"/>
      <path d="M64 116 Q96 96 124 114M152 114 Q182 96 214 116" fill="none" stroke="#02140d" stroke-width="9" stroke-linecap="round"/>
      <path d="M98 204 Q138 262 182 204 Z" fill="#2b0606" stroke="#02140d" stroke-width="5" stroke-linejoin="round"/>
      <path d="M112 206 H170 V220 H112Z" fill="#fff"/>
      <path d="M258 250 Q300 250 304 226" fill="none" stroke="#02140d" stroke-width="14" stroke-linecap="round"/>
      <circle cx="306" cy="214" r="28" fill="#f2c9a0" stroke="#02140d" stroke-width="5"/>
      <rect x="296" y="150" width="22" height="58" rx="11" fill="#f2c9a0" stroke="#02140d" stroke-width="5"/>
    </g></g>`;

  /* ---------- slide 1: construction site with crane lifting a bag ---------- */
  const floors = [0, 1, 2, 3].map(f => {
    const y = 330 - f * 62;
    const wins = [0, 1, 2].map(c => ((f + c) % 3 === 0) ? `<rect x="${352 + c * 84}" y="${y + 14}" width="30" height="30" fill="#f4ea16" opacity=".9"/>` : '').join('');
    return `<rect x="320" y="${y}" width="274" height="10" fill="#2a3a33"/>${wins}`;
  }).join('');
  const build = `
    <div class="hs-slide s-build active"><div class="wrap two">
      <div class="hero-copy">
        <span class="eyebrow">Premium Tiles Adhesive</span>
        <h1>Strong Bonds.<span class="lime">Lasting Homes.</span></h1>
        <p class="hindi">हर ब्लॉक को दे मज़बूत जोड़</p>
        <p class="lead">GRIPCON is a premium tile adhesive range engineered for a secure, even bond — from bathroom walls to living-room floors.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="products.html">Explore Products ${I.arrow}</a><a class="btn btn-ghost" href="contact.html">Find a Dealer</a></div>
      </div>
      <div class="art">
        <svg viewBox="0 0 700 520" role="img" aria-label="Illustration: a tower crane lifts GRIPCON 303 and G307 bags above a building under construction">
          <defs>
            <radialGradient id="sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3a0"/><stop offset=".35" stop-color="#ffc233" stop-opacity=".85"/><stop offset="1" stop-color="#ff8a00" stop-opacity="0"/></radialGradient>
          </defs>
          <circle cx="560" cy="360" r="200" fill="url(#sun)" class="sun"/>
          <g class="cloud c1" fill="#fff" opacity=".12"><ellipse cx="120" cy="120" rx="60" ry="16"/><ellipse cx="150" cy="108" rx="40" ry="14"/></g>
          <g class="cloud c2" fill="#fff" opacity=".1"><ellipse cx="520" cy="70" rx="70" ry="16"/><ellipse cx="490" cy="60" rx="36" ry="12"/></g>
          <!-- far skyline -->
          <g fill="#0a3524" opacity=".85"><rect x="20" y="360" width="50" height="130"/><rect x="76" y="330" width="40" height="160"/><rect x="122" y="380" width="60" height="110"/><rect x="620" y="350" width="50" height="140"/><rect x="560" y="390" width="50" height="100"/></g>
          <!-- building under construction -->
          <g>
            <rect x="320" y="270" width="10" height="210" fill="#2a3a33"/><rect x="450" y="270" width="10" height="210" fill="#2a3a33"/><rect x="584" y="270" width="10" height="210" fill="#2a3a33"/>
            ${floors}
            <rect x="320" y="270" width="274" height="10" fill="#34483f"/>
            <g class="hoard"><rect x="336" y="216" width="242" height="44" rx="4" fill="#c6f000" stroke="#02140d" stroke-width="3"/><text x="457" y="245" text-anchor="middle" font-size="19" font-weight="800" font-style="italic" fill="#02140d">BUILDING TRUST</text></g>
            <path d="M320 270 L594 270 M320 332 L594 332 M320 394 L594 394" stroke="#02140d" stroke-width="2" opacity=".4"/>
          </g>
          <rect x="0" y="480" width="700" height="40" fill="#04160e"/>
          <path d="M0 480 H700" stroke="#c6f000" stroke-width="3" opacity=".6"/>
          <!-- tower crane -->
          <g stroke="#02140d" stroke-width="3" stroke-linejoin="round">
            <rect x="214" y="90" width="18" height="392" fill="#f4ea16"/>
            <path d="M214 140 L232 170 L214 200 L232 230 L214 260 L232 290 L214 320 L232 350 L214 380 L232 410 L214 440 L232 470" fill="none"/>
            <path d="M96 74 H520 L232 40 Z" fill="#f4ea16"/>
            <path d="M232 40 L96 74 M232 40 L520 74" fill="none"/>
            <path d="M110 74 L130 90 L160 74 L190 90 L220 74 L260 90 L300 74 L340 90 L380 74 L420 90 L460 74 L500 90 L520 74" fill="none"/>
            <rect x="96" y="74" width="424" height="16" fill="#f4ea16"/>
            <rect x="70" y="80" width="46" height="46" fill="#5a625f"/>
            <rect x="232" y="98" width="40" height="30" rx="4" fill="#e6dc12"/><rect x="240" y="104" width="18" height="14" fill="#9fe3ff"/>
          </g>
          <!-- swinging hook + bag -->
          <g class="swing" style="transform-origin:462px 90px">
            <line x1="462" y1="90" x2="462" y2="190" stroke="#02140d" stroke-width="4"/>
            <path d="M462 190 L392 226 M462 190 L532 226" stroke="#02140d" stroke-width="3" fill="none"/>
            <rect x="454" y="86" width="16" height="12" fill="#02140d"/>
            <rect x="384" y="224" width="156" height="9" rx="3" fill="#f4ea16" stroke="#02140d" stroke-width="3"/>
            <path d="M404 233 V248 M520 233 V248" stroke="#02140d" stroke-width="3"/>
            <image href="assets/img/g303.png" x="344" y="246" width="120" height="179" preserveAspectRatio="xMidYMid meet"/>
            <image href="assets/img/g307.png" x="466" y="246" width="116" height="183" preserveAspectRatio="xMidYMid meet"/>
          </g>
        </svg>
      </div>
    </div></div>`;

  /* ---------- slide 4: product showcase with floating badges ---------- */
  const badge = (cls, icon, label) => `<div class="fb ${cls}">${icon}<span>${label}</span></div>`;
  const spot = `
    <div class="hs-slide s-spot"><div class="spot-rays" aria-hidden="true"></div><div class="spot-lights" aria-hidden="true"><i></i><i></i><i></i></div><div class="floor" aria-hidden="true"></div><div class="wrap two">
      <div class="hero-copy">
        <span class="eyebrow">The GRIPCON range</span>
        <h2 class="h1like">Two grades.<br><span class="lime">One promise.</span></h2>
        <p class="hindi">भरोसे का जोड़, हर घर के लिए</p>
        <p class="lead"><b>303</b> for interior wall &amp; floor tiles. <b>G307</b> for interior + exterior wall &amp; floor tiles. Both in 20 kg packs, from an ISO 9001:2015 certified company.</p>
        <div class="hero-cta"><a class="btn btn-primary" href="products.html">Explore Range ${I.arrow}</a><a class="btn btn-ghost" href="contact.html">Find a Dealer</a></div>
      </div>
      <div class="art podium">
        ${Array.from({ length: 14 }, (_, i) => `<i class="conf" style="--i:${i}"></i>`).join('')}
        <img class="pb a" src="assets/img/g303.png" alt="GRIPCON 303 tile adhesive bag">
        <img class="pb b" src="assets/img/g307.png" alt="GRIPCON G307 tile adhesive bag">
        <div class="pod" aria-hidden="true"><span></span><span></span></div>
        ${badge('f1', I.link, 'Strong Bond')}${badge('f2', I.shield, 'High Adhesion')}${badge('f3', I.drop, 'Water Resistant')}${badge('f4', I.trowel, 'Easy Application')}
        <div class="stick" aria-hidden="true"><b>20</b><span>KG</span></div>
        <div class="iso-ring" aria-hidden="true"><b>ISO</b><span>9001:2015</span></div>
      </div>
    </div></div>`;

  /* ---------- slide 5: thin bed vs thick bed with mascots ---------- */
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
        <svg viewBox="0 0 660 470" role="img" aria-label="Cartoon cross-section: a sad cement bag on a thick 20 to 40 millimetre bed with hollow spots, and a happy GRIPCON bag giving a thumbs up on a thin 3 to 6 millimetre bed">
          <defs><pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="14" height="14" fill="#223229"/><path d="M0 0V14" stroke="#3b5246" stroke-width="3"/></pattern></defs>
          <g class="col-l">
            ${cementMascot(48, 276, .5)}
            <text x="140" y="24" text-anchor="middle" font-size="21" font-weight="800" fill="#fff">Sand–cement</text>
            <text x="140" y="52" text-anchor="middle" font-size="25" font-weight="800" fill="#ff8a78">20–40 mm</text>
            <rect x="20" y="408" width="250" height="52" fill="url(#hatch)"/>
            <rect class="bed bed-l" x="20" y="278" width="250" height="130" fill="#9a958a"/>
            <g class="holes" fill="#5d5a52"><ellipse cx="70" cy="320" rx="22" ry="9"/><ellipse cx="170" cy="350" rx="30" ry="10"/><ellipse cx="120" cy="385" rx="18" ry="7"/><ellipse cx="230" cy="310" rx="14" ry="6"/></g>
            <g class="tile tile-l"><rect x="12" y="246" width="266" height="32" rx="4" fill="#f1f4ee" stroke="#02140d" stroke-width="3"/></g>
            <path d="M292 278 V408" stroke="#ff6b57" stroke-width="3"/><path d="M284 278 h16 M284 408 h16" stroke="#ff6b57" stroke-width="3"/>
          </g>
          <g class="col-r">
            ${gripMascot(370, 356, .46)}
            <text x="490" y="24" text-anchor="middle" font-size="21" font-weight="800" fill="#fff">GRIPCON</text>
            <text x="490" y="52" text-anchor="middle" font-size="25" font-weight="800" fill="#c6f000">3–6 mm</text>
            <rect x="350" y="408" width="250" height="52" fill="url(#hatch)"/>
            <path class="bed bed-r" d="M350 408 V394 L362 388 L374 394 L386 388 L398 394 L410 388 L422 394 L434 388 L446 394 L458 388 L470 394 L482 388 L494 394 L506 388 L518 394 L530 388 L542 394 L554 388 L566 394 L578 388 L590 394 L600 392 V408Z" fill="#c6f000"/>
            <g class="tile tile-r"><rect x="342" y="356" width="266" height="32" rx="4" fill="#f1f4ee" stroke="#02140d" stroke-width="3"/></g>
            <path d="M624 388 V408" stroke="#c6f000" stroke-width="3"/><path d="M616 388 h16 M616 408 h16" stroke="#c6f000" stroke-width="3"/>
            <path class="tick" d="M560 330 l12 14 l24 -28" fill="none" stroke="#c6f000" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        </svg>
      </div>
    </div></div>`;
  return { build, spot, thin };
}
