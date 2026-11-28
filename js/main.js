/* ==========================================================================
   MAIN.JS — Logika UI, render komponen dari data.js, dan interaksi user
   ========================================================================== */

(() => {
  const $ = (s) => document.querySelector(s);
  const D = window.PORTFOLIO_DATA;
  const pal = D.palette;

  // ---------- 0. PRELOADER 4 DETIK (assets/loading.json) ----------
  (() => {
    const pre = $('#preloader');
    if (!pre) return;

    const finish = () => {
      if (pre.classList.contains('done')) return;
      pre.classList.add('done');
      window.dispatchEvent(new Event('preloaderDone'));
      setTimeout(() => pre.remove(), 650);
    };

    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      finish();
      return;
    }

    const box = $('#lottie-box');
    if (window.lottie && box) {
      try {
        lottie.loadAnimation({
          container: box,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          path: 'assets/loading.json'
        });
      } catch (e) {
        // Abaikan jika dibuka lewat file:// dengan pembatasan CORS
      }
    }

    setTimeout(finish, 4000);
  })();

  // ---------- 1. TIMELINE PENGALAMAN & FILTER ----------
  const exp = [
    ...D.kerja.map((e) => ({ ...e, k: 'Kerja' })),
    ...D.org.map((e) => ({ ...e, k: 'Organisasi' }))
  ].sort((a, b) => b.y[1] - a.y[1] || b.y[0] - a.y[0]);

  (() => {
    let yr = D.years[D.years.length - 1] || 2026;
    let kind = 'Semua';

    const rail = $('#rail');
    const el = $('#exp-list');
    const fl = $('#flt');

    el.innerHTML = exp
      .map(
        (e) =>
          `<div class='ev ${e.k}'>` +
          `<span class='tg ${e.k}'>${e.k}</span>` +
          `<time>${e.y[0] === e.y[1] ? e.y[0] : e.y[0] + ' – ' + e.y[1]}</time>` +
          `<h3>${e.t}</h3><p>${e.o}</p><p>${e.d}</p></div>`
      )
      .join('');

    rail.innerHTML = D.years.map((y) => `<button type="button">${y}</button>`).join('');
    fl.innerHTML = ['Semua', 'Kerja', 'Organisasi'].map((k) => `<button type="button">${k}</button>`).join('');

    const bs = [...rail.children];
    const fs = [...fl.children];
    const evs = [...el.children];

    const set = () => {
      bs.forEach((b, i) => b.classList.toggle('on', D.years[i] === yr));
      fs.forEach((b) => b.classList.toggle('on', b.textContent === kind));
      evs.forEach((n, i) => {
        const e = exp[i];
        n.hidden = kind !== 'Semua' && e.k !== kind;
        n.classList.toggle('off', !(yr >= e.y[0] && yr <= e.y[1]));
      });
    };

    const bigEl = $('#big');
    const yp = $('#yp');
    const tlEl = $('.tl');
    const o = { v: yr };
    let lk = 0;
    let tk = 0;

    const upd = () => {
      set();
      if (window.gsap) {
        gsap.to(o, {
          v: yr,
          duration: 0.7,
          ease: 'power2.out',
          snap: { v: 1 },
          overwrite: true,
          onUpdate: () => {
            bigEl.textContent = o.v;
          }
        });
      } else {
        bigEl.textContent = yr;
      }
    };

    bs.forEach((b, i) => {
      b.onclick = () => {
        yr = D.years[i];
        lk = Date.now() + 1000;
        upd();
        const j = exp.findIndex((e, k) => !evs[k].hidden && yr >= e.y[0] && yr <= e.y[1]);
        if (j > -1) evs[j].scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
    });

    fs.forEach((b) => {
      b.onclick = () => {
        kind = b.textContent;
        upd();
      };
    });

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((x) => {
          if (!x.isIntersecting || Date.now() < lk) return;
          const e = exp[evs.indexOf(x.target)];
          if (!(yr >= e.y[0] && yr <= e.y[1])) {
            yr = e.y[1];
            upd();
          }
        }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    evs.forEach((n) => io.observe(n));

    const sc = () => {
      tk = 0;
      const r = tlEl.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.5 - r.top) / r.height));
      const out = Math.min(1, Math.max(0, (r.bottom - innerHeight * 0.3) / 260));
      rail.style.setProperty('--p', p);
      yp.style.opacity = out;
      yp.style.transform = `translateY(${(1 - out) * -36}px)`;
    };

    addEventListener(
      'scroll',
      () => {
        tk || (tk = requestAnimationFrame(sc));
      },
      { passive: true }
    );
    sc();
    set();
  })();

  // ---------- 2. KEAHLIAN ----------
  $('#skills').innerHTML = D.skills
    .map((s) => `<div class="skill"><i style="background:${s[1]}">${s[0].slice(0, 2)}</i>${s[0]}</div>`)
    .join('');

  // ---------- 3. PROYEK (COVERFLOW & MODAL) ----------
  let savedScrollY = 0;
  let lastTrigger = null;

  function lockScrollAfterDialog(dlg) {
    if (window.scrollY !== savedScrollY) {
      window.scrollTo({ top: savedScrollY, behavior: 'instant' });
    }
    dlg.onclose = () => {
      dlg.classList.remove('closing');
      dlg.querySelectorAll('video').forEach((v) => v.pause());
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus({ preventScroll: true });
      }
      if (window.scrollY !== savedScrollY) {
        window.scrollTo({ top: savedScrollY, behavior: 'instant' });
      }
    };
  }

  function closeDialogSmooth(dlg) {
    if (!dlg || !dlg.open) return;
    dlg.querySelectorAll('video').forEach((v) => {
      try { v.pause(); } catch (_) {}
    });
    dlg.classList.remove('closing');
    try { dlg.close(); } catch (_) {}
  }

  function animateDialogOpen(dlg, triggerEl, mediaSelector, textSelector) {
    const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (!window.gsap || reduced) return;

    let dx = 0;
    let dy = 18;
    if (triggerEl) {
      const a = triggerEl.getBoundingClientRect();
      const b = dlg.getBoundingClientRect();
      dx = Math.max(-120, Math.min(120, (a.left + a.width / 2 - (b.left + b.width / 2)) * 0.28));
      dy = Math.max(-80, Math.min(80, (a.top + a.height / 2 - (b.top + b.height / 2)) * 0.28));
    }

    gsap.fromTo(
      dlg,
      { opacity: 0, x: dx, y: dy, scale: 0.91 },
      { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.48, ease: 'expo.out', clearProps: 'transform,opacity' }
    );

    if (mediaSelector) {
      gsap.from(mediaSelector, {
        clipPath: 'inset(10% 0% 10% 0% round 14px)',
        opacity: 0,
        stagger: 0.07,
        duration: 0.55,
        delay: 0.08,
        ease: 'expo.out',
        clearProps: 'clipPath,opacity'
      });
    }

    if (textSelector) {
      gsap.from(textSelector, {
        y: 12,
        opacity: 0,
        stagger: 0.055,
        duration: 0.45,
        delay: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }
  }

  function ripple(e, c) {
    const r = c.getBoundingClientRect();
    const d = document.createElement('i');
    d.className = 'rp';
    d.style.left = (e.clientX ? e.clientX - r.left : r.width / 2) + 'px';
    d.style.top = (e.clientX ? e.clientY - r.top : r.height / 2) + 'px';
    c.append(d);

    if (window.gsap) {
      gsap.fromTo(
        d,
        { scale: 0, opacity: 0.85 },
        { scale: 28, opacity: 0, duration: 0.7, ease: 'power2.out', onComplete: () => d.remove() }
      );
    } else {
      d.remove();
    }
  }

  function openProject(p, i, el, opts = {}) {
    savedScrollY = window.scrollY;
    lastTrigger = el;

    const dlg = $('#dlg');
    const pm = dlg.querySelector('.pm');
    if (pm) pm.classList.toggle('pm-horiz', Boolean(opts.horizontal));

    $('#dt').textContent = p.t;
    $('#dm').textContent = p.m;
    $('#dd').textContent = p.d;
    $('#dtags').innerHTML = (p.tags || []).map((tag) => `<span>${tag}</span>`).join('');

    const isVideoSrc = (src) => /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src || '');
    const rawList = Array.isArray(p.imgs) && p.imgs.length ? [...p.imgs] : p.img ? [p.img] : [];
    if (p.video && !rawList.includes(p.video)) rawList.unshift(p.video);

    const galEl = $('#gal');
    const pPal = pal[i % pal.length];

    if (rawList.length >= 1) {
      let imgCounter = 0;
      const onlyImgs = rawList.filter((src) => !isVideoSrc(src));
      galEl.innerHTML = rawList
        .map((src, idx) => {
          if (isVideoSrc(src)) {
            return `<div class="gal-item gal-video"><video src="${src}" controls playsinline preload="metadata"></video></div>`;
          }
          const imgIdx = imgCounter++;
          return `<button type="button" class="gal-item gal-zoom" data-img-idx="${imgIdx}" aria-label="Perbesar gambar ${imgIdx + 1}"><img src="${src}" alt="${p.t} - gambar ${idx + 1}"></button>`;
        })
        .join('');

      galEl.querySelectorAll('.gal-zoom').forEach((btn) => {
        btn.onclick = () => openImageLightbox(onlyImgs, Number(btn.dataset.imgIdx), p.t);
      });
    } else {
      galEl.innerHTML = [0, 1]
        .map((k) => {
          const c1 = pPal[k % pPal.length];
          const c2 = pPal[(k + 1) % pPal.length];
          return (
            `<div class="gal-item" style="background:linear-gradient(135deg,${c1},${c2})">` +
            `<div class="gal-dummy">Preview 0${k + 1}<small>Ganti di js/data.js (imgs / video)</small></div>` +
            `</div>`
          );
        })
        .join('');
    }
    galEl.scrollTop = 0;
    galEl.scrollLeft = 0;

    dlg.showModal();
    lockScrollAfterDialog(dlg);
    animateDialogOpen(dlg, el, '.pm-gal .gal-item', '.dc > *');
  }

  function flow(id, data) {
    const el = $('#' + id);
    let a = 0;
    const isVideoSrc = (src) => /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src || '');
    el.innerHTML = data
      .map((p, i) => {
        const list = Array.isArray(p.imgs) ? p.imgs : p.img ? [p.img] : [];
        const thumb = list.find((src) => !isVideoSrc(src));
        return (
          `<button type="button" class="card" data-i="${i}">` +
          `<div class="im" style="background:linear-gradient(135deg,${pal[i % pal.length][0]},${pal[i % pal.length][1]})">` +
          `${thumb ? `<img src="${thumb}" alt="${p.t}">` : ''}</div>` +
          `<div class="tx"><div><h3>${p.t}</h3><p>${p.m}</p></div><span class="hint">Detail →</span></div></button>`
        );
      })
      .join('');

    const cs = [...el.children];
    const bar = $('#' + id + '-bar');
    const segs = bar
      ? (() => {
        bar.innerHTML = data
          .map(
            (p, i) =>
              `<button type="button" class="flow-seg" role="tab" data-i="${i}" data-title="${p.t}" aria-label="${p.t}"><i></i></button>`
          )
          .join('');
        return [...bar.children];
      })()
      : [];

    function r() {
      cs.forEach((c, i) => {
        const o = i - a;
        const ab = Math.abs(o);
        c.classList.toggle('c', !o);
        c.style.transform = `translateX(${o * 64}%) translateZ(${-ab * 140}px) rotateY(${-o * 16}deg) scale(${1 - ab * 0.06})`;
        c.style.opacity = ab > 2 ? 0 : 1 - ab * 0.32;
        c.style.filter = `blur(${ab * 1.5}px) brightness(${1 - ab * 0.04})`;
        c.style.zIndex = 9 - ab;
        c.style.pointerEvents = ab > 2 ? 'none' : 'auto';
      });
      segs.forEach((s, i) => {
        s.classList.toggle('on', i === a);
        s.setAttribute('aria-selected', i === a ? 'true' : 'false');
      });
    }

    const go = (d) => {
      a = Math.max(0, Math.min(data.length - 1, a + d));
      r();
    };
    el.go = go;

    if (bar && segs.length) {
      segs.forEach((s, i) => {
        s.onclick = () => {
          a = i;
          r();
        };
      });

      let scrubbing = false;
      const scrubTo = (clientX) => {
        const rect = bar.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
        const idx = Math.floor(ratio * data.length);
        if (idx !== a) {
          a = idx;
          r();
        }
      };
      bar.onpointerdown = (e) => {
        scrubbing = true;
        bar.setPointerCapture(e.pointerId);
        scrubTo(e.clientX);
      };
      bar.onpointermove = (e) => {
        if (scrubbing) scrubTo(e.clientX);
      };
      bar.onpointerup = bar.onpointercancel = () => {
        scrubbing = false;
      };
    }

    cs.forEach((c, i) => {
      c.onclick = (e) => {
        if (i === a) {
          ripple(e, c);
          setTimeout(() => openProject(data[i], i, c), 180);
        } else {
          a = i;
          r();
        }
      };
    });

    let x0 = null;
    el.onpointerdown = (e) => (x0 = e.clientX);
    el.onpointerup = (e) => {
      if (x0 !== null && Math.abs(e.clientX - x0) > 45) go(e.clientX < x0 ? 1 : -1);
      x0 = null;
    };
    el.tabIndex = 0;
    el.onkeydown = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    r();
  }

  $('#x').onclick = $('#x-top').onclick = () => closeDialogSmooth($('#dlg'));
  $('#dlg').onclick = (e) => {
    if (e.target.id === 'dlg') closeDialogSmooth(e.target);
  };
  $('#dlg').oncancel = (e) => {
    e.preventDefault();
    closeDialogSmooth(e.target);
  };

  // ---------- 3B. LIGHTBOX PRATINJAU GAMBAR ----------
  let lbImgs = [];
  let lbIdx = 0;
  let lbTitle = '';

  function updateLightboxView() {
    const view = $('#imgview');
    const cap = $('#imgcap');
    const prev = $('#imgprev');
    const next = $('#imgnext');
    if (!lbImgs.length) return;
    view.src = lbImgs[lbIdx];
    view.alt = `${lbTitle} — Gambar ${lbIdx + 1}`;
    cap.textContent = lbImgs.length > 1 ? `${lbTitle} · ${lbIdx + 1} / ${lbImgs.length}` : lbTitle;
    prev.hidden = lbImgs.length <= 1;
    next.hidden = lbImgs.length <= 1;
  }

  function openImageLightbox(imgs, idx, title) {
    if (!imgs.length) return;
    lbImgs = imgs;
    lbIdx = Math.max(0, Math.min(imgs.length - 1, idx));
    lbTitle = title || '';
    updateLightboxView();

    const idlg = $('#imgdlg');
    idlg.showModal();
    if (!reducedMotion && window.gsap) {
      gsap.fromTo(
        idlg,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.34, ease: 'expo.out', clearProps: 'transform,opacity' }
      );
    }
  }

  function closeImageLightbox() {
    const idlg = $('#imgdlg');
    if (!idlg || !idlg.open) return;
    idlg.classList.remove('closing');
    try { idlg.close(); } catch (_) {}
  }

  const imgprev = $('#imgprev');
  const imgnext = $('#imgnext');
  const imgx = $('#imgx');
  const imgdlg = $('#imgdlg');

  if (imgprev) {
    imgprev.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (lbImgs.length <= 1) return;
      lbIdx = (lbIdx - 1 + lbImgs.length) % lbImgs.length;
      updateLightboxView();
    });
  }

  if (imgnext) {
    imgnext.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (lbImgs.length <= 1) return;
      lbIdx = (lbIdx + 1) % lbImgs.length;
      updateLightboxView();
    });
  }

  if (imgx) {
    imgx.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeImageLightbox();
    });
    imgx.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
    });
  }

  if (imgdlg) {
    imgdlg.addEventListener('click', (e) => {
      const rect = imgdlg.getBoundingClientRect();
      const isBackdropClick =
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom;

      if (isBackdropClick || e.target === imgdlg) {
        closeImageLightbox();
      }
    });

    imgdlg.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeImageLightbox();
    });
  }

  window.addEventListener('keydown', (e) => {
    const idlg = $('#imgdlg');
    if (!idlg || !idlg.open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeImageLightbox();
    } else if (e.key === 'ArrowLeft') {
      $('#imgprev')?.click();
    } else if (e.key === 'ArrowRight') {
      $('#imgnext')?.click();
    }
  });

  // ---------- 4. SERTIFIKAT (SLIDER, PDF RENDERER & MODAL) ----------
  const isPdf = (src) => /\.pdf($|\?)/i.test(src || '');
  const pdfCache = new Map();
  let certRenderToken = 0;

  function getPdfDoc(url) {
    if (!window.pdfjsLib) return Promise.reject(new Error('PDF.js belum siap'));
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    }
    if (!pdfCache.has(url)) {
      pdfCache.set(url, pdfjsLib.getDocument(url).promise);
    }
    return pdfCache.get(url);
  }

  async function renderPdfPageToCanvas(page, canvas, targetWidth) {
    const baseViewport = page.getViewport({ scale: 1 });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const scale = (targetWidth / baseViewport.width) * dpr;
    const viewport = page.getViewport({ scale });
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d', { alpha: false });
    await page.render({ canvasContext: ctx, viewport }).promise;
  }

  async function renderCertPdfInModal(url, container, token) {
    container.className = 'ni has-media is-pdf';
    container.innerHTML = `<div class="cert-loading">Memuat dokumen PDF...</div>`;

    try {
      const pdf = await getPdfDoc(url);
      if (token !== certRenderToken) return;

      const total = pdf.numPages;
      container.innerHTML = '';

      if (total === 1) {
        container.classList.add('is-single');
        const page = await pdf.getPage(1);
        if (token !== certRenderToken) return;
        const canvas = document.createElement('canvas');
        canvas.className = 'cert-canvas';
        await renderPdfPageToCanvas(page, canvas, 780);
        if (token !== certRenderToken) return;
        container.appendChild(canvas);
      } else {
        container.classList.add('is-multi');
        for (let p = 1; p <= total; p++) {
          const page = await pdf.getPage(p);
          if (token !== certRenderToken) return;
          const wrap = document.createElement('div');
          wrap.className = 'cert-page';
          const canvas = document.createElement('canvas');
          canvas.className = 'cert-canvas';
          const badge = document.createElement('span');
          badge.className = 'cert-page-num';
          badge.textContent = `${p} / ${total}`;
          await renderPdfPageToCanvas(page, canvas, 740);
          if (token !== certRenderToken) return;
          wrap.append(canvas, badge);
          container.appendChild(wrap);
        }
      }
    } catch {
      if (token !== certRenderToken) return;
      container.className = 'ni';
      container.innerHTML =
        `<i class="seal"></i><b>Dokumen PDF</b>` +
        `<a class="cert-fallback-btn" href="${url}" target="_blank" rel="noopener">Buka PDF ↗</a>`;
    }
  }

  function openCert(i, el, btnEl) {
    savedScrollY = window.scrollY;
    lastTrigger = btnEl || el;
    const token = ++certRenderToken;

    const d = $('#cdlg');
    const c = D.certificates[i];
    const im = $('#cmi');
    $('#cm').textContent = c.m;
    $('#cn').textContent = c.t;
    $('#cdsc').textContent = c.d;

    const clink = $('#clink');
    if (clink) clink.remove();

    im.style.cssText = `--a:${pal[i % pal.length][0]};--b:${pal[i % pal.length][1]}`;

    if (!c.img) {
      im.className = 'ni';
      im.innerHTML = `<i class="seal"></i><b>Sertifikat</b><u></u><u></u>`;
    } else if (isPdf(c.img)) {
      renderCertPdfInModal(c.img, im, token);
    } else {
      im.className = 'ni has-media is-single';
      im.innerHTML = `<img src="${c.img}" alt="${c.t}">`;
    }

    d.showModal();
    lockScrollAfterDialog(d);
    animateDialogOpen(d, el, '#cmi', '.cmt > *');
  }

  function netflix() {
    const tr = $('#nf .nft');
    tr.innerHTML = D.certificates
      .map(
        (c, i) =>
          `<button type="button" class="nc" data-i="${i}" aria-label="Lihat sertifikat ${c.t}">` +
          `<span class="ni" style="--a:${pal[i % pal.length][0]};--b:${pal[i % pal.length][1]}">` +
          `${
            !c.img
              ? `<i class="seal"></i><b>Sertifikat</b><u></u><u></u>`
              : isPdf(c.img)
                ? `<i class="seal"></i><b>Sertifikat PDF</b><u></u><u></u><canvas class="cert-thumb" hidden></canvas>`
                : `<img src="${c.img}" alt="${c.t}">`
          }` +
          `<em class="gl"></em></span>` +
          `<div class="nc-meta">` +
          `<span class="nc-issuer">${c.m}</span>` +
          `<span class="nt">${c.t}</span>` +
          `<div class="nc-foot"><span class="nc-arrow" aria-hidden="true">→</span></div>` +
          `</div></button>`
      )
      .join('');

    D.certificates.forEach((c, i) => {
      if (!isPdf(c.img)) return;
      const ni = tr.children[i]?.querySelector('.ni');
      const canvas = ni?.querySelector('.cert-thumb');
      if (!ni || !canvas) return;
      getPdfDoc(c.img)
        .then((pdf) => pdf.getPage(1))
        .then((page) => renderPdfPageToCanvas(page, canvas, 420))
        .then(() => {
          canvas.hidden = false;
          ni.classList.add('has-thumb');
        })
        .catch(() => {});
    });

    let dx = 0;
    let sx = 0;
    let sl = 0;
    let drag = false;

    tr.onpointerdown = (e) => {
      if (e.pointerType !== 'mouse') return;
      drag = true;
      sx = e.clientX;
      sl = tr.scrollLeft;
      dx = 0;
    };
    addEventListener('pointermove', (e) => {
      if (!drag) return;
      dx = e.clientX - sx;
      tr.scrollLeft = sl - dx;
    });
    addEventListener('pointerup', () => {
      drag = false;
    });

    $('#nf .nfa.l').onclick = () => tr.scrollBy({ left: -tr.clientWidth * 0.8, behavior: 'smooth' });
    $('#nf .nfa.r').onclick = () => tr.scrollBy({ left: tr.clientWidth * 0.8, behavior: 'smooth' });

    [...tr.children].forEach((c, i) => {
      const im = c.querySelector('.ni');
      c.onpointermove = (e) => {
        const r = im.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        im.style.setProperty('--ry', (x - 0.5) * 16 + 'deg');
        im.style.setProperty('--rx', (0.5 - y) * 16 + 'deg');
        im.style.setProperty('--gx', x * 100 + '%');
        im.style.setProperty('--gy', y * 100 + '%');
      };
      c.onpointerleave = () => {
        im.style.setProperty('--rx', '0deg');
        im.style.setProperty('--ry', '0deg');
      };
      c.onclick = () => {
        if (Math.abs(dx) > 6) return;
        openCert(i, im, c);
      };
    });
  }

  $('#cx').onclick = $('#cx-top').onclick = () => closeDialogSmooth($('#cdlg'));
  $('#cdlg').onclick = (e) => {
    if (e.target.id === 'cdlg') closeDialogSmooth(e.target);
  };
  $('#cdlg').oncancel = (e) => {
    e.preventDefault();
    closeDialogSmooth(e.target);
  };

  flow('pf', D.projects);
  netflix();

  // ---------- 4B. PROJECT TUGAS AKHIR (SINGLE CARD DI BAWAH PENDIDIKAN) ----------
  (() => {
    const wrap = $('#thesis-wrap');
    const th = D.thesis;
    if (!wrap || !th) return;

    const isVideoSrc = (src) => /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(src || '');
    const list = Array.isArray(th.imgs) ? th.imgs : th.img ? [th.img] : [];
    const thumb = list.find((src) => !isVideoSrc(src));
    const tags = (th.tags || []).slice(0, 3).map((tag) => `<span>${tag}</span>`).join('');

    wrap.innerHTML =
      `<button type="button" class="thesis-card" id="thesis-card">` +
      `<div class="thesis-thumb" style="background:linear-gradient(135deg,${pal[0][0]},${pal[0][1]})">` +
      `${
        thumb
          ? `<img src="${thumb}" alt="${th.t}">`
          : `<div class="thesis-placeholder">Tugas Akhir<small>Isi imgs di js/data.js (thesis)</small></div>`
      }` +
      `<span class="thesis-hover-badge">Project Tugas Akhir →</span>` +
      `</div>` +
      `<div class="thesis-body">` +
      `<div><span class="thesis-meta">${th.m}</span><h3>${th.t}</h3><p>${th.d}</p></div>` +
      `<div class="thesis-foot"><div class="thesis-tags">${tags}</div><span class="thesis-cta">Project Tugas Akhir →</span></div>` +
      `</div></button>`;

    const card = $('#thesis-card');
    if (card) {
      card.onclick = (e) => {
        ripple(e, card);
        setTimeout(() => openProject(th, 0, card, { horizontal: true }), 180);
      };
    }
  })();

  // ---------- 4C. PENDIDIKAN (INTERACTIVE CARD STACK SHUFFLE) ----------
  (() => {
    const stackWrap = $('#edu-card-stack');
    if (!stackWrap) return;

    const cards = [...stackWrap.querySelectorAll('.edu-card')];
    const counter = $('#edu-stack-counter');
    if (cards.length < 2) return;

    let order = cards.map((_, i) => i);
    let isAnimating = false;

    function applyStackPositions() {
      cards.forEach((card, originalIdx) => {
        const stackPos = order.indexOf(originalIdx);
        card.className = `edu-card pos-${Math.min(stackPos, 3)}`;
        card.setAttribute('aria-hidden', stackPos === 0 ? 'false' : 'true');
        card.tabIndex = stackPos === 0 ? 0 : -1;
      });

      if (counter) {
        counter.textContent = `${order[0] + 1} / ${cards.length}`;
      }
    }

    function shuffleNext() {
      if (isAnimating) return;
      isAnimating = true;

      const topCardIdx = order[0];
      const topCard = cards[topCardIdx];

      topCard.classList.add('is-shuffling');

      setTimeout(() => {
        const shifted = order.shift();
        order.push(shifted);
        topCard.classList.remove('is-shuffling');
        applyStackPositions();
        isAnimating = false;
      }, 520);
    }

    cards.forEach((card, idx) => {
      card.onclick = (e) => {
        if (order[0] === idx) {
          ripple(e, card);
          shuffleNext();
        }
      };
      card.onkeydown = (e) => {
        if (order[0] === idx && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          shuffleNext();
        }
      };
    });

    applyStackPositions();
  })();

  // ---------- 5. SALIN EMAIL ----------
  const cp = $('#cp');
  cp.onclick = async () => {
    try {
      await navigator.clipboard.writeText(D.email);
      cp.textContent = 'Tersalin ✓';
    } catch (e) {
      cp.textContent = D.email;
    }
    setTimeout(() => (cp.textContent = 'Salin email'), 2000);
  };

  // ---------- 6. NAVIGASI DOCK PILL ----------
  const dock = $('.dock');
  const pill = $('.dock .pill');
  const links = [...dock.querySelectorAll('a')];
  let cur = links[0];
  let lock = 0;

  function place(l, glass) {
    pill.style.width = l.offsetWidth + 'px';
    pill.style.height = l.offsetHeight + 'px';
    pill.style.transform = `translate(${l.offsetLeft}px,${l.offsetTop}px)`;
    pill.style.background = glass ? '' : l.dataset.c;
    pill.style.boxShadow = glass ? '' : `0 6px 18px -4px ${l.dataset.c}`;
    links.forEach((a) => a.classList.toggle('w', !glass && a === l));
  }

  links.forEach((a) => {
    a.onmouseenter = a.onfocus = () => place(a, a !== cur);
    a.onclick = () => {
      cur = a;
      lock = Date.now() + 900;
      place(a, false);
    };
  });

  dock.onmouseleave = () => place(cur, false);
  addEventListener('resize', () => place(cur, false));
  addEventListener('load', () => place(cur, false));
  place(cur, false);

  ['beranda', 'pendidikan', 'pengalaman', 'proyek', 'sertifikat'].forEach((id) =>
    new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting && Date.now() > lock) {
            cur = links.find((l) => l.hash === '#' + id);
            if (cur) place(cur, false);
          }
        }),
      { rootMargin: '-45% 0px -50% 0px' }
    ).observe(document.getElementById(id))
  );
})();
