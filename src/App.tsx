import { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import 'lenis/dist/lenis.css';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { scrollToPosition, scrollToTarget, useSmoothScroll } from './hooks/useSmoothScroll';
import { DeleteAccountScreen } from './screens/DeleteAccountScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PrivacyPolicyScreen } from './screens/PrivacyPolicyScreen';
import { TermsScreen } from './screens/TermsScreen';
import { AppRoute } from './types';

const ROUTE_ALIASES: Record<string, AppRoute> = {
  privacy: 'privacy',
  'privacy-policy': 'privacy',
  terms: 'terms',
  'terms-and-conditions': 'terms',
  'terms-of-service': 'terms',
  'delete-account': 'delete-account',
  delete: 'delete-account',
  'account-deletion': 'delete-account',
};

const TITLES: Record<AppRoute, string> = {
  home: 'CredPilot — Debts, Loans, EMIs, Trips & Tuition in One App',
  privacy: 'Privacy Policy — CredPilot',
  terms: 'Terms & Conditions — CredPilot',
  'delete-account': 'Delete Account — CredPilot',
};

interface Location {
  route: AppRoute;
  anchor?: string;
}

function readLocation(): Location {
  const key = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  const route = ROUTE_ALIASES[key];
  return route ? { route } : { route: 'home', anchor: key || undefined };
}

export default function App() {
  const [location, setLocation] = useState<Location>(readLocation);
  const { route } = location;

  useSmoothScroll();
  useScrollAnimation(route);

  useEffect(() => {
    // popstate covers Back/Forward and manual hash edits
    const handlePopState = () => setLocation(readLocation());
    window.history.scrollRestoration = 'manual';
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = TITLES[route];
  }, [route]);

  // On a page change, land in the right place before the browser paints
  useLayoutEffect(() => {
    if (!location.anchor || !scrollToTarget(location.anchor, false)) {
      scrollToPosition(0, false);
    }
  }, [location]);

  const handleNavigate = useCallback(
    (nextRoute: AppRoute, anchor?: string) => {
      const hash = nextRoute === 'home' ? (anchor ? `#${anchor}` : '#/') : `#/${nextRoute}`;
      // pushState avoids the browser's own instant jump, which would fight the smooth scroll
      if (window.location.hash !== hash) window.history.pushState(null, '', hash);

      if (nextRoute === route) {
        if (!anchor || !scrollToTarget(anchor)) scrollToPosition(0, true);
        return;
      }
      setLocation({ route: nextRoute, anchor });
    },
    [route]
  );

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#121316] font-sans overflow-x-clip relative">
      {route === 'home' && (
        <>
          <Navbar onNavigate={handleNavigate} />
          <HomeScreen onNavigate={handleNavigate} />
          <Footer onNavigate={handleNavigate} />
        </>
      )}
      {route === 'privacy' && <PrivacyPolicyScreen onNavigate={handleNavigate} />}
      {route === 'terms' && <TermsScreen onNavigate={handleNavigate} />}
      {route === 'delete-account' && <DeleteAccountScreen onNavigate={handleNavigate} />}
    </div>
  );
}
