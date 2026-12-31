type RevealTarget = {
  element: HTMLElement;
  delay: number;
};

const motionPreference = typeof window.matchMedia === 'function'
  ? window.matchMedia('(prefers-reduced-motion: no-preference)')
  : null;

let currentMain: HTMLElement | null = null;
let observer: IntersectionObserver | null = null;
let targets = new Set<HTMLElement>();
let focusHandler: ((event: FocusEvent) => void) | null = null;

const getRevealTargets = (main: HTMLElement): RevealTarget[] => {
  const result: RevealTarget[] = [];
  const addStaggered = (elements: HTMLElement[]) => {
    elements.forEach((element, index) => {
      result.push({ element, delay: Math.min(index, 3) * 70 });
    });
  };

  main.querySelectorAll<HTMLElement>(':scope > section:not(#projects)').forEach(section => {
    if (section.id === 'journey') {
      addStaggered(Array.from(section.querySelectorAll<HTMLElement>('.timeline-entry')));
      return;
    }
    if (section.id === 'tech-stack') {
      addStaggered(Array.from(section.querySelectorAll<HTMLElement>('.tech-group')));
      return;
    }

    const rows = Array.from(section.querySelectorAll<HTMLElement>(':scope > .row'));
    if (rows.length > 0) addStaggered(rows);
    else result.push({ element: section, delay: 0 });
  });

  return result;
};

const clearPage = () => {
  observer?.disconnect();
  observer = null;
  if (focusHandler) document.removeEventListener('focusin', focusHandler);
  focusHandler = null;
  targets.forEach(element => {
    element.removeAttribute('data-section-reveal');
    element.style.removeProperty('--section-reveal-delay');
  });
  targets.clear();
  currentMain = null;
};

const reveal = (element: HTMLElement, immediately = false) => {
  if (!targets.has(element)) return;
  element.dataset.sectionReveal = immediately ? 'immediate' : 'visible';
  observer?.unobserve(element);
};

const startPage = () => {
  const main = document.querySelector<HTMLElement>('main');
  if (!main || main === currentMain) return;
  clearPage();
  currentMain = main;
  if (!motionPreference?.matches || typeof IntersectionObserver !== 'function') return;

  const revealTargets = getRevealTargets(main);
  if (revealTargets.length === 0) return;

  try {
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) reveal(entry.target);
      });
    }, { threshold: 0 });

    revealTargets.forEach(({ element, delay }) => {
      targets.add(element);
      element.style.setProperty('--section-reveal-delay', `${delay}ms`);
      element.dataset.sectionReveal = 'pending';
      observer?.observe(element);
    });

    focusHandler = event => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>('[data-section-reveal]');
      if (target) reveal(target, true);
    };
    document.addEventListener('focusin', focusHandler);
  } catch {
    clearPage();
  }
};

if (motionPreference) {
  const onPreferenceChange = (event: MediaQueryListEvent) => {
    if (!event.matches) clearPage();
  };
  if (typeof motionPreference.addEventListener === 'function') {
    motionPreference.addEventListener('change', onPreferenceChange);
  } else if (typeof motionPreference.addListener === 'function') {
    motionPreference.addListener(onPreferenceChange);
  }
}

document.addEventListener('astro:before-swap', clearPage);
document.addEventListener('astro:page-load', startPage);
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startPage, { once: true });
} else {
  startPage();
}
