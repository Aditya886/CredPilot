import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  FileText,
  Play,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  UserX,
} from 'lucide-react';
import { InteractiveAppShowcase } from '../components/InteractiveAppShowcase';
import { BentoGridFeatures } from '../components/BentoGridFeatures';
import { LendingDashboardDeepDive } from '../components/LendingDashboardDeepDive';
import { AppDownloadSection } from '../components/AppDownloadSection';
import { AppRoute } from '../types';

interface HomeScreenProps {
  onOpenModal: () => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onOpenModal, onNavigate }) => {
  return (
    <main className="relative pt-32 sm:pt-40 pb-16 px-4 sm:px-6 max-w-6xl mx-auto z-10">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mb-24">
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left reveal-on-scroll">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-neutral-300 shadow-sm">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CCFF00]" />
            </span>
            <span className="text-xs font-mono font-bold text-neutral-700">
              CredPilot v2.6 Live: Who Owes Whom & Smart Loan CRM
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[#121316] leading-[1.08]">
            Master Your Wealth.{' '}
            <span className="underline decoration-[#CCFF00] decoration-wavy decoration-2">
              Simplify Your Lending.
            </span>
          </h1>

          <p className="text-neutral-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            The all-in-one personal finance app that tracks your daily cash flow, splits group expenses, and manages your lending portfolio with smart calculators and AI insights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <button
              onClick={() => onNavigate('home', 'download')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-[#121316] text-[#CCFF00] font-extrabold text-sm uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-black transition-all shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
            >
              Try CredPilot Free <ArrowRight className="w-4 h-4 text-[#CCFF00]" />
            </button>

            <button
              onClick={onOpenModal}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl border border-neutral-300 bg-white text-[#121316] font-bold text-sm flex items-center justify-center gap-2.5 transition-all hover:bg-neutral-100 shadow-sm cursor-pointer"
            >
              <Play className="w-4 h-4 text-black fill-black" /> See How It Works
            </button>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 border-t border-neutral-200 text-neutral-600 text-xs font-bold">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-black" />
              <span>Zero Spreadsheet Fatigue</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-black" />
              <span>On-Device Biometric Vault</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-black" />
              <span>Quiet AI Observations</span>
            </div>
          </div>
        </div>

        <div id="screens" className="lg:col-span-6 flex justify-center reveal-on-scroll">
          <InteractiveAppShowcase />
        </div>
      </section>

      {/* Compliance & Complete Screens Quick Navigator Bar */}
      <section className="mb-20 p-6 rounded-[32px] bg-white border border-neutral-300 shadow-md flex flex-col lg:flex-row items-center justify-between gap-5 reveal-on-scroll">
        <div className="flex items-center gap-3.5 text-center lg:text-left">
          <div className="w-12 h-12 rounded-2xl bg-[#121316] text-[#CCFF00] flex items-center justify-center font-bold flex-shrink-0 shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-black text-neutral-900 uppercase tracking-wider font-mono">
              Complete Compliance & Data Safety Screens
            </div>
            <div className="text-xs text-neutral-500 mt-0.5">
              Access the dedicated full-page screens required for Google Play & Apple App Store compliance:
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
          <button
            onClick={() => onNavigate('privacy')}
            className="px-4 py-2.5 rounded-2xl bg-[#F4F5F7] hover:bg-neutral-200 border border-neutral-300 text-neutral-900 font-extrabold text-xs flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Privacy Policy Screen</span>
          </button>

          <button
            onClick={() => onNavigate('terms')}
            className="px-4 py-2.5 rounded-2xl bg-[#F4F5F7] hover:bg-neutral-200 border border-neutral-300 text-neutral-900 font-extrabold text-xs flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <FileText className="w-4 h-4 text-blue-600" />
            <span>Terms & Conditions Screen</span>
          </button>

          <button
            onClick={() => onNavigate('delete-account')}
            className="px-4 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-extrabold text-xs flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm"
          >
            <UserX className="w-4 h-4 text-rose-600" />
            <span>Delete Account Screen</span>
          </button>
        </div>
      </section>

      {/* Bento Grid */}
      <BentoGridFeatures />

      {/* Deep Dive Calculator */}
      <LendingDashboardDeepDive />

      {/* Social Proof */}
      <section className="py-20 border-y border-neutral-200 relative z-10 reveal-on-scroll">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center mb-16">
            <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm">
              <div className="text-3xl sm:text-4xl font-black text-[#121316] font-mono">₹18.4 Cr+</div>
              <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wider font-bold">Loan Volume Tracked</div>
            </div>
            <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm">
              <div className="text-3xl sm:text-4xl font-black text-[#121316] font-mono">99.4%</div>
              <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wider font-bold">On-Time Repayment</div>
            </div>
            <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm">
              <div className="text-3xl sm:text-4xl font-black text-[#121316] font-mono">120K+</div>
              <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wider font-bold">Active Group Splitters</div>
            </div>
            <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm">
              <div className="text-3xl sm:text-4xl font-black text-rose-600 font-mono">0.00%</div>
              <div className="text-xs text-neutral-500 mt-1 uppercase tracking-wider font-bold">Data Trackers or Ads</div>
            </div>
          </div>

          <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-[36px] bg-[#121316] text-white shadow-2xl text-center relative">
            <div className="flex justify-center gap-1 text-[#CCFF00] mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#CCFF00]" />
              ))}
            </div>
            <p className="text-base sm:text-lg text-neutral-200 italic font-light leading-relaxed mb-6">
              "Before CredPilot, keeping track of who owed what after trips and managing private loans in WhatsApp was pure chaos. The automated installment reminders and reducing-balance calculations saved my sanity and earned me over ₹26,000 in interest this year alone."
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#CCFF00] text-black font-black flex items-center justify-center text-xs">
                SK
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-white">Soren Kjeldsen</div>
                <div className="text-[10px] text-neutral-400">Angel Investor & Multi-Unit Landlord</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Download Section */}
      <AppDownloadSection onOpenModal={onOpenModal} />

      {/* Bottom Call to Action */}
      <section className="my-20 relative rounded-[40px] overflow-hidden p-8 sm:p-14 text-center bg-[#121316] text-white shadow-2xl reveal-on-scroll">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#CCFF00]/15 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#121316] bg-[#CCFF00] px-4 py-1.5 rounded-full shadow-sm">
            Start Free • No Credit Card Required
          </span>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Take control of your cash flow today.
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
            Join thousands of private lenders, travelers, and disciplined budgeters who manage their wealth with sovereign clarity.
          </p>

          <div className="pt-2 flex justify-center">
            <button
              onClick={() => onNavigate('home', 'download')}
              className="px-8 py-4 rounded-2xl bg-[#CCFF00] hover:bg-[#b8e600] text-black font-black text-sm uppercase tracking-wider flex items-center gap-2 transition-all shadow-xl shadow-[#CCFF00]/25 hover:scale-105 active:scale-95 cursor-pointer"
            >
              Start Tracking Now <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
