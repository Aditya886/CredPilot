import React, { useState, useEffect, useCallback } from 'react';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import {
  useSmoothScroll,
  scrollToTarget,
  scrollToTop,
  resetScrollForRoute,
  getLenis,
} from './hooks/useSmoothScroll';
import { CustomCursor } from './components/CustomCursor';
import { DemoModal } from './components/DemoModal';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeScreen } from './screens/HomeScreen';
import { PrivacyPolicyScreen } from './screens/PrivacyPolicyScreen';
import { TermsScreen } from './screens/TermsScreen';
import { DeleteAccountScreen } from './screens/DeleteAccountScreen';
import { AppRoute } from './types';
import 'lenis/dist/lenis.css';

function parseRouteFromHash(hash: string): AppRoute {
  const cleanHash = hash.replace(/^#\/?/, '').toLowerCase();
  if (cleanHash === 'privacy' || cleanHash === 'privacy-policy') {
    return 'privacy';
  }
  if (
    cleanHash === 'terms' ||
    cleanHash === 'terms-and-conditions' ||
    cleanHash === 'terms-of-service'
  ) {
    return 'terms';
  }
  if (
    cleanHash === 'delete-account' ||
    cleanHash === 'delete' ||
    cleanHash === 'account-deletion'
  ) {
    return 'delete-account';
  }
  return 'home';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    parseRouteFromHash(window.location.hash)
  );
  const [demoOpen, setDemoOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Initialize Butter-Smooth Momentum Scrolling
  useSmoothScroll();

  // Scroll animation observer scoped to route changes so elements always reveal cleanly
  useScrollAnimation(currentRoute);

  // Optimized passive scroll listener for navbar glass styling
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const isScrolled = window.scrollY > 30;
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pause smooth scroll engine when modal is active to lock background cleanly
  useEffect(() => {
    const lenis = getLenis();
    if (demoOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [demoOpen]);

  // Robust anchor scroll with retries to wait for target DOM node mount
  const scrollToAnchor = useCallback((anchor: string, retryCount = 6) => {
    const success = scrollToTarget(anchor, { offset: -90, duration: 1.0 });
    if (!success && retryCount > 0) {
      setTimeout(() => {
        scrollToAnchor(anchor, retryCount - 1);
      }, 50);
    }
  }, []);

  // Listen to browser hash changes (Back/Forward buttons & external link jumps)
  useEffect(() => {
    const handleHashChange = () => {
      const route = parseRouteFromHash(window.location.hash);
      setCurrentRoute(route);

      if (route === 'home') {
        const rawAnchor = window.location.hash.replace(/^#\/?/, '').toLowerCase();
        if (rawAnchor && rawAnchor !== 'home' && rawAnchor !== '/') {
          setTimeout(() => scrollToAnchor(rawAnchor), 60);
          return;
        }
      }
      resetScrollForRoute();
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToAnchor]);

  const handleNavigate = (route: AppRoute, anchor?: string) => {
    if (route === 'home') {
      if (currentRoute !== 'home') {
        setCurrentRoute('home');
        if (anchor) {
          window.location.hash = `#${anchor}`;
          setTimeout(() => scrollToAnchor(anchor), 60);
        } else {
          window.location.hash = '#/';
          resetScrollForRoute();
        }
      } else {
        // Already on home screen
        if (anchor) {
          window.location.hash = `#${anchor}`;
          scrollToAnchor(anchor);
        } else {
          window.location.hash = '#/';
          scrollToTop(true);
        }
      }
    } else {
      setCurrentRoute(route);
      window.location.hash = `#/${route}`;
      resetScrollForRoute();
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#121316] font-sans selection:bg-[#CCFF00] selection:text-black overflow-x-hidden relative">
      <DemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        onNavigateDownload={() => handleNavigate('home', 'download')}
      />

      {/* When on Home: Render Main Landing Layout with Hero, Features, Calculator, and Main Footer */}
      {currentRoute === 'home' && (
        <div className="flex flex-col min-h-screen justify-between">
          <Navbar
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            scrolled={scrolled}
          />

          <div className="flex-1">
            <HomeScreen
              onOpenModal={() => setDemoOpen(true)}
              onNavigate={handleNavigate}
            />
          </div>

          <Footer
            onNavigate={handleNavigate}
            onOpenDemo={() => setDemoOpen(true)}
          />
        </div>
      )}

      {/* COMPLETE STANDALONE SCREENS (Each screen has its own dedicated header & footer) */}
      {currentRoute === 'privacy' && (
        <PrivacyPolicyScreen onNavigate={handleNavigate} />
      )}

      {currentRoute === 'terms' && (
        <TermsScreen onNavigate={handleNavigate} />
      )}

      {currentRoute === 'delete-account' && (
        <DeleteAccountScreen onNavigate={handleNavigate} />
      )}

      {/* Custom Cursor rendered at the root top layer so modals and headers never occlude it */}
      <CustomCursor />
    </div>
  );
}
