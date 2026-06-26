/* ═══════════════════════════════════════════════════════
   SAIMAG SYSTEMS — Main JavaScript
   Premium scrollytelling engine — real canvas image sequence
   Frames: frames/Sequence 01_2000.jpg → Sequence 01_2190.jpg
═══════════════════════════════════════════════════════ */

'use strict';

/* ── Frame Config ── */
const FRAME_START  = 2000;
const FRAME_END    = 2190;
const TOTAL_FRAMES = FRAME_END - FRAME_START + 1; // 191
const FRAME_PATH   = (n) => `frames/Sequence 01_${n}.jpg`;

/* ── Testimonials Data ── */
const TESTIMONIALS = [
  {
    quote: '"While searching for a computer rental service in Mumbai, I contacted many companies, but none matched the experience I had with Saimag Systems. From the first call to devices on my team\'s desks — effortless."',
    name: 'Editor Ganesh', role: 'IT Manager, Mumbai', initials: 'EG'
  },
  {
    quote: '"Needed a laptop on urgent basis as a professional wedding photographer. Service was beyond all expectations — received a pristine device within hours. Will always trust Saimag."',
    name: 'Nilesh Gupta', role: 'IT Manager · Events Division', initials: 'NG'
  },
  {
    quote: '"Saimag has been our go-to for all IT rentals. Their response time is incredible and the equipment is always top-notch. A partner you can rely on, not just a vendor."',
    name: 'Anita Desai', role: 'Operations Head', initials: 'AD'
  },
  {
    quote: '"We rented 30 laptops for our hackathon. Everything went flawlessly — setup, delivery, collection. The team was professional and the hardware was spotless."',
    name: 'Ravi Kumar', role: 'Startup Founder, Pune', initials: 'RK'
  }
];

/* ── Scroll Beat Ranges ── */
const BEAT_RANGES = [
  { id: 'beat1', start: 0,    end: 0.18 },
  { id: 'beat2', start: 0.13, end: 0.42 },
  { id: 'beat3', start: 0.38, end: 0.67 },
  { id: 'beat4', start: 0.63, end: 0.87 },
  { id: 'beat5', start: 0.83, end: 1.00 },
];

/* ── DOM References ── */
const els = {
  loadingScreen:   document.getElementById('loadingScreen'),
  loadingFill:     document.getElementById('loadingBarFill'),
  loadingLabel:    document.getElementById('loadingLabel'),
  preloadBar:      document.getElementById('preloadBar'),
  preloadFill:     document.getElementById('preloadFill'),
  scrollProgress:  document.getElementById('scrollProgress'),
  nav:             document.getElementById('siteNav'),
  hamburger:       document.getElementById('hamburger'),
  mobileMenu:      document.getElementById('mobileMenu'),
  mobileClose:     document.getElementById('mobileClose'),
  canvas:          document.getElementById('sequenceCanvas'),
  canvasGlow:      document.getElementById('canvasGlow'),
  sequenceWrapper: document.getElementById('sequenceWrapper'),
  beats:           document.querySelectorAll('.story-beat'),
};

let canvasCtx = null;
if (els.canvas) {
  canvasCtx = els.canvas.getContext('2d', { alpha: false });
}

/* ── State ── */
const frames       = new Array(TOTAL_FRAMES).fill(null);
let totalLoaded    = 0;
let lastFrameIndex = -1;
let isTicking      = false;
let testimonialTimer = null;
let currentTestimonial = 0;

/* ════════════════════════════════════════════
   1 — LOADING SCREEN & IMAGE PRELOAD
═══════════════════════════════════════════════ */
function preloadAllFrames() {
  return new Promise((resolve) => {
    let completed = 0;
    const checkDone = () => {
      completed++;
      const pct = Math.round((completed / TOTAL_FRAMES) * 100);
      updateProgress(pct);
      if (completed >= TOTAL_FRAMES) resolve();
    };

    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const frameNum = FRAME_START + i;
      const img = new Image();
      img.src = FRAME_PATH(frameNum);
      img.onload  = () => { frames[i] = img; checkDone(); };
      img.onerror = () => { frames[i] = null;  checkDone(); };
    }
  });
}

