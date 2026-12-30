import { useEffect } from 'react';
import Lenis from 'lenis';

let lenis: Lenis | null = null;

/** Smooths mouse-wheel scrolling. Touch and reduced-motion users keep native scrolling. */
export function useSmoothScroll() {
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }
    // Lenis watches content and window size itself, so no resize listener is needed.
    const instance = new Lenis({ lerp: 0.14, smoothWheel: true });
    lenis = instance;
    let frame = requestAnimationFrame(function raf(time) {
      instance.raf(time);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      instance.destroy();
      lenis = null;
    };
  }, []);
}

export function scrollToPosition(top: number, smooth: boolean) {
  const y = Math.max(0, top);
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, smooth ? { duration: 0.8, force: true } : { immediate: true, force: true });
    return;
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: y, behavior: smooth && !reduced ? 'smooth' : 'instant' });
}

export function scrollToTarget(id: string, smooth = true): boolean {
  const element = document.getElementById(id);
  if (!element) return false;
  scrollToPosition(element.getBoundingClientRect().top + window.scrollY - 90, smooth);
  return true;
}
