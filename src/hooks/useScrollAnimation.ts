import { useEffect } from 'react';

/** Reveals `.reveal-on-scroll` elements once, shortly before they enter the viewport. */
export function useScrollAnimation(routeKey: string) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 120px 0px' }
    );
    document
      .querySelectorAll('.reveal-on-scroll:not(.is-visible)')
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [routeKey]);
}