function updateProgress(pct) {
  if (els.loadingFill)  els.loadingFill.style.width  = pct + '%';
  if (els.preloadFill)  els.preloadFill.style.width   = pct + '%';
  if (els.loadingLabel) els.loadingLabel.textContent  = `Preparing experience… ${pct}%`;
}

function hideLoadingScreen() {
  return new Promise(resolve => {
    setTimeout(() => {
      els.loadingScreen?.classList.add('hidden');
      setTimeout(() => {
        if (els.preloadBar) els.preloadBar.style.opacity = '0';
        resolve();
      }, 600);
    }, 500);
  });
}

/* ════════════════════════════════════════════
   2 — CANVAS SETUP & DRAWING
═══════════════════════════════════════════════ */
function resizeCanvas() {
  if (!els.canvas || !canvasCtx) return;
  const dpr = window.devicePixelRatio || 1;
  const w   = window.innerWidth;
  const h   = window.innerHeight;

  els.canvas.width  = w * dpr;
  els.canvas.height = h * dpr;
  els.canvas.style.width  = w + 'px';
  els.canvas.style.height = h + 'px';
  canvasCtx.scale(dpr, dpr);
  lastFrameIndex = -1; // Force redraw
}

function drawFrame(idx) {
  if (!canvasCtx) return;
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx));
  if (clamped === lastFrameIndex) return;
  lastFrameIndex = clamped;

  const img = frames[clamped];
  const w   = window.innerWidth;
  const h   = window.innerHeight;

  // Clear with bg color
  canvasCtx.fillStyle = '#050810';
  canvasCtx.fillRect(0, 0, w, h);

  if (!img) {
    drawFallback(w, h);
    return;
  }

  // Object-fit: contain logic
  const scale = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth  * scale;
  const dh = img.naturalHeight * scale;
  const dx = (w - dw) / 2;
  const dy = (h - dh) / 2;

  canvasCtx.drawImage(img, dx, dy, dw, dh);
}

function drawFallback(w, h) {
  if (!canvasCtx) return;
  const grd = canvasCtx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w * 0.6);
  grd.addColorStop(0, 'rgba(125,193,67,0.06)');
  grd.addColorStop(1, 'rgba(5,8,16,0)');
  canvasCtx.fillStyle = grd;
  canvasCtx.fillRect(0, 0, w, h);
}

/* ════════════════════════════════════════════
   3 — SCROLL PROGRESS → FRAME INDEX
═══════════════════════════════════════════════ */
function getSequenceProgress() {
  const wrapper = els.sequenceWrapper;
  if (!wrapper) return 0;

  const top       = wrapper.getBoundingClientRect().top;
  const totalH    = wrapper.offsetHeight - window.innerHeight;
  const scrolled  = Math.max(0, -top);
  return Math.min(1, Math.max(0, scrolled / totalH));
}

function progressToFrameIndex(progress) {
  return Math.round(progress * (TOTAL_FRAMES - 1));
}

/* ════════════════════════════════════════════
   4 — BEAT VISIBILITY
═══════════════════════════════════════════════ */
function updateBeats(progress) {
  BEAT_RANGES.forEach(range => {
    const beat = document.getElementById(range.id);
    if (!beat) return;
    const show = progress >= range.start && progress <= range.end;
    const was  = beat.classList.contains('visible');
    if (show !== was) beat.classList.toggle('visible', show);
  });
}

