import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initHeroAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // Word-stagger headline
  const headline = document.querySelector<HTMLElement>('.hero-headline');
  if (headline) {
    const text = headline.textContent ?? '';
    const words = text.split(' ');
    headline.innerHTML = words
      .map((w) => `<span class="word-wrap" style="display:inline-block;overflow:hidden;"><span class="word" style="display:inline-block;transform:translateY(100%)">${w}</span></span>`)
      .join(' ');

    gsap.to('.hero-headline .word', {
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      delay: 0.3,
    });
  }

  // Sub-headline fade up
  gsap.fromTo(
    '.hero-sub',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.9 }
  );

  // Hero CTA fade up
  gsap.fromTo(
    '.hero-cta',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', delay: 1.2 }
  );

  // Hero callouts stagger
  gsap.fromTo(
    '.hero-callout',
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.15,
      delay: 1.4,
    }
  );

  // Parallax hero background
  const heroBg = document.querySelector<HTMLElement>('.hero-bg');
  if (heroBg) {
    gsap.to(heroBg, {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }
}

export function initScrollReveal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    document.querySelectorAll('.gsap-reveal').forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
    });
    return;
  }

  // Stagger card reveals
  document.querySelectorAll<HTMLElement>('.reveal-stagger').forEach((container) => {
    const items = container.querySelectorAll<HTMLElement>('.reveal-item');
    if (items.length === 0) return;

    gsap.fromTo(
      items,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      }
    );
  });

  // Generic fade-up reveals
  document.querySelectorAll<HTMLElement>('.gsap-reveal').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });

  // Section title reveals
  document.querySelectorAll<HTMLElement>('.reveal-title').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      }
    );
  });
}
