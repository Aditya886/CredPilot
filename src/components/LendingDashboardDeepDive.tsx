import React, { useState } from 'react';

type InterestType = 'simple' | 'compound' | 'reducing';

const TYPES: { id: InterestType; label: string; note: string }[] = [
  { id: 'simple', label: 'Simple', note: 'Interest is charged on the original amount only.' },
  { id: 'compound', label: 'Compound', note: 'Interest is added to the balance every month.' },
  { id: 'reducing', label: 'Reducing', note: 'Equal monthly instalments, with interest on the remaining balance.' },
];

const rupees = (value: number) => `₹${Math.round(value).toLocaleString('en-IN')}`;

function calculateTotal(type: InterestType, principal: number, yearlyRate: number, months: number) {
  const monthlyRate = yearlyRate / 100 / 12;
  if (type === 'simple') return principal * (1 + monthlyRate * months);
  const growth = Math.pow(1 + monthlyRate, months);
  if (type === 'compound') return principal * growth;
  return ((principal * monthlyRate * growth) / (growth - 1)) * months;
}

interface SliderProps {
  id: string;
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

const Slider: React.FC<SliderProps> = ({ id, label, display, onChange, ...range }) => (
  <div>
    <div className="flex justify-between items-baseline mb-3">
      <label htmlFor={id} className="text-base font-semibold text-neutral-700">{label}</label>
      <output htmlFor={id} className="text-xl font-black tabular-nums">{display}</output>
    </div>
    <input
      id={id}
      type="range"
      {...range}
      onChange={(event) => onChange(Number(event.target.value))}
      className="w-full h-2.5 bg-neutral-300 rounded-lg appearance-none cursor-pointer accent-[#121316]"
    />
  </div>
);

export const LendingDashboardDeepDive: React.FC = () => {
  const [principal, setPrincipal] = useState(100000);
  const [months, setMonths] = useState(12);
  const [rate, setRate] = useState(12);
  const [type, setType] = useState<InterestType>('simple');

  const total = calculateTotal(type, principal, rate, months);
  const interest = total - principal;
  const principalShare = (principal / total) * 100;

  return (
    <section id="lending" className="py-16 sm:py-24">
      <div className="max-w-2xl mb-10 reveal-on-scroll">
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Know the interest before you lend</h2>
        <p className="text-neutral-600 text-base mt-3">
          Try a quick version here. The app also supports daily and monthly rates and other compounding periods.
        </p>
      </div>

      <div className="rounded-[32px] bg-white border border-neutral-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10 reveal-on-scroll">
        <div className="space-y-8">
          <Slider id="principal" label="Loan amount" display={rupees(principal)} min={10000} max={1000000} step={5000} value={principal} onChange={setPrincipal} />
          <Slider id="rate" label="Interest per year" display={`${rate}%`} min={1} max={36} step={0.5} value={rate} onChange={setRate} />
          <Slider id="months" label="Duration" display={`${months} ${months === 1 ? 'month' : 'months'}`} min={1} max={60} step={1} value={months} onChange={setMonths} />
          <div>
            <div className="grid grid-cols-3 gap-2" role="group" aria-label="Interest type">
              {TYPES.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => setType(id)}
                  aria-pressed={type === id}
                  className={`py-3 rounded-2xl border text-sm font-bold transition-colors ${
                    type === id
                      ? 'bg-[#121316] text-[#CCFF00] border-[#121316]'
                      : 'bg-[#F4F5F7] text-neutral-700 border-neutral-200 hover:text-black'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-sm text-neutral-600 mt-3">{TYPES.find((item) => item.id === type)?.note}</p>
          </div>
        </div>

        <div className="rounded-3xl bg-[#121316] text-white p-6 sm:p-8 flex flex-col justify-between gap-8">
          <div>
            <div className="text-neutral-400">Total payable</div>
            <div className="text-4xl sm:text-5xl font-black text-[#CCFF00] mt-2 tabular-nums">{rupees(total)}</div>
          </div>
          <div>
            <div className="w-full h-3 rounded-full overflow-hidden bg-[#CCFF00]">
              <div style={{ width: `${principalShare}%` }} className="h-full bg-neutral-500" />
            </div>
            <dl className="mt-5 space-y-3 tabular-nums">
              <div className="flex justify-between"><dt className="text-neutral-400">Principal</dt><dd className="font-bold">{rupees(principal)}</dd></div>
              <div className="flex justify-between"><dt className="text-neutral-400">Interest</dt><dd className="font-bold">{rupees(interest)}</dd></div>
              {type === 'reducing' && (
                <div className="flex justify-between"><dt className="text-neutral-400">Monthly instalment</dt><dd className="font-bold">{rupees(total / months)}</dd></div>
              )}
            </dl>
          </div>
          <p className="text-sm text-neutral-400">Estimate only. Actual amounts depend on your loan terms.</p>
        </div>
      </div>
    </section>
  );
};
