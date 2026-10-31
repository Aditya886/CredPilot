import React from 'react';
import {
  CheckCircle2,
  DollarSign,
  Fingerprint,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';

export const BentoGridFeatures: React.FC = () => {
  return (
    <section id="features" className="py-20 sm:py-28 relative z-10">
      <div className="text-center max-w-2xl mx-auto mb-16 px-4 reveal-on-scroll">
        <span className="text-xs font-bold uppercase tracking-widest text-[#121316] bg-[#CCFF00] px-3.5 py-1.5 rounded-full shadow-sm">
          Intelligent Architecture
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#121316] mt-4 tracking-tight leading-tight">
          Who owes whom, solved. <br className="hidden sm:block" />
          Zero spreadsheet fatigue.
        </h2>
        <p className="text-neutral-600 text-sm sm:text-base mt-3">
          Designed specifically for modern peers who manage day-to-day cash flow, split multi-party expenses, and lend money with calculated returns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Card 1: Lending CRM */}
        <div className="lg:col-span-7 bg-[#B8C4B4] text-[#121316] rounded-tl-[48px] rounded-tr-[28px] rounded-br-[48px] rounded-bl-[28px] p-7 sm:p-9 shadow-xl relative overflow-hidden flex flex-col justify-between border border-[#A4B3A0] transition-all hover:shadow-2xl hover:scale-[1.01] reveal-on-scroll">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-md">
                <DollarSign className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/10 border border-black/15 text-xs font-mono font-bold uppercase text-[#121316]">
                <CheckCircle2 className="w-3.5 h-3.5 text-black" /> Verified Portfolio
              </div>
            </div>
            <div className="text-xs font-mono font-extrabold uppercase tracking-widest bg-[#121316] text-[#CCFF00] px-3 py-1 rounded-full shadow-sm">
              LENDING CRM
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-[#121316]">
              Smart Lending Portfolio
            </h3>
            <p className="text-neutral-800 text-sm leading-relaxed max-w-md font-medium">
              Track borrowers, calculate complex compound interest, and monitor installments. Know exactly who owes what, and when.
            </p>
          </div>

          <div className="bg-[#121316] text-white rounded-[32px] p-5 shadow-lg border border-black/20 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
                PORTFOLIO OVERVIEW
              </span>
              <span className="w-6 h-6 rounded-full bg-neutral-800 flex items-center justify-center text-[11px] text-neutral-300">
                i
              </span>
            </div>

            <div className="flex items-center justify-between gap-1 h-12 px-2 py-1 bg-[#1A1C20] rounded-2xl">
              {[40, 65, 85, 100, 75, 45, 30, 20, 35, 60, 95, 100, 80, 50, 30, 45, 70, 90, 60, 40].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`w-1 rounded-full transition-all ${
                    (i >= 2 && i <= 5) || (i >= 10 && i <= 13)
                      ? 'bg-[#CCFF00]'
                      : 'bg-neutral-600'
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-neutral-800 items-baseline">
              <div>
                <div className="text-2xl font-black font-mono text-white">₹6.85L</div>
                <div className="text-[10px] text-neutral-400 uppercase font-mono">Total Lent</div>
              </div>
              <div>
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-neutral-800 text-neutral-300 border border-neutral-700">
                  Completed 1 ✓
                </span>
                <div className="text-[10px] text-neutral-400 mt-1 font-mono">Priya Sharma</div>
              </div>
              <div className="text-right">
                <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-[#3F1D24] text-[#F87171] border border-rose-500/40">
                  Overdue 4 ⚠
                </span>
                <div className="text-[10px] text-rose-400 mt-1 font-mono">Ramesh Kumar</div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2: AI Observations */}
        <div className="lg:col-span-5 bg-[#121316] text-white rounded-tr-[48px] rounded-tl-[28px] rounded-bl-[48px] rounded-br-[28px] p-7 sm:p-9 shadow-xl relative overflow-hidden flex flex-col justify-between border border-neutral-800 transition-all hover:shadow-2xl hover:scale-[1.01] reveal-on-scroll">
          <div className="absolute top-0 right-0 w-52 h-52 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#CCFF00] text-black flex items-center justify-center shadow-lg shadow-[#CCFF00]/25">
                <Sparkles className="w-6 h-6 fill-black" />
              </div>
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-[#1D1F24] border border-neutral-700 px-3 py-1 rounded-full text-[#CCFF00]">
                AI OBSERVATIONS
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
              Quiet Observations
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Turn your raw transaction logs into proactive financial advice. CredPilot spots cash leaks and calculates safe lending reserves.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#1A1C20] border border-neutral-700/80 text-left space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] animate-pulse" />
              <span className="text-xs font-mono font-bold text-white">CredPilot Intelligence</span>
            </div>
            <p className="text-xs text-neutral-300 italic leading-relaxed">
              "Late-night food orders correlated with regret on 4 of 6 nights. Curbing this frees up ₹4,200/mo into your lending pool."
            </p>
            <div className="pt-1 flex items-center justify-between text-[10px] text-neutral-400 font-mono">
              <span>Confidence: 98.4%</span>
              <span className="text-[#CCFF00]">Autonomous</span>
            </div>
          </div>
        </div>

        {/* Card 3: Multi-Payer Splitting */}
        <div className="lg:col-span-5 bg-white text-[#121316] rounded-bl-[48px] rounded-br-[28px] rounded-tl-[28px] rounded-tr-[48px] p-7 sm:p-9 shadow-xl relative overflow-hidden flex flex-col justify-between border border-neutral-200/90 transition-all hover:shadow-2xl hover:scale-[1.01] reveal-on-scroll">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#121316] text-[#CCFF00] flex items-center justify-center shadow-md">
                <Users className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-[#F4F5F7] border border-neutral-300 px-3 py-1 rounded-full text-neutral-700">
                TRIP & EXPENSE SPLIT
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-[#121316] mb-2">
              Multi-Payer Splitting
            </h3>
            <p className="text-neutral-600 text-sm leading-relaxed mb-6">
              Perfect for trips, roommates, and concerts. Split evenly or enter custom proportional balances with one-tap UPI settlement.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#F4F5F7] border border-neutral-200/80 space-y-2.5">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-neutral-600">Weekend Getaway Trip</span>
              <span className="text-[#121316] font-mono">₹14,500 total</span>
            </div>
            <div className="flex items-center justify-between pt-1 text-xs">
              <span className="font-semibold text-emerald-700">You'll receive: ₹2,300</span>
              <span className="font-semibold text-rose-600">You owe: ₹5,200</span>
            </div>
            <div className="w-full h-2 bg-neutral-300 rounded-full overflow-hidden flex">
              <div className="w-[30%] bg-emerald-500 h-full" />
              <div className="w-[70%] bg-rose-500 h-full" />
            </div>
          </div>
        </div>

        {/* Card 4: Zero-Knowledge Vault */}
        <div className="lg:col-span-7 bg-[#B8C4B4] text-[#121316] rounded-br-[48px] rounded-bl-[28px] rounded-tr-[48px] rounded-tl-[28px] p-7 sm:p-9 shadow-xl relative overflow-hidden flex flex-col justify-between border border-[#A4B3A0] transition-all hover:shadow-2xl hover:scale-[1.01] reveal-on-scroll">
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-md">
                  <Lock className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#121316] bg-black/10 px-3 py-1 rounded-full border border-black/15">
                  AES-256 Vault
                </span>
              </div>
              <span className="text-xs font-mono font-extrabold uppercase tracking-widest bg-[#121316] text-[#CCFF00] px-3 py-1 rounded-full shadow-sm">
                SOVEREIGN PRIVACY
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-black text-[#121316] mb-2 tracking-tight">
              Zero-Knowledge Vault
            </h3>
            <p className="text-neutral-800 text-sm leading-relaxed max-w-lg font-medium mb-6">
              On-device encrypted local storage with secure passcode protection. Your loans, contacts, and personal wealth statements never leave your hardware.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-[#121316] text-white flex items-center gap-2.5 shadow-sm">
              <Lock className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-xs font-semibold">Passcode Auto-Lock</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#121316] text-white flex items-center gap-2.5 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-xs font-semibold">Zero Telemetry</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#121316] text-white flex items-center gap-2.5 shadow-sm">
              <Smartphone className="w-4 h-4 text-[#CCFF00]" />
              <span className="text-xs font-semibold">Offline First</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
