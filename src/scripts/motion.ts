/**
 * Progressive, lightweight motion choreography (no external animation dependencies).
 * All content remains readable if this script fails or is not executed.
 */

export function initMotion(): void {
  if (typeof window === 'undefined') return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  document.documentElement.setAttribute('data-motion-ready', 'true');

  // Subtle first-scroll hero reveal (no scroll-trapping or pinning)
  const heroEl = document.querySelector<HTMLElement>('.hero');
  if (heroEl) {
    let ticking = false;
    const updateHeroScroll = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / 260));
      heroEl.style.setProperty('--hero-scroll', progress.toFixed(3));
      ticking = false;
    };

    updateHeroScroll();
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateHeroScroll);
        }
      },
      { passive: true }
    );
  }

  if (!('IntersectionObserver' in window)) return;

  // Staggered work cards
  const workCards = document.querySelectorAll<HTMLElement>('.work-card');
  workCards.forEach((card, index) => {
    card.style.setProperty('--stagger', `${Math.min(index, 5) * 70}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-in-view', 'true');
          revealObserver.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 }
  );

  workCards.forEach((card) => revealObserver.observe(card));

  // Active service & process step highlights
  const activeObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.setAttribute('data-active', entry.isIntersecting ? 'true' : 'false');
      }
    },
    { rootMargin: '-20% 0px -35% 0px', threshold: 0.1 }
  );

  document
    .querySelectorAll<HTMLElement>('.service-card, .process-step')
    .forEach((el) => activeObserver.observe(el));
}

export function shouldAutoplayHeroVideo(reducedMotion: boolean, saveData: boolean): boolean {
  return !reducedMotion && !saveData;
}

export function initHeroMediaControls(): void {
  if (typeof window === 'undefined') return;

  const video = document.querySelector<HTMLVideoElement>('[data-hero-video]');
  const toggleBtn = document.querySelector<HTMLButtonElement>('[data-hero-toggle]');
  if (!video || !toggleBtn) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const navWithConn = navigator as Navigator & { connection?: { saveData?: boolean } };
  const saveData = Boolean(navWithConn.connection?.saveData);

  const setPausedState = (paused: boolean) => {
    toggleBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    toggleBtn.textContent = paused ? 'Play motion' : 'Pause motion';
  };

  const ensureSource = () => {
    if (!video.src && video.dataset.src) {
      video.src = video.dataset.src;
    }
  };

  if (shouldAutoplayHeroVideo(reducedMotion, saveData) && window.matchMedia('(min-width: 64rem)').matches) {
    ensureSource();
    video.setAttribute('data-active', 'true');
    setPausedState(false);
    video.play().catch(() => {
      setPausedState(true);
    });
  } else {
    video.removeAttribute('data-active');
    setPausedState(true);
  }

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyPaused = toggleBtn.getAttribute('aria-pressed') === 'true';
    if (isCurrentlyPaused) {
      ensureSource();
      video.setAttribute('data-active', 'true');
      setPausedState(false);
      video.play().catch(() => {
        setPausedState(true);
      });
    } else {
      video.pause();
      setPausedState(true);
    }
  });
}
