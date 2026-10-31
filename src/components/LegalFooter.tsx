import React from 'react';
import { ArrowLeft, ExternalLink, Mail, ShieldCheck } from 'lucide-react';
import { AppRoute } from '../types';

interface LegalFooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const LegalFooter: React.FC<LegalFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="border-t border-neutral-300 bg-white py-12 px-4 sm:px-8 lg:px-12 relative z-10 mt-16">
      <div className="w-full max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-neutral-600">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#121316] text-[#CCFF00] font-bold text-xs uppercase tracking-wider hover:bg-black transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to CredPilot Homepage
          </button>
          <span>© 2026 CredPilot Technologies Inc. All rights reserved.</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 font-bold">
          <button
            onClick={() => onNavigate('privacy')}
            className="hover:text-black transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <span>•</span>
          <button
            onClick={() => onNavigate('terms')}
            className="hover:text-black transition-colors cursor-pointer"
          >
            Terms & Conditions
          </button>
          <span>•</span>
          <button
            onClick={() => onNavigate('delete-account')}
            className="text-rose-600 hover:text-rose-800 transition-colors cursor-pointer font-black"
          >
            Delete Account Portal
          </button>
          <span>•</span>
          <a
            href="mailto:privacy@credpilot.com"
            className="text-neutral-500 hover:text-black flex items-center gap-1"
          >
            <Mail className="w-3.5 h-3.5" /> Support
          </a>
        </div>
      </div>
    </footer>
  );
};
