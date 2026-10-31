import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import { AppRoute } from '../types';

interface FooterProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
  onOpenDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemo }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail('');
    }
  };

  return (
    <footer className="border-t border-neutral-200 bg-white pt-16 pb-12 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
        <div className="md:col-span-5 space-y-4">
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#121316] flex items-center justify-center text-[#CCFF00] font-black text-sm">
              CP
            </div>
            <span className="text-xl font-black tracking-tight text-[#121316] font-sans">
              CredPilot<span className="text-[#CCFF00]">.</span>
            </span>
          </div>
          <p className="text-xs text-neutral-600 leading-relaxed max-w-sm">
            The modern personal finance, peer-to-peer lending CRM, and multi-payer group expense splitting platform. Built for sovereign financial discipline and encrypted on-device privacy.
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            <a
              href="https://lovable.dev/projects/4331d2df-9606-4363-a1d7-0783b22046a9?utm_source=lovable-badge&utm_campaign=badge-wording-disabled"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4F5F7] border border-neutral-300 text-xs font-semibold text-neutral-700 hover:border-black transition-all"
            >
              <span>Built with Lovable UI aesthetic</span>
              <ExternalLink className="w-3.5 h-3.5 text-black" />
            </a>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Zero Knowledge Compliant</span>
            </div>
          </div>
        </div>

        {/* Column 1: Platform */}
        <div className="md:col-span-2 space-y-3">
          <div className="text-xs font-bold text-neutral-900 uppercase tracking-wider font-mono">Platform</div>
          <ul className="space-y-2 text-xs text-neutral-600">
            <li>
              <button onClick={() => onNavigate('home', 'features')} className="hover:text-black transition-colors cursor-pointer text-left">
                Features
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('home', 'screens')} className="hover:text-black transition-colors cursor-pointer text-left">
                App Screens
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('home', 'lending')} className="hover:text-black transition-colors cursor-pointer text-left">
                Lending Engine
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('home', 'download')} className="hover:text-black transition-colors cursor-pointer text-left">
                Download App
              </button>
            </li>
            <li>
              <button onClick={onOpenDemo} className="hover:text-black transition-colors cursor-pointer text-left">
                Interactive Walkthrough
              </button>
            </li>
          </ul>
        </div>

        {/* Column 2: Legal & Privacy Screens */}
        <div className="md:col-span-3 space-y-3">
          <div className="text-xs font-bold text-neutral-900 uppercase tracking-wider font-mono">
            Compliance & Screens
          </div>
          <ul className="space-y-2.5 text-xs">
            <li>
              <button
                onClick={() => onNavigate('privacy')}
                className="hover:text-black transition-colors cursor-pointer text-left font-bold text-neutral-800 flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Privacy Policy Screen
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('terms')}
                className="hover:text-black transition-colors cursor-pointer text-left font-bold text-neutral-800 flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                Terms & Conditions Screen
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('delete-account')}
                className="text-rose-600 hover:text-rose-800 font-extrabold transition-colors cursor-pointer text-left flex items-center gap-1.5"
              >
                <span className="w-2 h-2 rounded-full bg-rose-600" />
                Delete Account Screen
              </button>
            </li>
            <li className="pt-1 text-[11px] text-neutral-500 flex items-center gap-2">
              <span>GDPR • CCPA • India DPDP Act 2023 Compliant</span>
            </li>
          </ul>
        </div>

        {/* Column 3: Newsletter */}
        <div className="md:col-span-3 space-y-3">
          <div className="text-xs font-bold text-neutral-900 uppercase tracking-wider font-mono">Stay Connected</div>
          <p className="text-xs text-neutral-600 leading-relaxed">
            Get updates on peer lending formulas, interest calculations, and product releases.
          </p>
          <form onSubmit={handleSubscribe} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                required
                className="bg-[#F4F5F7] border border-neutral-300 rounded-xl px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:border-black flex-1 font-mono"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#121316] hover:bg-black text-[#CCFF00] font-bold text-xs transition-colors cursor-pointer"
              >
                Join
              </button>
            </div>
            {subscribed && (
              <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1 animate-fadeIn">
                <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully!
              </div>
            )}
          </form>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-8 border-t border-neutral-200 flex flex-col sm:flex-row justify-between items-center text-[11px] text-neutral-500 gap-4">
        <div>
          © 2026 CredPilot Technologies Inc. All rights reserved.
        </div>
        <div className="flex flex-wrap gap-6 items-center">
          <button
            onClick={() => onNavigate('privacy')}
            className="hover:text-neutral-900 cursor-pointer transition-colors"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => onNavigate('terms')}
            className="hover:text-neutral-900 cursor-pointer transition-colors"
          >
            Terms of Service
          </button>
          <button
            onClick={() => onNavigate('delete-account')}
            className="hover:text-rose-600 font-semibold cursor-pointer transition-colors"
          >
            Delete Account Request
          </button>
        </div>
      </div>
    </footer>
  );
};
