import { useEffect } from 'react';
import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return lenisInstance;
}

export function resetScrollForRoute() {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { immediate: true });
    requestAnimationFrame(() => {
      lenisInstance?.resize();
    });
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

export function scrollToTarget(
  target: string | HTMLElement,
  options?: { offset?: number; duration?: number }
): boolean {
  let element: HTMLElement | null = null;

  if (typeof target === 'string') {
    const cleanId = target.replace(/^#/, '');
    element = document.getElementById(cleanId);
    if (!element) {
      try {
        element = document.querySelector(
          target.startsWith('#') ? target : `#${cleanId}`
        ) as HTMLElement | null;
      } catch {
        element = null;
      }
    }
  } else {
    element = target;
  }

  if (!element) {
    return false;
  }

  const offset = options?.offset ?? -90;
  const targetY = element.getBoundingClientRect().top + window.pageYOffset + offset;
  const finalY = Math.max(0, targetY);

  if (lenisInstance) {
    lenisInstance.scrollTo(finalY, {
      duration: options?.duration ?? 1.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    window.scrollTo({
      top: finalY,
      behavior: 'smooth',
    });
  }

  return true;
}

export function scrollToTop(smooth = true) {
  if (lenisInstance) {
    if (smooth) {
      lenisInstance.scrollTo(0, {
        duration: 0.9,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      lenisInstance.scrollTo(0, { immediate: true });
    }
  } else {
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'instant' });
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    // Respect user's motion preferences
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      infinite: false,
    });

    lenisInstance = lenis;

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleResize = () => lenis.resize();
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);
}
