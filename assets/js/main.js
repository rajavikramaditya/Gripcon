(function () {
  var C = window.GRIPCON || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* header */
  var hdr = $('#hdr'), up = $('#up');
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle('solid', y > 30);
    if (up) up.classList.toggle('show', y > 700);
  }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var o = nav.classList.toggle('open'); burger.classList.toggle('open', o); burger.setAttribute('aria-expanded', o);
  });
  if (up) up.addEventListener('click', function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* config-driven contact info */
  $$('[data-addr]').forEach(function (e) { e.textContent = C.address || ''; });
  $$('[data-phone]').forEach(function (e) { if (C.phone) { e.textContent = C.phone; e.href = 'tel:' + C.phone.replace(/[^+\d]/g, ''); } });
  $$('[data-email]').forEach(function (e) { if (C.email) { e.textContent = C.email; e.href = 'mailto:' + C.email; } });
  $$('[data-hide-empty]').forEach(function (e) { if (!C[e.getAttribute('data-hide-empty')]) e.style.display = 'none'; });
  var wa = $('#wa');
  if (wa) {
    if (C.whatsapp) wa.href = 'https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent('Hello, I would like to know more about GRIPCON tile adhesive.');
    else { wa.href = 'contact.html'; wa.removeAttribute('target'); }
  }
  var cf = $('#callfab'); if (cf && C.phone) { cf.href = 'tel:' + C.phone.replace(/[^+\d]/g, ''); cf.style.display = ''; }
  var yr = $('#yr'); if (yr) yr.textContent = new Date().getFullYear();

  /* hero slider */
  var hs = $('#hs');
  if (hs) {
    var slides = $$('.hs-slide', hs), dots = $('.hs-dots', hs), cur = 0, timer = null;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    slides.forEach(function (s, i) {
      var d = document.createElement('button'); d.setAttribute('role', 'tab'); d.setAttribute('aria-label', 'Slide ' + (i + 1));
      d.addEventListener('click', function () { go(i); play(); }); dots.appendChild(d);
    });
    var dotEls = $$('button', dots);
    function go(n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('active', i === cur); s.setAttribute('aria-hidden', i !== cur); s.tabIndex = i === cur ? 0 : -1; });
      dotEls.forEach(function (d, i) { d.classList.toggle('on', i === cur); d.setAttribute('aria-selected', i === cur); });
    }
    function play() { stop(); if (!reduce) timer = setInterval(function () { go(cur + 1); }, 4000); }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    $('.hs-arrow.prev', hs).addEventListener('click', function () { go(cur - 1); play(); });
    $('.hs-arrow.next', hs).addEventListener('click', function () { go(cur + 1); play(); });
    hs.addEventListener('mouseenter', stop); hs.addEventListener('mouseleave', play);
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : play(); });
    var x0 = null;
    hs.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hs.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) { go(cur + (dx < 0 ? 1 : -1)); play(); } x0 = null; });
    go(0); play();
  }

  /* reveal on scroll */
  var items = $$('.rv:not(.in)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    items.forEach(function (i) { io.observe(i); });
  } else items.forEach(function (i) { i.classList.add('in'); });

  /* product selector */
  var P = {
    '303': { img: 'assets/img/g303.png', t: 'GRIPCON 303', n: '303', d: 'Type 1 tile adhesive for interior wall and floor tiles — easy to apply, strong bond, water resistant.', u: 'product-303.html' },
    'g307': { img: 'assets/img/g307.png', t: 'GRIPCON G307', n: 'G307', d: 'Type 2 · C2T adhesive for interior and exterior wall and floor tiles — good coverage and frost resistance.', u: 'product-g307.html' }
  };
  var res = $('#result');
  $$('.opt').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.opt').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
      var p = P[b.dataset.pick];
      res.innerHTML = '<img src="' + p.img + '" alt="' + p.t + ' bag"><h4>' + p.t + '</h4><p>' + p.d + '</p><a class="btn btn-primary" href="' + p.u + '" style="justify-self:center;margin-top:8px">View ' + p.n + '</a>';
    });
  });

  /* calculator */
  var form = $('#calcForm');
  if (form) {
    var COVER = 33; // sq ft covered by one 20 kg bag (as advised by the manufacturer)
    var calc = function () {
      var a = parseFloat($('#area').value) || 0, sqft = $('#unit').value === 'sqm' ? a * 10.7639 : a;
      var w = Math.max(0, parseFloat($('#waste').value) || 0);
      var bags = Math.ceil((sqft * (1 + w / 100)) / COVER - 1e-9);
      $('#bags').textContent = a > 0 ? bags : 0;
      $('#kg').textContent = (a > 0 ? bags * 20 : 0) + ' kg';
      $('#sqm').textContent = Math.round(sqft) + ' sq ft (' + (sqft / 10.7639).toFixed(1) + ' m²)';
      $('#rate').textContent = '1 bag = ' + COVER + ' sq ft' + (w ? ' + ' + w + '% wastage' : '');
      $('#calcCta').href = 'contact.html?product=' + $('#prod').value + '&qty=' + bags;
    };
    $$('input,select', form).forEach(function (e) { e.addEventListener('input', calc); });
    var q = new URLSearchParams(location.search).get('product'); if (q) $('#prod').value = q;
    calc();
  }

  /* enquiry form -> WhatsApp / email */
  var ef = $('#enqForm');
  if (ef) {
    var qs = new URLSearchParams(location.search), pp = qs.get('product');
    if (pp) { $$('#pr option').forEach(function (o) { if (o.textContent.toLowerCase().indexOf(pp.toLowerCase()) > -1) o.selected = true; }); }
    if (qs.get('qty')) $('#m').value = 'Estimated requirement: ' + qs.get('qty') + ' bags (20 kg)';
    ef.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = $('#formOk'), n = $('#n').value.trim(), p = $('#p').value.trim();
      if (!n || !p) { ok.textContent = 'Please enter your name and phone number.'; ok.classList.add('show'); return; }
      var msg = 'GRIPCON Enquiry\nName: ' + n + '\nPhone: ' + p + '\nI am a: ' + $('#w').value + '\nProduct: ' + $('#pr').value + '\nLocation: ' + $('#c').value + '\nMessage: ' + $('#m').value;
      if (C.whatsapp) { window.open('https://wa.me/' + C.whatsapp + '?text=' + encodeURIComponent(msg), '_blank'); ok.textContent = 'Thank you! Opening WhatsApp to send your enquiry.'; }
      else if (C.email) { location.href = 'mailto:' + C.email + '?subject=' + encodeURIComponent('GRIPCON Enquiry') + '&body=' + encodeURIComponent(msg); ok.textContent = 'Thank you! Your email app should open.'; }
      else ok.textContent = 'Enquiry form is not connected yet — please add contact details in assets/js/config.js.';
      ok.classList.add('show');
    });
  }
})();
