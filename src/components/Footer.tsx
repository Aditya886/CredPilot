import React from 'react';
import { PLAY_STORE_URL, SUPPORT_EMAIL } from '../config';
import { AppRoute } from '../types';
import { CredPilotLogo } from './CredPilotLogo';

interface FooterProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

const link = 'hover:text-black transition-colors text-left';

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => (
  <footer className="border-t border-neutral-200 bg-white pt-14 pb-10 px-4 sm:px-8 lg:px-12">
    <div className="w-full max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-12 gap-10 text-sm text-neutral-600">
      <div className="col-span-2 md:col-span-5 space-y-4">
        <div className="flex items-center gap-2.5 text-[#121316]">
          <CredPilotLogo className="w-8 h-8 rounded-xl" />
          <span className="text-xl font-black tracking-tight">CredPilot</span>
        </div>
        <p className="leading-relaxed max-w-sm">
          One Android app for debts, loans, EMIs, shared trips, savings goals and tuition fees.
        </p>
      </div>

      <div className="md:col-span-2 space-y-3">
        <h2 className="font-bold text-neutral-900">App</h2>
        <ul className="space-y-2.5">
          <li><button onClick={() => onNavigate('home', 'features')} className={link}>Features</button></li>
          <li><button onClick={() => onNavigate('home', 'screens')} className={link}>App screens</button></li>
          <li><button onClick={() => onNavigate('home', 'lending')} className={link}>Interest calculator</button></li>
          <li><button onClick={() => onNavigate('home', 'pricing')} className={link}>Pricing</button></li>
        </ul>
      </div>

      <div className="md:col-span-2 space-y-3">
        <h2 className="font-bold text-neutral-900">Legal</h2>
        <ul className="space-y-2.5">
          <li><button onClick={() => onNavigate('privacy')} className={link}>Privacy Policy</button></li>
          <li><button onClick={() => onNavigate('terms')} className={link}>Terms &amp; Conditions</button></li>
          <li><button onClick={() => onNavigate('delete-account')} className={link}>Delete account</button></li>
        </ul>
      </div>

      <div className="col-span-2 md:col-span-3 space-y-3">
        <h2 className="font-bold text-neutral-900">Contact</h2>
        <ul className="space-y-2.5">
          <li><a href={`mailto:${SUPPORT_EMAIL}`} className={link}>{SUPPORT_EMAIL}</a></li>
          <li><a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className={link}>CredPilot on Google Play</a></li>
        </ul>
      </div>
    </div>
    <p className="w-full max-w-[1400px] mx-auto mt-10 pt-6 border-t border-neutral-200 text-xs text-neutral-500">
      © 2026 CredPilot. All rights reserved. CredPilot is a record-keeping app. It is not a bank or lender and does not move money.
    </p>
  </footer>
);
