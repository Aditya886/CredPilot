import React from 'react';
import { ArrowLeft, FileText, Printer, Shield, UserX } from 'lucide-react';
import { AppRoute } from '../types';

interface LegalNavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  title: string;
  badgeText: string;
  badgeColor?: 'brand' | 'rose' | 'amber';
}

export const LegalNavbar: React.FC<LegalNavbarProps> = ({
  currentRoute,
  onNavigate,
  title,
  badgeText,
  badgeColor = 'brand',
}) => {
  const getBadgeStyle = () => {
    switch (badgeColor) {
      case 'rose':
        return 'bg-rose-500 text-white';
      case 'amber':
        return 'bg-amber-400 text-black';
      case 'brand':
      default:
        return 'bg-[#CCFF00] text-black';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#121316] text-white border-b border-neutral-800 shadow-xl py-3 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Back to Home + Logo */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs uppercase tracking-wider transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-[#CCFF00]" />
            <span className="hidden sm:inline">Back to Home</span>
            <span className="sm:hidden">Home</span>
          </button>

          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#CCFF00] font-black text-sm shadow-sm group-hover:scale-105 transition-transform border border-white/10">
              CP
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-black tracking-tight text-white font-sans leading-none">
                CredPilot<span className="text-[#CCFF00]">.</span>
              </div>
              <div className="text-[10px] text-neutral-400 font-mono leading-tight mt-0.5">
                {title}
              </div>
            </div>
          </div>
        </div>

        {/* Center: Screen Switcher Tabs */}
        <div className="flex items-center bg-neutral-900/90 border border-neutral-700 p-1 rounded-full text-xs font-bold">
          <button
            onClick={() => onNavigate('privacy')}
            className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              currentRoute === 'privacy'
                ? 'bg-[#CCFF00] text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Privacy Policy</span>
            <span className="sm:hidden">Privacy</span>
          </button>

          <button
            onClick={() => onNavigate('terms')}
            className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              currentRoute === 'terms'
                ? 'bg-[#CCFF00] text-black shadow-md'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Terms & Conditions</span>
            <span className="sm:hidden">Terms</span>
          </button>

          <button
            onClick={() => onNavigate('delete-account')}
            className={`px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
              currentRoute === 'delete-account'
                ? 'bg-rose-600 text-white shadow-md'
                : 'text-rose-400 hover:text-rose-300'
            }`}
          >
            <UserX className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Delete Account</span>
            <span className="sm:hidden">Delete</span>
          </button>
        </div>

        {/* Right: Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-800 hover:bg-neutral-700 text-xs font-bold text-neutral-200 transition-colors cursor-pointer border border-neutral-700"
          >
            <Printer className="w-3.5 h-3.5 text-[#CCFF00]" />
            <span>Print / Save PDF</span>
          </button>
          <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${getBadgeStyle()}`}>
            {badgeText}
          </span>
        </div>
      </div>
    </header>
  );
};
