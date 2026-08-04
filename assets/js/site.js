/* ==========================================================================
   Studio 77 — site behaviour
   Progressive enhancement: the site is fully readable with JS disabled.
   ========================================================================== */
(function () {
  'use strict';

  /* Project data — single source of truth for the Work grid + project detail.
     Photos map to the interiors in /assets/img; slots without a photo fall
     back to an on-brand placeholder tile. Swap in real project photography
     by adding `photo` paths. */
  var PROJECTS = [
    { id: 'p1', name: 'Fort Greene Brownstone', meta: 'Residential · 2025', cat: 'Residential',
      tone: 'var(--sienna-100)', photo: 'assets/img/interior-3.jpg',
      tagA: 'Warm minimal', tagB: 'Full renovation',
      lede: 'A four-storey brownstone brought back to life for a young couple who host constantly and travel often.',
      body: 'We opened up the parlour floor for the way they actually entertain, kept the original plaster mouldings, and layered in sienna-toned walls, brass hardware and collected vintage pieces that feel gathered over years rather than delivered in a week.',
      facts: [ ['Location','Fort Greene, Brooklyn'], ['Scope','Full renovation'], ['Area','3,100 sq ft'], ['Year','2025'] ],
      gallery: ['assets/img/interior-1.jpg', 'assets/img/interior-5.jpg'] },
    { id: 'p2', name: 'Tribeca Loft', meta: 'Residential · 2025', cat: 'Residential',
      tone: 'var(--brass-200)', photo: 'assets/img/interior-1.jpg',
      tagA: 'Warm minimal', tagB: 'Full renovation',
      lede: 'A 2,400 sq ft loft reimagined around the way a young family actually moves through their day.',
      body: 'We kept the raw structure — cast-iron columns, oak floors — and layered in warm, tactile finishes: sienna-toned plaster, brass fittings, and pieces collected slowly to feel like home rather than a showroom.',
      facts: [ ['Location','Tribeca, Manhattan'], ['Scope','Full renovation'], ['Area','2,400 sq ft'], ['Year','2025'] ],
      gallery: ['assets/img/interior-2.jpg', 'assets/img/interior-4.jpg'] },
    { id: 'p3', name: 'West Village Cafe', meta: 'Hospitality · 2024', cat: 'Hospitality',
      tone: 'var(--neutral-300)', photo: 'assets/img/interior-5.jpg',
      tagA: 'Hospitality', tagB: 'Ground-up',
      lede: 'A thirty-seat neighbourhood cafe designed to feel like the living room the block was missing.',
      body: 'Bone plaster, oak banquettes and a long brass rail anchor the room; the lighting drops low at dusk so the space shifts from morning flat-white to evening natural wine without changing a bulb.',
      facts: [ ['Location','West Village, Manhattan'], ['Scope','Full fit-out'], ['Area','900 sq ft'], ['Year','2024'] ],
      gallery: ['assets/img/interior-2.jpg', null] },
    { id: 'p4', name: 'Williamsburg Duplex', meta: 'Residential · 2024', cat: 'Residential',
      tone: 'var(--brass-100)', photo: 'assets/img/interior-2.jpg',
      tagA: 'Warm minimal', tagB: 'Furnishing',
      lede: 'A newly-built duplex given warmth, weight and a sense of having always been there.',
      body: 'The bones were good but blank. We warmed the palette to bone and espresso, brought in linen, oak and a few strong vintage anchors, and let the double-height living room breathe.',
      facts: [ ['Location','Williamsburg, Brooklyn'], ['Scope','Furnishing & styling'], ['Area','1,800 sq ft'], ['Year','2024'] ],
      gallery: ['assets/img/interior-4.jpg', 'assets/img/interior-3.jpg'] },
    { id: 'p5', name: 'Nolita Pied-a-terre', meta: 'Residential · 2024', cat: 'Residential',
      tone: 'var(--neutral-200)', photo: 'assets/img/interior-4.jpg',
      tagA: 'Compact', tagB: 'Renovation',
      lede: 'A compact one-bedroom made to feel generous through light, storage and a single confident material palette.',
      body: 'Every wall earns its keep: joinery in warm oak, a plaster kitchen that disappears, and a bed nook wrapped in bone linen. Small, but never tight.',
      facts: [ ['Location','Nolita, Manhattan'], ['Scope','Renovation'], ['Area','650 sq ft'], ['Year','2024'] ],
      gallery: [null, null] },
    { id: 'p6', name: 'Gowanus Wine Room', meta: 'Hospitality · 2023', cat: 'Hospitality',
      tone: 'var(--sienna-100)', photo: null,
      tagA: 'Hospitality', tagB: 'Fit-out',
      lede: 'An intimate wine room carved into a former workshop, all low light and warm materials.',
      body: 'We left the brick honest and rough, then softened everything around it — bone plaster ceiling, brass shelving, deep sienna banquettes — so the room feels like a secret worth keeping.',
      facts: [ ['Location','Gowanus, Brooklyn'], ['Scope','Full fit-out'], ['Area','1,100 sq ft'], ['Year','2023'] ],
      gallery: [null, null] },
  ];
  window.STUDIO77_PROJECTS = PROJECTS;

  var LAMP = '<span class="media__placeholder" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="var(--espresso)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 22 L20 12 H28 L31 22 Z"/><path d="M17 22 H31"/><path d="M18.4 22 V25 M20.3 22 V25.4 M22.1 22 V25 M24 22 V25.6 M25.9 22 V25 M27.7 22 V25.4 M29.6 22 V25"/><path d="M24 12 V9"/><path d="M24 25.6 V34"/><path d="M20 34 H28"/></svg></span>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' })[c]; }); }

  /* Build a media tile: real photo (cover) or on-brand placeholder. */
  function mediaTile(ratio, photo, tone, alt, lazy) {
    var inner = photo
      ? '<img class="media__img" src="' + esc(photo) + '" alt="' + esc(alt || '') + '"' + (lazy ? ' loading="lazy"' : '') + '>'
      : LAMP;
    var bg = tone ? ' style="background:' + tone + '"' : '';
    return '<div class="media media--' + ratio + '"' + bg + '>' + inner + '</div>';
  }
  window.STUDIO77_mediaTile = mediaTile;

  /* ---------- Sidebar drawer nav ---------- */
  function initNav() {
    var toggle = document.querySelector('.nav-toggle');
    var drawer = document.getElementById('site-nav');
    if (!toggle || !drawer) return;

    // Highlight the current page in the drawer.
    var here = (location.pathname.split('/').pop() || 'index.html');
    [].forEach.call(drawer.querySelectorAll('.drawer__link'), function (a) {
      if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page');
    });

    function open() {
      drawer.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';               // lock scroll behind the drawer
      var first = drawer.querySelector('.drawer__close');
      if (first) first.focus();
    }
    function close() {
      drawer.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      toggle.focus();
    }
    toggle.addEventListener('click', open);
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]') || e.target.closest('a')) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) close();
    });
  }

  /* ---------- Reveal on load (above the fold) + on scroll (below) ----------
     Above-the-fold elements reveal deterministically on the first frame, so the
     hero never waits on (or gets stuck behind) IntersectionObserver latency.
     Below-the-fold elements reveal as they scroll into view. A safety net
     guarantees nothing can ever remain invisible. */
  var _io = null;
  function reveal(el) {
    if (el.classList.contains('is-visible')) return;
    if (el.hasAttribute('data-stagger')) {
      [].slice.call(el.children).forEach(function (child, i) { child.style.transitionDelay = (i * 60) + 'ms'; });
    }
    el.classList.add('is-visible');
  }
  function initReveal(scope) {
    var els = [].slice.call((scope || document).querySelectorAll('.reveal:not(.is-visible)'));
    if (!els.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(reveal); return; }
    if (!_io) {
      _io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { _io.unobserve(entry.target); reveal(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    }
    var vh = window.innerHeight || 800;
    els.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) {
        requestAnimationFrame(function () { reveal(el); });   // in view now → reveal immediately
      } else {
        _io.observe(el);                                       // below the fold → reveal on scroll
      }
    });
    // Safety net: reveal anything still hidden shortly after load.
    setTimeout(function () { els.forEach(reveal); }, 1400);
  }

  /* ---------- Work grid + filters ---------- */
  function renderWorkCard(p, ratio) {
    return '<a class="work-card reveal" href="project.html?id=' + p.id + '" data-cat="' + p.cat + '">' +
      mediaTile(ratio, p.photo, p.tone, p.name + ' — ' + p.meta, true) +
      '<h3 class="work-card__title" style="font-size:' + (ratio === '4x3' ? '24px' : '22px') + '">' + esc(p.name) + '</h3>' +
      '<div class="work-card__meta">' + esc(p.meta) + '</div></a>';
  }

  function initHomeFeatured() {
    var grid = document.getElementById('featured-grid');
    if (!grid) return;
    grid.innerHTML = PROJECTS.slice(0, 4).map(function (p) { return renderWorkCard(p, '4x3'); }).join('');
  }

  /* Homepage feed — staggered, offset editorial grid. Minimal text. */
  function initHomeFeed() {
    var feed = document.getElementById('home-feed');
    if (!feed) return;
    feed.classList.add('home-feed');
    var list = PROJECTS.filter(function (p) { return p.photo; }).slice(0, 5);
    var aspects = ['4 / 5', '3 / 4', '1 / 1', '4 / 5', '3 / 4'];   // varied heights create the stagger
    feed.innerHTML = list.map(function (p, i) {
      var locFact = p.facts.filter(function (f) { return f[0] === 'Location'; })[0];
      var loc = locFact ? locFact[1] : p.meta;
      return '<a class="hf reveal" href="project.html?id=' + p.id + '" aria-label="' + esc(p.name) + ' — ' + esc(p.cat) + ', ' + esc(loc) + '">' +
        '<div class="hf__media" style="aspect-ratio:' + aspects[i % aspects.length] + '">' +
          '<img class="hf__img" src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy">' +
          '<div class="hf__overlay"><span class="hf__title">' + esc(p.name) + '</span></div>' +
        '</div>' +
      '</a>';
    }).join('');
    initReveal();
  }

  function initWork() {
    var grid = document.getElementById('work-grid');
    if (!grid) return;
    var filterRow = document.getElementById('work-filters');
    var current = 'All';
    function draw() {
      var list = PROJECTS.filter(function (p) { return current === 'All' || p.cat === current; });
      grid.innerHTML = list.map(function (p) { return renderWorkCard(p, '4x5'); }).join('');
      initReveal();
    }
    if (filterRow) {
      filterRow.addEventListener('click', function (e) {
        var btn = e.target.closest('.tag'); if (!btn) return;
        current = btn.getAttribute('data-filter');
        [].slice.call(filterRow.querySelectorAll('.tag')).forEach(function (t) {
          t.setAttribute('aria-pressed', t === btn ? 'true' : 'false');
        });
        draw();
      });
    }
    draw();
  }

  /* ---------- Project detail ---------- */
  function initProject() {
    var root = document.getElementById('project-root');
    if (!root) return;
    var id = new URLSearchParams(location.search).get('id') || 'p1';
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0] || PROJECTS[0];
    document.title = p.name + ' — Studio 77';

    var g0 = mediaTile('4x5', p.gallery[0], 'var(--sienna-100)', p.name + ' detail', true);
    var g1 = mediaTile('4x5', p.gallery[1], 'var(--neutral-200)', p.name + ' detail', true);

    root.innerHTML =
      '<div class="detail-head">' +
        '<a class="back-link" href="work.html">← Back to work</a>' +
        '<div class="detail-titlerow">' +
          '<div><div class="overline" style="margin-bottom:14px">' + esc(p.meta) + '</div>' +
          '<h1>' + esc(p.name) + '</h1></div>' +
          '<div class="detail-tags"><span class="badge badge--brand">' + esc(p.tagA) + '</span>' +
          '<span class="badge badge--accent">' + esc(p.tagB) + '</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="detail-hero reveal">' + mediaTile('21x9', p.photo, p.tone, p.name, false) + '</div>' +
      '<section class="detail-body">' +
        '<div class="reveal"><p class="detail-lede">' + esc(p.lede) + '</p><p class="detail-prose">' + esc(p.body) + '</p></div>' +
        '<div class="facts reveal">' + p.facts.map(function (f) {
          return '<div class="fact"><span class="overline fact__k">' + esc(f[0]) + '</span><span class="fact__v">' + esc(f[1]) + '</span></div>';
        }).join('') + '</div>' +
      '</section>' +
      '<div class="detail-gallery reveal" data-stagger>' + g0 + g1 + '</div>' +
      '<section class="detail-cta">' +
        '<p class="detail-cta__q">Have a space with this kind of potential?</p>' +
        '<div style="display:flex;justify-content:center"><a class="btn btn--primary btn--md" href="contact.html">Book a consultation</a></div>' +
      '</section>';
    initReveal();
  }

  /* ---------- Contact form ---------- */
  function initContact() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var card = document.getElementById('form-card');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      card.innerHTML =
        '<div class="form-sent"><h3>Thank you.</h3>' +
        '<p>We’ve received your note and will reply within two business days.</p>' +
        '<div style="display:flex;justify-content:center">' +
        '<button type="button" class="btn btn--secondary btn--md" id="send-another">Send another</button></div></div>';
      showToast();
      document.getElementById('send-another').addEventListener('click', function () { location.reload(); });
    });
  }

  function showToast() {
    var host = document.getElementById('toast-host');
    if (!host) return;
    host.innerHTML =
      '<div class="toast-wrap"><div class="toast" role="status">' +
      '<div style="flex:1"><div class="toast__title">Request sent</div>' +
      '<div class="toast__body">We’ll be in touch within two business days.</div></div>' +
      '<button class="toast__close" aria-label="Dismiss">×</button></div></div>';
    var t = setTimeout(clear, 4000);
    host.querySelector('.toast__close').addEventListener('click', function () { clearTimeout(t); clear(); });
    function clear() { host.innerHTML = ''; }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    initHomeFeatured();
    initHomeFeed();
    initWork();
    initProject();
    initContact();
    initReveal();
  });
})();