/* ════════════════════════════════════════════
   5 — MAIN SCROLL TICK
═══════════════════════════════════════════════ */
function tick() {
  isTicking = false;

  const scrollY     = window.scrollY;
  const docHeight   = document.documentElement.scrollHeight - window.innerHeight;
  const globalPct   = docHeight > 0 ? scrollY / docHeight : 0;

  // Scroll progress bar
  if (els.scrollProgress) {
    els.scrollProgress.style.width = (globalPct * 100) + '%';
  }

  // Nav state
  els.nav?.classList.toggle('scrolled', scrollY > 40);

  // Canvas sequence
  const seqProg = getSequenceProgress();
  const frameIdx = progressToFrameIndex(seqProg);
  drawFrame(frameIdx);

  // Story beats
  updateBeats(seqProg);

  // Canvas glow (fades out as sequence progresses)
  if (els.canvasGlow) {
    els.canvasGlow.style.opacity = String(Math.max(0, 1 - seqProg * 1.5));
  }

  // Reveal elements in viewport
  revealOnScroll();
}

function onScroll() {
  if (!isTicking) {
    isTicking = true;
    requestAnimationFrame(tick);
  }
}

/* ════════════════════════════════════════════
   6 — REVEAL-ON-SCROLL (sections below canvas)
═══════════════════════════════════════════════ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('revealed'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

function initReveal() {
  document.querySelectorAll('.reveal-up').forEach(el => revealObserver.observe(el));
}

function revealOnScroll() {
  // Also manually check in case observer fires late
  document.querySelectorAll('.reveal-up:not(.revealed)').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) {
      el.classList.add('revealed');
    }
  });
}

/* ════════════════════════════════════════════
   7 — BEAT ELEMENT ANIMATIONS
═══════════════════════════════════════════════ */
function initBeatAnimations() {
  // Pre-hide all [data-delay] children
  document.querySelectorAll('.story-beat [data-delay]').forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(22px)';
  });

  // Observe beat visibility
  const mo = new MutationObserver(mutations => {
    mutations.forEach(m => {
      if (m.attributeName !== 'class') return;
      const beat = m.target;
      if (beat.classList.contains('visible')) {
        beat.querySelectorAll('[data-delay]').forEach(child => {
          const delay = parseInt(child.dataset.delay || 0);
          setTimeout(() => {
            child.style.transition  = 'opacity 0.65s ease, transform 0.65s ease';
            child.style.opacity     = '1';
            child.style.transform   = 'translateY(0)';
          }, delay);
        });
      } else {
        beat.querySelectorAll('[data-delay]').forEach(child => {
          child.style.transition  = 'opacity 0.35s ease, transform 0.35s ease';
          child.style.opacity     = '0';
          child.style.transform   = 'translateY(22px)';
        });
      }
    });
  });

  document.querySelectorAll('.story-beat').forEach(beat => {
    mo.observe(beat, { attributes: true });
  });
}

/* ════════════════════════════════════════════
   8 — NAV & MOBILE MENU
═══════════════════════════════════════════════ */
function initNav() {
  els.hamburger?.addEventListener('click', () => {
    const isOpen = !els.mobileMenu?.hidden;
    if (els.mobileMenu) {
      els.mobileMenu.hidden = isOpen;
      if (!isOpen) els.mobileMenu.style.display = 'flex';
      else         els.mobileMenu.style.display = 'none';
    }
    els.hamburger.classList.toggle('open', !isOpen);
    els.hamburger.setAttribute('aria-expanded', String(!isOpen));
    document.body.style.overflow = isOpen ? '' : 'hidden';
  });

  els.mobileClose?.addEventListener('click', closeMobile);
  document.querySelectorAll('.mobile-link, .mobile-cta').forEach(l => {
    l.addEventListener('click', closeMobile);
  });

  // Smooth scroll for all internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        closeMobile();
      }
    });
  });
}

