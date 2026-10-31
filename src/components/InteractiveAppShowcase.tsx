import React, { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  Bell,
  Calculator,
  Calendar,
  ChevronRight,
  Lock,
  Plus,
  Scale,
  Scan,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';

export const InteractiveAppShowcase: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<'home' | 'debts' | 'lending'>('debts');
  const [activeAction, setActiveAction] = useState<'record' | 'scan' | 'move'>('scan');

  return (
    <div className="relative w-full max-w-[410px] mx-auto select-none">
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#CCFF00]/30 via-emerald-400/10 to-transparent rounded-[52px] blur-2xl opacity-70 pointer-events-none" />

      {/* Screen Selector Tabs */}
      <div className="flex items-center justify-center gap-1.5 p-1.5 mb-4 bg-white/90 backdrop-blur-md rounded-full border border-neutral-300/80 shadow-md">
        <button
          onClick={() => setActiveScreen('home')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeScreen === 'home'
              ? 'bg-[#121316] text-[#CCFF00] shadow-sm'
              : 'text-neutral-600 hover:text-black'
          }`}
        >
          Home Flow
        </button>
        <button
          onClick={() => setActiveScreen('debts')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeScreen === 'debts'
              ? 'bg-[#121316] text-[#CCFF00] shadow-sm'
              : 'text-neutral-600 hover:text-black'
          }`}
        >
          Who Owes Whom
        </button>
        <button
          onClick={() => setActiveScreen('lending')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
            activeScreen === 'lending'
              ? 'bg-[#121316] text-[#CCFF00] shadow-sm'
              : 'text-neutral-600 hover:text-black'
          }`}
        >
          Lent ₹6.85L
        </button>
      </div>

      {/* Smartphone Frame */}
      <div className="relative bg-[#F4F5F7] rounded-[44px] p-5 border-4 border-neutral-300 shadow-2xl shadow-neutral-500/20 text-[#121316] min-h-[640px] flex flex-col justify-between overflow-hidden">
        <div className="w-24 h-4 bg-neutral-900 rounded-full mx-auto mb-3 shadow-inner" />

        {/* SCREEN 1: Home Overview */}
        {activeScreen === 'home' && (
          <div className="animate-fadeIn space-y-4">
            <div className="flex items-center justify-between px-1">
              <div>
                <div className="text-[11px] font-medium text-neutral-500">Saturday, 26 September</div>
                <h3 className="text-xl font-black text-[#121316] tracking-tight">Hi, Aarav</h3>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-200 shadow-sm text-xs font-semibold text-neutral-800">
                  <TrendingUp className="w-3.5 h-3.5 text-[#121316]" /> Insights
                </button>
                <div className="w-8 h-8 rounded-full bg-white border border-neutral-200 flex items-center justify-center text-neutral-700 shadow-sm">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#121316] text-[#CCFF00] font-black text-xs flex items-center justify-center shadow-sm">
                  A
                </div>
              </div>
            </div>

            <div className="relative bg-[#121316] text-white rounded-[32px] p-6 shadow-xl shadow-black/25">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400 font-semibold">
                  THIS MONTH, KEPT
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#CCFF00] text-black">
                  +14%
                </span>
              </div>
              <div className="text-4xl font-black tracking-tight text-white mb-1">₹34,818</div>
              <div className="text-xs text-neutral-400 font-medium mb-6">₹1,00,000 in · ₹65,182 out</div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <button onClick={() => setActiveAction('record')} className="flex flex-col items-center cursor-pointer">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      activeAction === 'record' ? 'bg-[#CCFF00] text-black scale-105 shadow-md' : 'bg-[#24262B] text-white'
                    }`}
                  >
                    <Plus className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <span className="text-[11px] font-semibold text-neutral-300 mt-1.5">Record</span>
                </button>

                <button onClick={() => setActiveAction('scan')} className="flex flex-col items-center cursor-pointer">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      activeAction === 'scan' ? 'bg-[#CCFF00] text-black scale-105 shadow-lg shadow-[#CCFF00]/40' : 'bg-[#24262B] text-white'
                    }`}
                  >
                    <Scan className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <span className="text-[11px] font-semibold text-neutral-200 mt-1.5">Scan</span>
                </button>

                <button onClick={() => setActiveAction('move')} className="flex flex-col items-center cursor-pointer">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      activeAction === 'move' ? 'bg-[#CCFF00] text-black scale-105 shadow-md' : 'bg-[#24262B] text-white'
                    }`}
                  >
                    <ArrowLeftRight className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <span className="text-[11px] font-semibold text-neutral-300 mt-1.5">Move</span>
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-neutral-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#CCFF00] flex items-center justify-center text-black flex-shrink-0">
                  <Sparkles className="w-4 h-4 fill-black" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#121316]">Quiet observation</div>
                  <div className="text-[11px] text-neutral-500">Late-night orders → regret on 4 of 6 nights</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400" />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="bg-white rounded-2xl p-3 border border-neutral-200 shadow-sm">
                <span className="text-[9px] font-mono uppercase text-neutral-400">BANK</span>
                <div className="text-xs font-bold text-neutral-800">HDFC</div>
                <div className="text-sm font-black text-[#121316]">₹2,10,881</div>
              </div>
              <div className="bg-white rounded-2xl p-3 border border-neutral-200 shadow-sm">
                <span className="text-[9px] font-mono uppercase text-neutral-400">CREDIT</span>
                <div className="text-xs font-bold text-neutral-800">Axis Card</div>
                <div className="text-sm font-black text-rose-600">-₹7,767</div>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 2: Who Owes Whom */}
        {activeScreen === 'debts' && (
          <div className="animate-fadeIn space-y-3.5">
            <div className="flex items-start justify-between px-1">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-neutral-400">DEBTS</span>
                <h3 className="text-2xl font-black text-[#121316] leading-tight">
                  Who owes<br />whom.
                </h3>
              </div>
              <div className="flex items-center bg-white p-1 rounded-full border border-neutral-200 text-[11px] font-semibold">
                <span className="px-2.5 py-1 rounded-full bg-[#121316] text-white">Home</span>
                <span className="px-2.5 py-1 text-neutral-500">People</span>
                <span className="px-2.5 py-1 text-neutral-500">Activity</span>
              </div>
            </div>

            <div className="bg-[#121316] text-white rounded-[28px] p-5 shadow-lg">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-neutral-400">OVERALL</span>
              <div className="text-3xl font-black tracking-tight text-white mt-1">
                You owe <span className="text-[#CCFF00]">₹2,900</span>
              </div>
              <div className="text-[11px] text-neutral-400 mt-1">1 to receive · 2 to pay</div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl p-4 border border-neutral-200/90 shadow-sm">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">YOU'LL RECEIVE</span>
                <div className="text-xl font-black text-emerald-600 mt-1">₹2,300</div>
                <div className="text-[10px] text-neutral-500 mt-0.5">1 person</div>
              </div>

              <div className="bg-white rounded-2xl p-4 border border-neutral-200/90 shadow-sm">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-bold">YOU OWE</span>
                <div className="text-xl font-black text-rose-600 mt-1">₹5,200</div>
                <div className="text-[10px] text-neutral-500 mt-0.5">2 people</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-white rounded-2xl p-3 border border-neutral-200/80 shadow-sm flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-800 mb-1.5">
                  <Users className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-neutral-800">Add Person</span>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-neutral-200/80 shadow-sm flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-800 mb-1.5">
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span className="text-[11px] font-bold text-neutral-800">Add Txn</span>
              </div>

              <div className="bg-white rounded-2xl p-3 border border-neutral-200/80 shadow-sm flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-800 mb-1.5">
                  <Scale className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-neutral-800">Settle</span>
              </div>
            </div>

            <div>
              <div className="text-xs font-black text-[#121316] mb-1.5 px-1">Pending Settlements</div>
              <div className="bg-white rounded-2xl p-3 border border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-[#121316] text-white font-bold flex items-center justify-center text-xs">
                    A
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#121316]">Aman</div>
                    <div className="text-[10px] text-neutral-500">17 Aug</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black text-rose-600">-₹2,200</div>
                  <div className="text-[9px] text-neutral-400">you owe</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 3: Total Lent ₹6.85L */}
        {activeScreen === 'lending' && (
          <div className="animate-fadeIn space-y-3.5">
            <div className="bg-[#121316] text-white rounded-[28px] p-5 shadow-lg">
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-neutral-400">TOTAL LENT</span>
              <div className="text-3xl font-black tracking-tight text-white mt-1">₹6,85,000</div>
              <div className="my-3 border-t border-neutral-800" />
              <div className="grid grid-cols-2 gap-2 text-left mb-3">
                <div>
                  <span className="text-[9px] font-mono uppercase text-neutral-400">OUTSTANDING</span>
                  <div className="text-sm font-black text-white">₹5,96,701</div>
                </div>
                <div>
                  <span className="text-[9px] font-mono uppercase text-neutral-400">INTEREST EARNED</span>
                  <div className="text-sm font-black text-white">₹26,915</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-neutral-800 text-neutral-200">Active 2</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#38311B] text-[#E0C068]">Due 6</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#3F1D24] text-[#F87171]">Overdue 4</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-neutral-800 text-neutral-400">Done 1</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div className="bg-[#CCFF00] rounded-2xl p-2.5 flex flex-col items-center justify-center text-black font-extrabold shadow-md cursor-pointer">
                <Plus className="w-5 h-5 stroke-[2.5]" />
                <span className="text-[10px] mt-1">New</span>
              </div>
              <div className="bg-white rounded-2xl p-2.5 border border-neutral-200 flex flex-col items-center justify-center text-neutral-800 font-bold shadow-sm">
                <ArrowUpRight className="w-5 h-5" />
                <span className="text-[10px] mt-1">Payment</span>
              </div>
              <div className="bg-white rounded-2xl p-2.5 border border-neutral-200 flex flex-col items-center justify-center text-neutral-800 font-bold shadow-sm">
                <Users className="w-5 h-5" />
                <span className="text-[10px] mt-1">People</span>
              </div>
              <div className="bg-white rounded-2xl p-2.5 border border-neutral-200 flex flex-col items-center justify-center text-neutral-800 font-bold shadow-sm">
                <Calculator className="w-5 h-5" />
                <span className="text-[10px] mt-1">Calc</span>
              </div>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-bold mb-1.5 px-1">
                NEEDS ATTENTION
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 divide-y divide-neutral-100 overflow-hidden shadow-sm">
                <div className="p-2.5 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#121316]">Ramesh Kumar</span>
                      <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-rose-100 text-rose-600">Overdue</span>
                    </div>
                    <div className="text-[9px] text-neutral-400">Overdue · 2 Sept</div>
                  </div>
                  <div className="text-xs font-black text-rose-600">₹1,44,080</div>
                </div>
                <div className="p-2.5 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#121316]">Priya Sharma</span>
                      <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-rose-100 text-rose-600">Overdue</span>
                    </div>
                    <div className="text-[9px] text-neutral-400">Overdue · 19 Jun</div>
                  </div>
                  <div className="text-xs font-black text-rose-600">₹67,057</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Dock */}
        <div className="mt-4 pt-3 border-t border-neutral-200 flex items-center justify-around text-neutral-500">
          <div className="flex flex-col items-center cursor-pointer text-black">
            <Wallet className="w-4 h-4" />
            <span className="text-[9px] font-bold mt-0.5">Home</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-black">
            <Calendar className="w-4 h-4" />
            <span className="text-[9px] font-medium mt-0.5">Timeline</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#121316] text-[#CCFF00] flex items-center justify-center shadow-md">
            <Plus className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-black">
            <Users className="w-4 h-4" />
            <span className="text-[9px] font-medium mt-0.5">Debts</span>
          </div>
          <div className="flex flex-col items-center cursor-pointer hover:text-black">
            <Lock className="w-4 h-4" />
            <span className="text-[9px] font-medium mt-0.5">Vault</span>
          </div>
        </div>
      </div>
    </div>
  );
};
