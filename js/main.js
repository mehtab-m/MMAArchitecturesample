/* Mitchel Marshall Architect PLLC (MMA) — interactions */
(() => {
  const root = document.documentElement;
  const body = document.body;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- split hero title into masked words ---------- */
  $$('[data-split]').forEach((el) => {
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--i', i++);
            w.appendChild(inner);
            frag.appendChild(w);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    };
    walk(el);
  });

  /* ---------- loader ---------- */
  const finishLoading = () => root.classList.add('is-loaded');
  if (reduce) {
    finishLoading();
  } else {
    const start = performance.now();
    const done = () => setTimeout(finishLoading, Math.max(0, 1700 - (performance.now() - start)));
    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done, { once: true });
    setTimeout(finishLoading, 4000); // never hold the page hostage to a slow image
  }

  /* ---------- reveal on scroll ---------- */
  const revealEls = $$('[data-rv], .footer__word');
  // stagger siblings that reveal together
  $$('.stats, .services__grid, .steps, .timeline, .projects__list').forEach((group) => {
    $$('[data-rv]', group).forEach((el, idx) => el.style.setProperty('--d', `${(idx % 4) * 0.1}s`));
  });
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- counters ---------- */
  const counters = $$('[data-count]');
  const runCounter = (el) => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = target + suffix; return; }
    const dur = 1600;
    const t0 = performance.now();
    const tick = (t) => {
      const p = clamp((t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { runCounter(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    counters.forEach((c) => cio.observe(c));
  } else {
    counters.forEach(runCounter);
  }

  /* ---------- nav: solid after hero, hide on scroll down ---------- */
  const nav = $('.nav');
  const navLinks = $$('.nav__links a');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  let lastY = window.scrollY;

  /* ---------- horizontal gallery ---------- */
  const work = $('.work');
  const pin = $('.work__pin');
  const track = $('.work__track');
  const intro = $('.work__intro');
  const horizontalQuery = window.matchMedia('(min-width: 901px)');
  let hDist = 0;

  const sizeGallery = () => {
    if (reduce || !horizontalQuery.matches) {
      work.style.height = '';
      track.style.transform = '';
      hDist = 0;
      return;
    }
    const visible = pin.clientWidth - intro.offsetWidth;
    hDist = Math.max(0, track.scrollWidth - visible);
    work.style.height = `${window.innerHeight + hDist}px`;
  };

  /* ---------- line progress (process + timeline) ---------- */
  const lineEls = [$('.steps'), $('.timeline')].filter(Boolean);

  /* ---------- parallax ---------- */
  const parallaxEls = $$('[data-parallax]');

  const progressBar = $('.progress span');

  const onScroll = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;

    // page progress
    const max = document.documentElement.scrollHeight - vh;
    progressBar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);

    // nav state
    nav.classList.toggle('is-scrolled', y > 40);
    const menuOpen = $('.menu').classList.contains('is-open');
    nav.classList.toggle('is-hidden', !menuOpen && y > lastY && y > vh * 0.6);
    lastY = y;

    // active nav link
    let current = null;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < vh * 0.4) current = s; });
    navLinks.forEach((a) => a.classList.toggle('is-active', current && a.getAttribute('href') === `#${current.id}`));

    if (reduce) return;

    // gallery
    if (hDist > 0) {
      const p = clamp((y - work.offsetTop) / hDist);
      track.style.transform = `translate3d(${-p * hDist}px,0,0)`;
    }

    // lines
    lineEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.75 - r.top) / r.height);
      el.style.setProperty('--p', p.toFixed(3));
    });

    // parallax
    parallaxEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      const offset = (r.top + r.height / 2 - vh / 2) * -(+el.dataset.parallax || 0.1);
      el.style.transform = `translate3d(0,${offset.toFixed(1)}px,0)`;
    });
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });
  window.addEventListener('resize', () => { sizeGallery(); onScroll(); });
  window.addEventListener('load', () => { sizeGallery(); onScroll(); });
  horizontalQuery.addEventListener?.('change', () => { sizeGallery(); onScroll(); });
  $$('img', track).forEach((img) => img.addEventListener('load', sizeGallery, { once: true }));
  sizeGallery();
  onScroll();

  // When reduced motion skips the line animation, show lines full
  if (reduce) lineEls.forEach((el) => el.style.setProperty('--p', 1));

  /* ---------- mobile menu ---------- */
  const toggle = $('.nav__toggle');
  const menu = $('.menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    body.classList.toggle('is-locked', open);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
    } else {
      menu.classList.remove('is-open');
      setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, reduce ? 0 : 800);
    }
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- custom cursor ---------- */
  const cursor = $('.cursor');
  if (finePointer && !reduce && cursor) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    window.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; cursor.classList.add('is-on'); }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      requestAnimationFrame(loop);
    };
    loop();
    $$('.shot').forEach((s) => {
      s.addEventListener('mouseenter', () => cursor.classList.add('is-view'));
      s.addEventListener('mouseleave', () => cursor.classList.remove('is-view'));
    });
  }

  /* ---------- magnetic buttons ---------- */
  if (finePointer && !reduce) {
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25;
        const y = (e.clientY - r.top - r.height / 2) * 0.35;
        btn.style.transform = `translate(${x}px,${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- lightbox ---------- */
  const shots = $$('.shot');
  const lb = $('.lightbox');
  const lbImg = $('img', lb);
  const lbCap = $('figcaption', lb);
  let lbIndex = 0;
  let lastFocus = null;

  const showShot = (i) => {
    lbIndex = (i + shots.length) % shots.length;
    const img = $('img', shots[lbIndex]);
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = `${String(lbIndex + 1).padStart(2, '0')} / ${String(shots.length).padStart(2, '0')} — ${img.alt}`;
  };
  const openLb = (i) => {
    lastFocus = document.activeElement;
    showShot(i);
    lb.hidden = false;
    body.classList.add('is-locked');
    requestAnimationFrame(() => lb.classList.add('is-open'));
    $('.lightbox__close', lb).focus();
  };
  const closeLb = () => {
    lb.classList.remove('is-open');
    body.classList.remove('is-locked');
    setTimeout(() => { lb.hidden = true; }, reduce ? 0 : 400);
    lastFocus?.focus();
  };
  shots.forEach((s, i) => s.addEventListener('click', () => openLb(i)));
  $('.lightbox__close', lb).addEventListener('click', closeLb);
  $('.lightbox__prev', lb).addEventListener('click', () => showShot(lbIndex - 1));
  $('.lightbox__next', lb).addEventListener('click', () => showShot(lbIndex + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') showShot(lbIndex - 1);
    if (e.key === 'ArrowRight') showShot(lbIndex + 1);
  });

  /* ---------- contact form → prefilled email ---------- */
  const form = $('#contact-form');
  const err = $('.form__error', form);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get('name') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();
    if (!name || !message) { err.hidden = false; return; }
    err.hidden = true;
    const type = data.get('type');
    const location = (data.get('location') || '').toString().trim();
    const subject = `New project enquiry: ${type}${location ? ` in ${location}` : ''}`;
    const bodyText = `Hi Mitchel,\n\n${message}\n\nProject type: ${type}\nLocation: ${location || 'n/a'}\n\nThanks,\n${name}`;
    window.location.href = `mailto:dream@mmarch.design?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  });

  /* ---------- footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
