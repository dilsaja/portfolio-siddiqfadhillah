/* ==========================================================================
   ANIMATIONS.JS — Kinetic text reveal, GSAP Hero, 3D tilt, & ScrollTrigger
   ========================================================================== */

(() => {
  if (!window.gsap || matchMedia('(prefers-reduced-motion:reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);

  // ---------- 1. KINETIC TEXT SPLIT (Huruf / Kata muncul saat refresh) ----------
  function splitText(el, byCharInEm = true) {
    if (!el) return [];
    const spans = [];

    const walk = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent;
        const frag = document.createDocumentFragment();
        const isEm = node.parentElement && node.parentElement.tagName === 'EM';

        if (isEm && byCharInEm) {
          for (const ch of text) {
            if (ch === ' ') {
              frag.appendChild(document.createTextNode(' '));
            } else {
              const w = document.createElement('span');
              w.className = 'w';
              const inner = document.createElement('span');
              inner.textContent = ch;
              w.appendChild(inner);
              frag.appendChild(w);
              spans.push(inner);
            }
          }
        } else {
          const tokens = text.split(/(\s+)/);
          for (const tok of tokens) {
            if (!tok) continue;
            if (/^\s+$/.test(tok)) {
              frag.appendChild(document.createTextNode(tok));
            } else {
              const w = document.createElement('span');
              w.className = 'w';
              const inner = document.createElement('span');
              inner.textContent = tok;
              w.appendChild(inner);
              frag.appendChild(w);
              spans.push(inner);
            }
          }
        }
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
        [...node.childNodes].forEach(walk);
      }
    };

    [...el.childNodes].forEach(walk);
    return spans;
  }

  const heroTitle = document.querySelector('.intro h1[data-split]');
  const titleSpans = splitText(heroTitle, true);

  // ---------- 2. HERO ENTRANCE TIMELINE ----------
  const pre = document.getElementById('preloader');
  const waitPre = pre && !pre.classList.contains('done');
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: waitPre });

  if (waitPre) {
    window.addEventListener('preloaderDone', () => tl.play(), { once: true });
  }

  if (titleSpans.length) {
    tl.from(titleSpans, {
      yPercent: 115,
      opacity: 0,
      stagger: 0.045,
      duration: 0.85,
      clearProps: 'transform,opacity'
    });
  }

  tl.from(
    '.intro > *:not(h1)',
    {
      y: 22,
      opacity: 0,
      stagger: 0.09,
      duration: 0.75,
      ease: 'power3.out',
      clearProps: 'transform,opacity'
    },
    titleSpans.length ? '-=.55' : 0
  )
    .from('.photo-ring', { scale: 0.86, opacity: 0, duration: 0.95, ease: 'expo.out' }, '<')
    .from('.photo-clip img', { yPercent: 22, opacity: 0, duration: 1.05, ease: 'expo.out', clearProps: 'transform,opacity' }, '<+.08')
    .from('.infocard', { y: 24, opacity: 0, scale: 0.94, duration: 0.75, ease: 'power3.out' }, '-=.6');

  // ---------- 3. 3D STAGE TILT & CURSOR GLOW (Desktop / Pointer fine) ----------
  const st = document.querySelector('.hero .stage');
  if (st && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    gsap.set(st, { transformPerspective: 900 });
    const rx = gsap.quickTo(st, 'rotationX', { duration: 0.85, ease: 'power3' });
    const ry = gsap.quickTo(st, 'rotationY', { duration: 0.85, ease: 'power3' });

    const g = document.createElement('div');
    g.className = 'glow';
    document.body.append(g);
    gsap.set(g, { xPercent: -50, yPercent: -50 });

    const gx = gsap.quickTo(g, 'x', { duration: 0.55 });
    const gy = gsap.quickTo(g, 'y', { duration: 0.55 });

    addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      ry(nx * 12);
      rx(-ny * 9);
      g.style.opacity = 1;
      gx(e.clientX);
      gy(e.clientY);
    });
  }

  // ---------- 4. SCROLL TRIGGERS ----------
  gsap.to(st, {
    yPercent: -6,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  document.querySelectorAll('.sh h2').forEach((h2) => {
    const words = splitText(h2, false);
    if (!words.length) return;
    gsap.from(words, {
      yPercent: 105,
      opacity: 0,
      stagger: 0.06,
      duration: 0.75,
      ease: 'expo.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: h2, start: 'top 88%', once: true }
    });
  });

  gsap.from('.nc', {
    x: 100,
    opacity: 0,
    rotateY: -20,
    transformOrigin: 'left center',
    stagger: 0.08,
    duration: 0.9,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '#nf', start: 'top 85%', once: true }
  });

  gsap.from('.last .edu-card-stack', {
    y: 35,
    opacity: 0,
    duration: 0.85,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '.last', start: 'top 82%', once: true }
  });

  gsap.from('.last .txt > *', {
    y: 24,
    opacity: 0,
    stagger: 0.08,
    duration: 0.7,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '.last', start: 'top 78%', once: true }
  });

  gsap.from('.thesis-card', {
    y: 28,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: { trigger: '.thesis-wrap', start: 'top 86%', once: true }
  });
})();
