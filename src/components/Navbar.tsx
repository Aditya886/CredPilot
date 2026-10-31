import React, { useState } from 'react';
import { ArrowRight, Menu, X, Shield, FileText, UserX } from 'lucide-react';
import { AppRoute } from '../types';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute, anchor?: string) => void;
  scrolled: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate, scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: AppRoute, anchor?: string) => {
    setMobileMenuOpen(false);
    onNavigate(route, anchor);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 sm:px-6 ${
        scrolled || currentRoute !== 'home'
          ? 'bg-[#F4F5F7]/95 backdrop-blur-md border-b border-neutral-300/80 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-8 h-8 rounded-xl bg-[#121316] flex items-center justify-center text-[#CCFF00] font-black text-base shadow-sm group-hover:scale-105 transition-transform">
            CP
          </div>
          <span className="text-xl font-black tracking-tight text-[#121316] font-sans">
            CredPilot<span className="text-[#CCFF00] font-black">.</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-bold uppercase tracking-wider text-neutral-600">
          <button
            onClick={() => handleLinkClick('home')}
            className={`transition-colors cursor-pointer ${
              currentRoute === 'home' ? 'text-black font-black' : 'hover:text-black'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => handleLinkClick('home', 'features')}
            className="hover:text-black transition-colors cursor-pointer"
          >
            Features
          </button>
          <button
            onClick={() => handleLinkClick('home', 'screens')}
            className="hover:text-black transition-colors cursor-pointer"
          >
            App Screens
          </button>
          <button
            onClick={() => handleLinkClick('home', 'lending')}
            className="hover:text-black transition-colors cursor-pointer"
          >
            Lending CRM
          </button>
          <button
            onClick={() => handleLinkClick('privacy')}
            className={`transition-colors cursor-pointer flex items-center gap-1 ${
              currentRoute === 'privacy'
                ? 'text-black font-black bg-neutral-200/80 px-2.5 py-1 rounded-full'
                : 'hover:text-black'
            }`}
          >
            <Shield className="w-3.5 h-3.5" /> Privacy
          </button>
          <button
            onClick={() => handleLinkClick('terms')}
            className={`transition-colors cursor-pointer flex items-center gap-1 ${
              currentRoute === 'terms'
                ? 'text-black font-black bg-neutral-200/80 px-2.5 py-1 rounded-full'
                : 'hover:text-black'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Terms
          </button>
          <button
            onClick={() => handleLinkClick('delete-account')}
            className={`transition-colors cursor-pointer flex items-center gap-1 ${
              currentRoute === 'delete-account'
                ? 'text-rose-600 font-black bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200'
                : 'hover:text-rose-600'
            }`}
          >
            <UserX className="w-3.5 h-3.5" /> Delete Account
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => handleLinkClick('home', 'download')}
            className="px-5 py-2.5 rounded-full bg-[#121316] hover:bg-black text-[#CCFF00] font-extrabold text-xs uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-105 active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            Get App <ArrowRight className="w-3.5 h-3.5 text-[#CCFF00]" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="w-10 h-10 rounded-xl bg-white border border-neutral-300 flex items-center justify-center text-neutral-800 shadow-sm cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 p-5 rounded-3xl bg-white border border-neutral-300 shadow-2xl animate-fadeIn space-y-4">
          <div className="flex flex-col space-y-2 text-sm font-bold">
            <button
              onClick={() => handleLinkClick('home')}
              className={`p-2.5 rounded-xl text-left transition-colors flex items-center justify-between ${
                currentRoute === 'home' ? 'bg-[#121316] text-[#CCFF00]' : 'hover:bg-neutral-100 text-neutral-800'
              }`}
            >
              <span>Home Overview</span>
            </button>
            <button
              onClick={() => handleLinkClick('home', 'features')}
              className="p-2.5 rounded-xl text-left hover:bg-neutral-100 text-neutral-800"
            >
              Intelligent Features
            </button>
            <button
              onClick={() => handleLinkClick('home', 'screens')}
              className="p-2.5 rounded-xl text-left hover:bg-neutral-100 text-neutral-800"
            >
              App Screens & Flow
            </button>
            <button
              onClick={() => handleLinkClick('home', 'lending')}
              className="p-2.5 rounded-xl text-left hover:bg-neutral-100 text-neutral-800"
            >
              Smart Lending Engine
            </button>
            
            <div className="pt-2 border-t border-neutral-200">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block px-2 mb-1">
                Legal & Compliance
              </span>
              <button
                onClick={() => handleLinkClick('privacy')}
                className={`w-full p-2.5 rounded-xl text-left transition-colors flex items-center gap-2 ${
                  currentRoute === 'privacy' ? 'bg-[#121316] text-[#CCFF00]' : 'hover:bg-neutral-100 text-neutral-800'
                }`}
              >
                <Shield className="w-4 h-4" /> Privacy Policy
              </button>
              <button
                onClick={() => handleLinkClick('terms')}
                className={`w-full p-2.5 rounded-xl text-left transition-colors flex items-center gap-2 ${
                  currentRoute === 'terms' ? 'bg-[#121316] text-[#CCFF00]' : 'hover:bg-neutral-100 text-neutral-800'
                }`}
              >
                <FileText className="w-4 h-4" /> Terms & Conditions
              </button>
              <button
                onClick={() => handleLinkClick('delete-account')}
                className={`w-full p-2.5 rounded-xl text-left transition-colors flex items-center gap-2 ${
                  currentRoute === 'delete-account'
                    ? 'bg-rose-600 text-white'
                    : 'hover:bg-rose-50 text-rose-600'
                }`}
              >
                <UserX className="w-4 h-4" /> Delete Account Request
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-200">
            <button
              onClick={() => handleLinkClick('home', 'download')}
              className="w-full py-3 rounded-2xl bg-[#CCFF00] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              Download Mobile App <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
