import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { LEGAL_UPDATED } from '../config';
import { scrollToTarget } from '../hooks/useSmoothScroll';
import { AppRoute } from '../types';
import { CredPilotLogo } from './CredPilotLogo';
import { Footer } from './Footer';

export interface LegalSection {
  id: string;
  title: string;
  body: React.ReactNode;
}

interface LegalPageProps {
  route: AppRoute;
  title: string;
  intro: string;
  sections: LegalSection[];
  onNavigate: (route: AppRoute, anchor?: string) => void;
  children?: React.ReactNode;
}

const TABS: { route: AppRoute; label: string }[] = [
  { route: 'privacy', label: 'Privacy' },
  { route: 'terms', label: 'Terms' },
  { route: 'delete-account', label: 'Delete account' },
];

export const LegalPage: React.FC<LegalPageProps> = ({ route, title, intro, sections, onNavigate, children }) => (
  <>
    <header className="fixed top-0 inset-x-0 z-40 bg-[#121316] text-white py-3 px-4 sm:px-8 lg:px-12">
      <div className="max-w-[1100px] mx-auto flex items-center justify-between gap-3">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2 font-bold" aria-label="Back to home">
          <ArrowLeft className="w-5 h-5 text-[#CCFF00]" />
          <CredPilotLogo className="w-8 h-8 rounded-xl border border-white/10" />
          <span className="hidden sm:inline text-lg">CredPilot</span>
        </button>
        <nav className="flex text-sm font-semibold">
          {TABS.map((tab) => (
            <button
              key={tab.route}
              onClick={() => onNavigate(tab.route)}
              aria-current={tab.route === route ? 'page' : undefined}
              className={`px-3 sm:px-4 py-2 rounded-full transition-colors ${
                tab.route === route ? 'bg-[#CCFF00] text-black' : 'text-neutral-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>

    <main className="pt-28 pb-20 px-4 sm:px-8 lg:px-12 max-w-[1100px] mx-auto">
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight">{title}</h1>
      <p className="text-neutral-600 text-lg leading-relaxed mt-4 max-w-2xl">{intro}</p>
      <p className="text-sm text-neutral-500 mt-4">Last updated: {LEGAL_UPDATED}</p>
      {children}
      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 mt-12">
        <aside className="hidden lg:block">
          <nav className="sticky top-24 flex flex-col gap-1 text-sm font-semibold text-neutral-600" aria-label="On this page">
            {sections.map((section) => (
              <button key={section.id} onClick={() => scrollToTarget(section.id)} className="text-left py-1.5 hover:text-black transition-colors">
                {section.title}
              </button>
            ))}
          </nav>
        </aside>
        <div className="legal-copy space-y-10 max-w-2xl">
          {sections.map((section) => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </div>
    </main>
    <Footer onNavigate={onNavigate} />
  </>
);
