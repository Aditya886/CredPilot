import { useEffect } from 'react';

export function useScrollAnimation(routeKey?: string) {
  useEffect(() => {
    // 1. Immediately mark visible elements in the current viewport
    const revealVisibleElements = () => {
      const elements = document.querySelectorAll('.reveal-on-scroll');
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Reveal immediately if within viewport or within 120px below the fold
        if (rect.top <= window.innerHeight + 120) {
          el.classList.add('is-visible');
        }
      });
    };

    // Execute immediately so above-the-fold content is instantly visible
    revealVisibleElements();

    const rafId = requestAnimationFrame(revealVisibleElements);
    const timer1 = setTimeout(revealVisibleElements, 40);
    const timer2 = setTimeout(revealVisibleElements, 160);

    // 2. Set up observer for elements further down the page
    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.05,
      rootMargin: '0px 0px 80px 0px',
    });

    const animatedElements = document.querySelectorAll('.reveal-on-scroll');
    animatedElements.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer1);
      clearTimeout(timer2);
      observer.disconnect();
    };
  }, [routeKey]);
}
