import React, { useState, useMemo } from 'react';
import { Calendar, CheckCircle2, FileText } from 'lucide-react';

export const LendingDashboardDeepDive: React.FC = () => {
  const [loanAmount, setLoanAmount] = useState(685000);
  const [termMonths, setTermMonths] = useState(12);
  const [interestRate, setInterestRate] = useState(14);
  const [interestType, setInterestType] = useState<'reducing' | 'fixed'>('reducing');
  const [frequency, setFrequency] = useState<'daily' | 'monthly' | 'yearly'>('monthly');
  const [exportNotice, setExportNotice] = useState(false);

  const calculatedValues = useMemo(() => {
    const P = Number(loanAmount);
    const annualR = Number(interestRate) / 100;
    const n = Number(termMonths);

    let monthlyInstallment = 0;
    let totalInterest = 0;
    let totalPayment = 0;

    if (interestType === 'fixed') {
      totalInterest = P * annualR * (n / 12);
      totalPayment = P + totalInterest;
      monthlyInstallment = totalPayment / n;
    } else {
      const r = annualR / 12;
      if (r === 0) {
        monthlyInstallment = P / n;
        totalPayment = P;
        totalInterest = 0;
      } else {
        monthlyInstallment = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        totalPayment = monthlyInstallment * n;
        totalInterest = totalPayment - P;
      }
    }

    const principalPercent = Math.round((P / totalPayment) * 100) || 80;
    const interestPercent = 100 - principalPercent;

    return {
      monthlyInstallment: Math.round(monthlyInstallment),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principalPercent,
      interestPercent,
    };
  }, [loanAmount, termMonths, interestRate, interestType]);

  const handleExport = () => {
    setExportNotice(true);
    setTimeout(() => setExportNotice(false), 4000);
  };

  return (
    <section id="lending" className="py-20 sm:py-28 relative z-10">
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-14 reveal-on-scroll">
          <span className="text-xs font-bold uppercase tracking-widest text-[#121316] bg-[#CCFF00] px-3.5 py-1.5 rounded-full shadow-sm">
            Lending, mathematically perfected
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-[#121316] mt-4 tracking-tight">
            The Smart Loan Engine.
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base mt-3">
            Configure Daily, Monthly, or Yearly terms with transparent Fixed vs. Reducing balance schedules. Auto-calculates your exact interest yields.
          </p>
        </div>

        <div className="rounded-[36px] bg-white border border-neutral-200/90 p-6 sm:p-10 shadow-xl shadow-neutral-300/40 reveal-on-scroll">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-6">
              
              <div className="p-4 rounded-2xl bg-[#F4F5F7] border border-neutral-200/80">
                <div className="flex justify-between items-baseline mb-2">
                  <label className="text-xs font-bold text-neutral-600 uppercase tracking-wider">Loan Principal</label>
                  <span className="text-2xl font-black font-mono text-[#121316]">₹{loanAmount.toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="1000000"
                  step="5000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2.5 bg-neutral-300 rounded-lg appearance-none cursor-pointer accent-[#121316]"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1">
                  <span>₹10,000</span>
                  <span>₹5,00,000</span>
                  <span>₹10,00,000</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#F4F5F7] border border-neutral-200/80">
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-bold text-neutral-600 uppercase tracking-wider">Duration</label>
                    <span className="text-sm font-bold text-[#121316] font-mono">{termMonths} Mo</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="36"
                    value={termMonths}
                    onChange={(e) => setTermMonths(Number(e.target.value))}
                    className="w-full h-2 bg-neutral-300 rounded-lg appearance-none cursor-pointer accent-[#121316]"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#F4F5F7] border border-neutral-200/80">
                  <div className="flex justify-between items-baseline mb-2">
                    <label className="text-xs font-bold text-neutral-600 uppercase tracking-wider">Annual Interest</label>
                    <span className="text-sm font-bold text-[#121316] font-mono">{interestRate}% APY</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    step="0.5"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full h-2 bg-neutral-300 rounded-lg appearance-none cursor-pointer accent-[#121316]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider block mb-2">
                  Calculation Model
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setInterestType('reducing')}
                    className={`py-3 px-4 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                      interestType === 'reducing'
                        ? 'bg-[#121316] text-[#CCFF00] border-[#121316] shadow-md'
                        : 'bg-[#F4F5F7] text-neutral-600 border-neutral-200 hover:text-black'
                    }`}
                  >
                    Reducing Balance
                  </button>
                  <button
                    onClick={() => setInterestType('fixed')}
                    className={`py-3 px-4 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                      interestType === 'fixed'
                        ? 'bg-[#121316] text-[#CCFF00] border-[#121316] shadow-md'
                        : 'bg-[#F4F5F7] text-neutral-600 border-neutral-200 hover:text-black'
                    }`}
                  >
                    Fixed / Flat Rate
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-700 uppercase tracking-wider block mb-2">
                  Compounding Cadence
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['daily', 'monthly', 'yearly'] as const).map((cadence) => (
                    <button
                      key={cadence}
                      onClick={() => setFrequency(cadence)}
                      className={`py-2.5 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                        frequency === cadence
                          ? 'border-[#121316] bg-[#121316] text-[#CCFF00]'
                          : 'border-neutral-200 bg-[#F4F5F7] text-neutral-600 hover:text-neutral-900'
                      }`}
                    >
                      {cadence}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleExport}
                  className="w-full py-3.5 rounded-2xl bg-[#CCFF00] hover:bg-[#b8e600] text-black font-extrabold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-[#CCFF00]/25 active:scale-95 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Generate 1-Click PDF Amortization Statement
                </button>
                {exportNotice && (
                  <div className="mt-2 text-xs text-neutral-800 font-semibold flex items-center gap-1.5 p-2 rounded-xl bg-[#CCFF00]/30 border border-[#CCFF00] animate-fadeIn">
                    <CheckCircle2 className="w-3.5 h-3.5" /> PDF Statement Generated! Simulated download for loan ID #CP-9831.
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-3xl bg-[#121316] text-white shadow-lg">
                  <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">Monthly Installment</div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-white mt-1">
                    ₹{calculatedValues.monthlyInstallment.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-neutral-400 mt-1 font-mono">Auto-calculated per {frequency}</div>
                </div>

                <div className="p-5 rounded-3xl bg-[#121316] text-white shadow-lg">
                  <div className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider">Total Interest Earned</div>
                  <div className="text-2xl sm:text-3xl font-black font-mono text-[#CCFF00] mt-1">
                    +₹{calculatedValues.totalInterest.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-[#CCFF00] font-mono mt-1">
                    Net ROI: +{((calculatedValues.totalInterest / loanAmount) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[#F4F5F7] border border-neutral-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-neutral-800">Principal vs. Interest Distribution</span>
                  <span className="text-xs font-mono font-bold text-neutral-600">Total: ₹{calculatedValues.totalPayment.toLocaleString('en-IN')}</span>
                </div>

                <div className="w-full h-4 bg-neutral-300 rounded-full overflow-hidden flex">
                  <div
                    style={{ width: `${calculatedValues.principalPercent}%` }}
                    className="bg-[#121316] h-full transition-all duration-300"
                  />
                  <div
                    style={{ width: `${calculatedValues.interestPercent}%` }}
                    className="bg-[#CCFF00] h-full transition-all duration-300"
                  />
                </div>

                <div className="flex justify-between items-center text-xs mt-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#121316]" />
                    <span className="text-neutral-600">
                      Principal: <b className="text-black font-mono">₹{loanAmount.toLocaleString('en-IN')} ({calculatedValues.principalPercent}%)</b>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00]" />
                    <span className="text-neutral-600">
                      Interest: <b className="text-[#121316] font-mono">₹{calculatedValues.totalInterest.toLocaleString('en-IN')} ({calculatedValues.interestPercent}%)</b>
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-3xl bg-[#F4F5F7] border border-neutral-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-neutral-800 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-black" />
                    Installment Payment Calendar Preview
                  </span>
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="flex items-center gap-1 text-black font-bold">
                      <span className="w-2.5 h-2.5 rounded bg-[#CCFF00] border border-black" /> Paid
                    </span>
                    <span className="flex items-center gap-1 text-neutral-500 font-medium">
                      <span className="w-2.5 h-2.5 rounded bg-neutral-300" /> Upcoming
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 pt-1">
                  {Array.from({ length: 12 }).map((_, idx) => {
                    const isPaid = idx < 6;
                    return (
                      <div
                        key={idx}
                        className={`h-11 rounded-xl border flex flex-col items-center justify-center p-1 transition-all ${
                          isPaid
                            ? 'bg-[#CCFF00] border-black text-black font-bold'
                            : 'bg-white border-neutral-300 text-neutral-400'
                        }`}
                      >
                        <span className="text-[9px] font-mono font-bold leading-none">M{idx + 1}</span>
                        <span className="text-[8px] mt-1 font-mono">{isPaid ? '✓ Paid' : 'Due'}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
