import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { PLAY_STORE_URL } from '../config';
import { AppRoute } from '../types';
import { CredPilotLogo } from './CredPilotLogo';

interface NavbarProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const LINKS: { label: string; route: AppRoute; anchor?: string }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Features', route: 'home', anchor: 'features' },
  { label: 'App Screens', route: 'home', anchor: 'screens' },
  { label: 'Calculator', route: 'home', anchor: 'lending' },
  { label: 'Pricing', route: 'home', anchor: 'pricing' },
  { label: 'Privacy', route: 'privacy' },
  { label: 'Terms', route: 'terms' },
  { label: 'Delete Account', route: 'delete-account' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const go = (route: AppRoute, anchor?: string) => {
    setMenuOpen(false);
    onNavigate(route, anchor);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 lg:px-12 py-4 border-b transition-colors duration-200 ${
        scrolled || menuOpen ? 'bg-[#F4F5F7] border-neutral-300' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="w-full max-w-[1400px] mx-auto flex items-center justify-between">
        <button onClick={() => go('home')} className="flex items-center gap-2.5">
          <CredPilotLogo className="w-8 h-8 rounded-xl" />
          <span className="text-xl font-black tracking-tight">CredPilot</span>
        </button>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-neutral-600">
          {LINKS.slice(1).map((link) => (
            <button
              key={link.label}
              onClick={() => go(link.route, link.anchor)}
              className="hover:text-black transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#121316] hover:bg-black text-[#CCFF00] font-bold text-sm transition-colors"
          >
            Get the app <ArrowRight className="w-4 h-4" />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="lg:hidden w-11 h-11 rounded-xl bg-white border border-neutral-300 flex items-center justify-center"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="lg:hidden mt-3 p-3 rounded-3xl bg-white border border-neutral-300 shadow-xl flex flex-col text-base font-semibold max-h-[calc(100dvh-6rem)] overflow-y-auto">
          {LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => go(link.route, link.anchor)}
              className="px-3 py-3 rounded-xl text-left hover:bg-neutral-100"
            >
              {link.label}
            </button>
          ))}
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 py-3 rounded-2xl bg-[#CCFF00] text-black font-extrabold text-center"
          >
            Get it on Google Play
          </a>
        </nav>
      )}
    </header>
  );
};
