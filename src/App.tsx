import React, { useState, useEffect } from 'react';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { CustomCursor } from './components/CustomCursor';
import { DemoModal } from './components/DemoModal';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeScreen } from './screens/HomeScreen';
import { PrivacyPolicyScreen } from './screens/PrivacyPolicyScreen';
import { TermsScreen } from './screens/TermsScreen';
import { DeleteAccountScreen } from './screens/DeleteAccountScreen';
import { AppRoute } from './types';

function parseRouteFromHash(hash: string): AppRoute {
  const cleanHash = hash.replace(/^#\/?/, '').toLowerCase();
  if (cleanHash === 'privacy' || cleanHash === 'privacy-policy') {
    return 'privacy';
  }
  if (cleanHash === 'terms' || cleanHash === 'terms-and-conditions' || cleanHash === 'terms-of-service') {
    return 'terms';
  }
  if (cleanHash === 'delete-account' || cleanHash === 'delete' || cleanHash === 'account-deletion') {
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

  useScrollAnimation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen to browser hash changes (Back/Forward buttons & direct link jumps)
  useEffect(() => {
    const handleHashChange = () => {
      const route = parseRouteFromHash(window.location.hash);
      setCurrentRoute(route);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (route: AppRoute, anchor?: string) => {
    setCurrentRoute(route);

    if (route === 'home') {
      if (anchor) {
        window.location.hash = `#${anchor}`;
        setTimeout(() => {
          const el = document.getElementById(anchor);
          if (el) {
            const yOffset = -90;
            const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.location.hash = '#/';
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else {
      window.location.hash = `#/${route}`;
      window.scrollTo({ top: 0, behavior: 'instant' });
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
