/* =========================================================
   BELLAVIE COSMÉTICOS — GSAP ANIMATIONS
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {

  gsap.registerPlugin(ScrollTrigger);

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     HEADER: solid background after scrolling past hero
  --------------------------------------------------------- */
  const header = document.getElementById('site-header');
  ScrollTrigger.create({
    start: 80,
    onUpdate: (self) => {
      header.classList.toggle('is-scrolled', self.scroll() > 80);
    }
  });

  /* ---------------------------------------------------------
     MOBILE NAV TOGGLE
  --------------------------------------------------------- */
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.classList.remove('is-open');
    });
  });

  /* ---------------------------------------------------------
     HERO LOAD-IN SEQUENCE
     Draws the emblem ring + laurel branches (echoing the
     BellaVie logo mark), then reveals the wordmark and copy.
  --------------------------------------------------------- */
  if (prefersReducedMotion) {
    gsap.set(['.hero-reveal', '.emblem-ring', '.laurel-stem', '.laurel-leaf', '.emblem-logo'], { opacity: 1, strokeDashoffset: 0 });
  } else {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .to('.emblem-ring', { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' })
      .to('.laurel-stem', { strokeDashoffset: 0, duration: 1, stagger: 0.08 }, '-=1.1')
      .to('.laurel-leaf', { strokeDashoffset: 0, duration: 0.6, stagger: 0.06 }, '-=0.9')
      .to('.emblem-logo', { opacity: 1, duration: 1 }, '-=0.5')
      .to('.hero-reveal', {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.12
      }, '-=0.6');

    gsap.set('.hero-reveal', { y: 18 });
  }

  /* subtle ambient float on the emblem */
  if (!prefersReducedMotion) {
    gsap.to('.hero__emblem', {
      y: -10,
      duration: 3.2,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
      delay: 1.6
    });
  }

  /* scroll cue line grows/shrinks */
  gsap.fromTo('.hero__scroll-line',
    { scaleY: 0 },
    { scaleY: 1, duration: 1.4, ease: 'power2.inOut', repeat: -1, yoyo: true, delay: 2 }
  );

  /* ---------------------------------------------------------
     BRANCH DIVIDERS — draw open as they enter the viewport
  --------------------------------------------------------- */
  document.querySelectorAll('[data-branch]').forEach((branch) => {
    gsap.to(branch, {
      backgroundSize: '100% 100%',
      opacity: 1,
      duration: 1.4,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: branch,
        start: 'top 85%'
      }
    });
  });

  /* ---------------------------------------------------------
     GENERIC SCROLL REVEALS
  --------------------------------------------------------- */
  gsap.utils.toArray('.reveal-up').forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 34 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%'
        }
      }
    );
  });

  /* stagger product cards & differentiator cards a touch more deliberately */
  ['.produto-grid', '.diferencial-grid', '.depoimento-track'].forEach((sel) => {
    const grid = document.querySelector(sel);
    if (!grid) return;
    const cards = grid.children;
    ScrollTrigger.create({
      trigger: grid,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          overwrite: true
        });
      }
    });
    gsap.set(cards, { opacity: 0, y: 34 });
  });

  /* ---------------------------------------------------------
     PARALLAX ON ESSÊNCIA IMAGE
  --------------------------------------------------------- */
  if (!prefersReducedMotion && window.innerWidth > 860) {
    gsap.to('.essencia__frame img', {
      yPercent: 12,
      ease: 'none',
      scrollTrigger: {
        trigger: '.essencia',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  }

  /* ---------------------------------------------------------
     NEWSLETTER FORM (front-end only demo)
  --------------------------------------------------------- */
  const form = document.getElementById('newsletter-form');
  const note = document.getElementById('newsletter-note');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');
    note.textContent = `Obrigada! Em breve novidades no e-mail ${emailInput.value}.`;
    gsap.fromTo(note, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' });
    form.reset();
  });

});
