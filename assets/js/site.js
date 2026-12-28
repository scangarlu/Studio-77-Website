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
    { id: 'prospect-park', name: 'Park Slope Home', meta: 'Park Slope, Brooklyn', cat: 'Full Home',
      tone: 'var(--sienna-100)',
      photo: 'assets/img/projects/prospect-park/hero.jpg',
      before: 'assets/img/projects/prospect-park/before.jpg',
      pairs: [
        { before: 'assets/img/projects/prospect-park/before.jpg', after: 'assets/img/projects/prospect-park/hero.jpg', ar: '1600 / 1066' },
        { before: 'assets/img/projects/prospect-park/before-dining.jpg', after: 'assets/img/projects/prospect-park/after-2.jpg', ar: '1400 / 933' },
        { before: 'assets/img/projects/prospect-park/before-bedroom.jpg', after: 'assets/img/projects/prospect-park/after-bedroom.jpg', ar: '1050 / 1400' }
      ],
      tagA: 'Warm minimal', tagB: 'Full home',
      lede: 'A Park Slope brownstone apartment, reworked room by room into a warm, collected home.',
      body: 'The bones were full of character — a brick chimney breast, tall parlour windows, deep plank floors. We leaned into them: a rust-toned palette, cane and oak pieces, and greenery that pulls the garden into the room.',
      facts: [ ['Location','Park Slope, Brooklyn'], ['Scope','Full-home furnishing & styling'] ],
      gallery: [{ src: 'assets/img/projects/prospect-park/after-1.jpg', label: 'After' }, { src: 'assets/img/projects/prospect-park/after-3.jpg', label: 'After' }, { src: 'assets/img/projects/prospect-park/design.jpg', label: 'Design process' }] },
    { id: 'noho', name: 'NoHo Loft', meta: 'NoHo, Manhattan', cat: 'Single Room',
      tone: 'var(--brass-200)',
      photo: 'assets/img/projects/noho/hero.jpg',
      before: 'assets/img/projects/noho/before.jpg',
      tagA: 'Warm minimal', tagB: 'Living room',
      lede: 'Studio 77’s own NoHo loft — a narrow, cast-iron-era space made warm and whole with light, texture and pieces collected over time.',
      body: 'We kept the loft honest — exposed brick, original timber floors, factory windows — and layered in warmth: a kilim underfoot, soft linen seating, and brass that catches the late-afternoon light. Proof that a small footprint can still feel generous.',
      facts: [ ['Location','NoHo, Manhattan'], ['Scope','Living room design & styling'] ],
      pairs: [
        { before: 'assets/img/projects/noho/before.jpg', after: 'assets/img/projects/noho/hero.jpg', fit: 'natural' }
      ],
      gallery: [{ src: 'assets/img/projects/noho/after-3.jpg', label: 'After' }, { src: 'assets/img/projects/noho/after-2.jpg', label: 'After' }] },
    { id: 'west-village-apt', name: 'West Village Apartment', meta: 'West Village, Manhattan', cat: 'Single Room',
      tone: 'var(--neutral-200)',
      photo: 'assets/img/projects/west-village-apt/cover.jpg',
      before: 'assets/img/projects/west-village-apt/before.jpg',
      pairs: [
        { before: 'assets/img/projects/west-village-apt/before.jpg', after: 'assets/img/projects/west-village-apt/cover.jpg', fit: 'natural' }
      ],
      tagA: 'Warm modern', tagB: 'Living room',
      lede: 'A West Village apartment reworked into a warm, modern living room — exposed brick, clean lines and pieces chosen to last.',
      body: 'We opened up the brick behind the media wall, floated a white-oak console and bar beneath it, and anchored the room with a deep linen sofa, a Noguchi-style table and a jute rug. Considered and easy to live in — built for a drink poured, a game on, and friends over.',
      facts: [ ['Location','West Village, Manhattan'], ['Scope','Living room design & styling'] ],
      gallery: [{ src: 'assets/img/projects/west-village-apt/design.jpg', label: 'Design process' }] },
    { id: 'west-village', name: 'West Village Living Room', meta: 'West Village, Manhattan', cat: 'Single Room',
      tone: 'var(--neutral-200)',
      photo: 'assets/img/projects/west-village/after-2.jpg',
      before: 'assets/img/projects/west-village/before.jpg',
      pairs: [
        { before: 'assets/img/projects/west-village/before-living.jpg', after: 'assets/img/projects/west-village/after-living.jpg', ar: '4068 / 4851' },
        { before: 'assets/img/projects/west-village/before.jpg', after: 'assets/img/projects/west-village/hero.jpg', ar: '1600 / 1066' }
      ],
      tagA: 'Warm minimal', tagB: 'Living & dining',
      lede: 'A West Village living and dining room taken from grey and generic to warm, personal and genuinely lived-in.',
      body: 'We swapped a dark sectional for a soft bone sofa, brought in a woven-leather lounge chair and a jute rug, and let the pre-war parquet and leafy outlook do the rest — a small apartment that now feels like a whole home.',
      facts: [ ['Location','West Village, Manhattan'], ['Scope','Living & dining design'] ],
      gallery: [{ src: 'assets/img/projects/west-village/after-1.jpg', label: 'After' }] },
    { id: 'east-village', name: 'East Village Apartment', meta: 'East Village, Manhattan', cat: 'Single Room',
      tone: 'var(--brass-100)',
      photo: 'assets/img/projects/east-village/after-1.jpg',
      before: 'assets/img/projects/east-village/before.jpg',
      pairs: [
        { before: 'assets/img/projects/east-village/before.jpg', after: 'assets/img/projects/east-village/after-1.jpg', fit: 'natural' }
      ],
      tagA: 'Compact', tagB: 'Styling',
      lede: 'A compact East Village apartment given warmth and a point of view through art, texture and a few confident pieces.',
      body: 'Working with what was already there, we edited and layered — a bold landscape over the sofa, sculptural ceramics, a vintage rug — so the rooms feel curated and calm rather than furnished all at once.',
      facts: [ ['Location','East Village, Manhattan'], ['Scope','Furnishing & styling'] ],
      gallery: [{ src: 'assets/img/projects/east-village/hero.jpg', label: 'After' }, { src: 'assets/img/projects/east-village/design.jpg', label: 'Design process' }] },
    { id: 'bethesda', name: 'Bethesda Apartment', meta: 'Bethesda, Maryland', cat: 'Full Home',
      tone: 'var(--neutral-300)',
      photo: 'assets/img/projects/bethesda/hero.jpg',
      before: 'assets/img/projects/bethesda/before.jpg',
      tagA: 'Full apartment', tagB: 'Furnishing',
      lede: 'A bright apartment furnished from an empty shell into a warm, modern home with a view.',
      body: 'We started with blank parquet and a wall of glass and built warmth in: a rust velvet sectional, Cesca cane chairs, an abstract rug and an arc lamp to frame the skyline. Clean, current and easy to live in.',
      facts: [ ['Location','Bethesda, Maryland'], ['Scope','Full-apartment furnishing'] ],
      pairs: [
        { before: 'assets/img/projects/bethesda/before.jpg', after: 'assets/img/projects/bethesda/hero.jpg', fit: 'natural' },
        { before: 'assets/img/projects/bethesda/before-bedroom.jpg', after: 'assets/img/projects/bethesda/after-2.jpg', fit: 'natural' }
      ],
      gallery: [{ src: 'assets/img/projects/bethesda/after-1.jpg', label: 'After' }, { src: 'assets/img/projects/bethesda/design.jpg', label: 'Design process' }] },
  ];
  window.STUDIO77_PROJECTS = PROJECTS;

  var LAMP = '<span class="media__placeholder" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="var(--espresso)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 22 L20 12 H28 L31 22 Z"/><path d="M17 22 H31"/><path d="M18.4 22 V25 M20.3 22 V25.4 M22.1 22 V25 M24 22 V25.6 M25.9 22 V25 M27.7 22 V25.4 M29.6 22 V25"/><path d="M24 12 V9"/><path d="M24 25.6 V34"/><path d="M20 34 H28"/></svg></span>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' })[c]; }); }

  /* Build a media tile. Real photos render at their NATURAL aspect ratio
     (full image, never cropped). The `ratio` only shapes the placeholder tile
     used when a project has no photo. */
  function mediaTile(ratio, photo, tone, alt, lazy) {
    if (photo) {
      return '<div class="media media--photo"><img class="media__img" src="' + esc(photo) +
        '" alt="' + esc(alt || '') + '"' + (lazy ? ' loading="lazy"' : '') + '></div>';
    }
    var bg = tone ? ' style="background:' + tone + '"' : '';
    return '<div class="media media--' + ratio + '"' + bg + '>' + LAMP + '</div>';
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
    var list = PROJECTS.filter(function (p) { return p.photo; });
    feed.innerHTML = list.map(function (p) {
      var locFact = p.facts.filter(function (f) { return f[0] === 'Location'; })[0];
      var loc = locFact ? locFact[1] : p.meta;
      return '<a class="hf reveal" href="project.html?id=' + p.id + '" aria-label="' + esc(p.name) + ' — ' + esc(p.cat) + ', ' + esc(loc) + '">' +
        '<div class="hf__media">' +   // natural aspect: full image, no crop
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
    var id = new URLSearchParams(location.search).get('id') || 'prospect-park';
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0] || PROJECTS[0];
    document.title = p.name + ' — Studio 77';

    // Before & after — one or more paired rows. Uses p.pairs when present,
    // otherwise falls back to a single pair of p.before + p.photo.
    var pairs = (p.pairs && p.pairs.length) ? p.pairs
              : (p.before ? [{ before: p.before, after: p.photo, ar: p.baAr }] : []);
    var ba = '';
    if (pairs.length) {
      var baTile = function (src, alt, ar) {   // fixed-frame tile, cover-cropped
        return '<div class="media media--ba" style="aspect-ratio:' + ar + '"><img class="media__img" src="' +
          esc(src) + '" alt="' + esc(alt) + '" loading="lazy"></div>';
      };
      var rows = pairs.map(function (pr) {
        var beforeTile, afterTile;
        if (pr.fit === 'natural') {
          // Show both images in full at their natural shape (no crop). Use when
          // before/after orientations differ and full scope matters more than even heights.
          beforeTile = mediaTile('4x3', pr.before, 'var(--neutral-200)', p.name + ' — before', true);
          afterTile = mediaTile('4x3', pr.after, p.tone, p.name + ' — after', true);
        } else {
          // Both tiles share the AFTER's aspect ratio: the after fills it exactly
          // (uncropped) and the before is cropped (cover) to match — even rows.
          var ar = pr.ar || '4 / 3';
          beforeTile = baTile(pr.before, p.name + ' — before', ar);
          afterTile = baTile(pr.after, p.name + ' — after', ar);
        }
        return '<div class="ba-grid" data-stagger>' +
          '<div class="ba-item"><span class="ba-tag">Before</span>' + beforeTile + '</div>' +
          '<div class="ba-item"><span class="ba-tag ba-tag--after">After</span>' + afterTile + '</div>' +
        '</div>';
      }).join('');
      ba = '<section class="ba reveal">' +
        '<div class="ba__head"><span class="overline">The Transformation</span><h2>Before &amp; after</h2></div>' +
        rows + '</section>';
    }

    // Gallery of additional photos. An item can be a plain src string, or
    // { src, label } to show a label chip (e.g. "Design process").
    var galleryHtml = p.gallery.filter(Boolean).map(function (item) {
      var src = (typeof item === 'string') ? item : item.src;
      var label = (typeof item === 'string') ? null : item.label;
      var chipClass = 'ba-tag' + (label === 'After' ? ' ba-tag--after' : '');
      var chip = label ? '<span class="' + chipClass + '">' + esc(label) + '</span>' : '';
      var alt = (label ? label + ' — ' : '') + p.name;
      return '<div class="media media--photo">' + chip +
        '<img class="media__img" src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy"></div>';
    }).join('');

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
      ba +
      '<div class="detail-gallery reveal" data-stagger>' + galleryHtml + '</div>' +
      '<section class="detail-cta">' +
        '<p class="detail-cta__q">Have a space with this kind of potential?</p>' +
        '<div style="display:flex;justify-content:center"><a class="btn btn--primary btn--md" href="contact.html">Book a consultation</a></div>' +
      '</section>';
    initReveal();
    initLightbox(root);
  }

  /* ---------- Lightbox ----------
     Click (or keyboard-activate) any project photo to view it enlarged in a
     full-screen overlay, then page through the rest with the ‹ › controls or
     arrow keys. The overlay shows the full source image (so a cover-cropped
     "before" opens uncropped) and keeps its Before / After / Design label.
     Closes on backdrop, ×, or Escape. */
  function initLightbox(scope) {
    var imgs = scope.querySelectorAll('.media__img');
    if (!imgs.length) return;

    // Collect every project photo in document order, each with its label (if any).
    // The label lives in a sibling .ba-tag — inside .ba-item for before/after
    // rows, or inside .media for gallery tiles.
    var items = Array.prototype.map.call(imgs, function (img) {
      var container = img.closest('.ba-item') || img.closest('.media');
      var chip = container ? container.querySelector('.ba-tag') : null;
      return { el: img, label: chip ? chip.textContent.trim() : '' };
    });

    var overlay = document.getElementById('lightbox');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'lightbox';
      overlay.className = 'lightbox';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML =
        '<div class="lightbox__backdrop" data-close></div>' +
        '<button type="button" class="lightbox__close" aria-label="Close enlarged image" data-close>\u00d7</button>' +
        '<button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Previous image" data-prev>\u2039</button>' +
        '<button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Next image" data-next>\u203a</button>' +
        '<figure class="lightbox__fig" role="dialog" aria-modal="true" aria-label="Enlarged image">' +
          '<span class="lightbox__tag" hidden></span>' +
          '<img class="lightbox__img" alt="">' +
        '</figure>';
      document.body.appendChild(overlay);

      overlay.addEventListener('click', function (e) {
        if (e.target.hasAttribute('data-close')) closeLb();
        else if (e.target.hasAttribute('data-prev')) step(-1);
        else if (e.target.hasAttribute('data-next')) step(1);
      });
      document.addEventListener('keydown', function (e) {
        if (!overlay.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLb();
        else if (e.key === 'ArrowRight') step(1);
        else if (e.key === 'ArrowLeft') step(-1);
      });
    }

    var lbImg = overlay.querySelector('.lightbox__img');
    var lbTag = overlay.querySelector('.lightbox__tag');
    var closeBtn = overlay.querySelector('.lightbox__close');
    var prevBtn = overlay.querySelector('[data-prev]');
    var nextBtn = overlay.querySelector('[data-next]');
    // These change per page render, so rebind the current collection each init.
    var current = 0;
    var lastFocus = null;
    var multi = items.length > 1;
    prevBtn.hidden = nextBtn.hidden = !multi;

    function show(i) {
      current = (i + items.length) % items.length;
      var it = items[current];
      lbImg.src = it.el.currentSrc || it.el.src;
      lbImg.alt = it.el.alt || '';
      if (it.label) {
        lbTag.textContent = it.label;
        lbTag.className = 'lightbox__tag' + (it.label === 'After' ? ' ba-tag--after' : '');
        lbTag.hidden = false;
      } else {
        lbTag.hidden = true;
      }
    }
    function step(d) { if (multi) show(current + d); }

    function openLb(i) {
      show(i);
      lastFocus = document.activeElement;
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }
    function closeLb() {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      lbImg.removeAttribute('src');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    items.forEach(function (it, i) {
      var img = it.el;
      img.classList.add('is-zoomable');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Enlarge image' + (img.alt ? ': ' + img.alt : ''));
      img.addEventListener('click', function () { openLb(i); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); }
      });
    });
  }

  /* ---------- Contact form ----------
     Posts to the address in the form's action attribute (Formspree). The thank-you
     only appears once the service confirms it accepted the message; on any failure
     the visitor keeps what they typed and is given the studio's email address. */
  function initContact() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var card = document.getElementById('form-card');
    var button = form.querySelector('button[type="submit"]');
    var buttonText = button.textContent;
    var formError = document.getElementById('form-error');
    var messages = {
      name: 'Please enter your name.',
      email: 'Please enter an email address we can reply to.',
      message: 'Please tell us a little about the space.'
    };
    var sending = false;
    form.noValidate = true;   // with JS on, our own messages replace the browser's

    function check(field) {
      var ok = field.validity.valid && field.value.trim() !== '';
      var note = document.getElementById(field.id + '-error');
      note.textContent = ok ? '' : messages[field.name];
      note.hidden = ok;
      if (ok) field.removeAttribute('aria-invalid');
      else field.setAttribute('aria-invalid', 'true');
      return ok;
    }

    var required = Array.prototype.slice.call(form.querySelectorAll('[required]'));
    required.forEach(function (field) {
      field.addEventListener('input', function () {
        if (field.getAttribute('aria-invalid')) check(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      formError.hidden = true;
      var bad = required.filter(function (field) { return !check(field); });
      if (bad.length) { bad[0].focus(); return; }

      sending = true;
      button.disabled = true;
      button.textContent = 'Sending…';
      var abort = new AbortController();
      var timer = setTimeout(function () { abort.abort(); }, 15000);

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
        signal: abort.signal
      }).then(function (res) {
        if (!res.ok) throw new Error('Form service answered ' + res.status);
        showSent();
      }).catch(function () {
        formError.innerHTML = 'Sorry, your message didn’t go through. Please try again, or email us at ' +
          '<a href="mailto:sara@studio77design.com">sara@studio77design.com</a>.';
        formError.hidden = false;
      }).then(function () {
        clearTimeout(timer);
        sending = false;
        button.disabled = false;
        button.textContent = buttonText;
      });
    });

    function showSent() {
      card.innerHTML =
        '<div class="form-sent"><h3 tabindex="-1">Thank you.</h3>' +
        '<p>We’ve received your note and will reply within two business days.</p>' +
        '<div style="display:flex;justify-content:center">' +
        '<button type="button" class="btn btn--secondary btn--md" id="send-another">Send another</button></div></div>';
      card.querySelector('h3').focus();
      showToast();
      document.getElementById('send-another').addEventListener('click', function () { location.reload(); });
    }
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