function closeMobile() {
  if (els.mobileMenu) els.mobileMenu.hidden = true;
  els.hamburger?.classList.remove('open');
  els.hamburger?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ════════════════════════════════════════════
   9 — TESTIMONIALS
═══════════════════════════════════════════════ */
function initTestimonials() {
  const miniCards    = document.querySelectorAll('.mini-card');
  const featuredText = document.getElementById('featuredText');
  const featuredName = document.getElementById('featuredName');
  const featuredRole = document.getElementById('featuredRole');
  if (!miniCards.length) return;

  function setTestimonial(idx) {
    currentTestimonial = idx;
    const t = TESTIMONIALS[idx];
    if (!t) return;

    miniCards.forEach((c, i) => c.classList.toggle('active', i === idx));

    const fadeEls = [featuredText, featuredName, featuredRole].filter(Boolean);
    fadeEls.forEach(el => { el.style.transition = 'opacity 0.3s ease'; el.style.opacity = '0'; });

    setTimeout(() => {
      if (featuredText) featuredText.textContent = t.quote;
      if (featuredName) featuredName.textContent = t.name;
      if (featuredRole) featuredRole.textContent = t.role;
      fadeEls.forEach(el => { el.style.opacity = '1'; });
    }, 300);
  }

  miniCards.forEach((card, i) => {
    card.addEventListener('click', () => {
      clearInterval(testimonialTimer);
      setTestimonial(i);
      testimonialTimer = setInterval(() => {
        setTestimonial((currentTestimonial + 1) % TESTIMONIALS.length);
      }, 6000);
    });
  });

  testimonialTimer = setInterval(() => {
    setTestimonial((currentTestimonial + 1) % TESTIMONIALS.length);
  }, 6000);
}

/* ════════════════════════════════════════════
   10 — PRODUCT FILTER
═══════════════════════════════════════════════ */
function initProductFilter() {
  const tabs  = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('.product-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      cards.forEach(card => {
        const cat  = card.dataset.category;
        const show = filter === 'all' || cat === filter;
        if (show) {
          card.style.display  = 'block';
          requestAnimationFrame(() => {
            card.style.opacity   = '1';
            card.style.transform = 'scale(1)';
          });
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.94)';
          setTimeout(() => { if (!show) card.style.display = 'none'; }, 300);
        }
      });
    });
  });
}

/* ════════════════════════════════════════════
   11 — CONTACT FORM
═══════════════════════════════════════════════ */
function initForm() {
  const form    = document.getElementById('contactForm');
  const btn     = form?.querySelector('.btn-submit');
  const textEl  = btn?.querySelector('.submit-text');
  const successEl = btn?.querySelector('.submit-success');

  // Toggle buttons
  document.querySelectorAll('.toggle-btn').forEach(tb => {
    tb.addEventListener('click', () => {
      document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
      tb.classList.add('active');
    });
  });

  form?.addEventListener('submit', async e => {
    e.preventDefault();
    if (!btn) return;
    btn.disabled   = true;
    if (textEl) textEl.textContent = 'Sending…';

    await new Promise(r => setTimeout(r, 1500));

    btn.style.background = 'var(--lime)';
    if (textEl)    textEl.hidden = true;
    if (successEl) successEl.hidden = false;
    form.reset();

    setTimeout(() => {
      btn.disabled   = false;
      btn.style.background = '';
      if (textEl)    { textEl.textContent = 'Send Message →'; textEl.hidden = false; }
      if (successEl) successEl.hidden = true;
    }, 4000);
  });
}

/* ════════════════════════════════════════════
   12 — RESIZE
═══════════════════════════════════════════════ */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    resizeCanvas();
    tick();
  }, 120);
}, { passive: true });

/* ════════════════════════════════════════════
   13 — KEYBOARD
═══════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobile();
});

/* ════════════════════════════════════════════
   14 — MAIN INIT
═══════════════════════════════════════════════ */
async function init() {
  // Canvas setup
  resizeCanvas();
  drawFrame(0);

  // Mobile menu: start hidden
  if (els.mobileMenu) {
    els.mobileMenu.removeAttribute('hidden');
    els.mobileMenu.style.display = 'none';
  }

  // Start preloading
  updateProgress(0);
  await preloadAllFrames();
  await hideLoadingScreen();

  // Draw first frame immediately
  drawFrame(0);
  updateBeats(0);

  // Init all modules
  initNav();
  initReveal();
  initBeatAnimations();
  initTestimonials();
  initProductFilter();
  initForm();

  // Scroll listener
  window.addEventListener('scroll', onScroll, { passive: true });

  // Initial tick
  tick();
}

/* ── Boot on DOM ready ── */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
