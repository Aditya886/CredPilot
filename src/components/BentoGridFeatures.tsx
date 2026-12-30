import React from 'react';
import { Bell, GraduationCap, HandCoins, LayoutGrid, Landmark, PieChart, Plane, Target, Users } from 'lucide-react';

const MAIN = [
  {
    icon: Users,
    title: 'Debts Ledger',
    text: 'Record money you give and take for each person. See what you will receive, what you owe and what is settled.',
    className: 'bg-white border-neutral-200',
    iconClass: 'bg-[#121316] text-[#CCFF00]',
    textClass: 'text-neutral-600',
  },
  {
    icon: HandCoins,
    title: 'Finance & Lending',
    text: 'Manage borrowers and loans with simple, compound or reducing interest. Track payments, outstanding amounts and interest earned.',
    className: 'bg-[#121316] text-white border-[#121316]',
    iconClass: 'bg-[#CCFF00] text-black',
    textClass: 'text-neutral-300',
  },
  {
    icon: GraduationCap,
    title: 'Tuition Center',
    text: 'Keep students, batches, attendance and fees together. Know which fees are collected, pending or overdue.',
    className: 'bg-[#B8C4B4] border-[#A4B3A0]',
    iconClass: 'bg-white text-black',
    textClass: 'text-neutral-800',
  },
];

const MORE = [
  { icon: Plane, title: 'Plans & Trips', text: 'Set a budget, add people, record who paid and see who owes whom.' },
  { icon: Landmark, title: 'EMI & Loans', text: 'Track your own loans, monthly EMIs, paid instalments and remaining balance.' },
  { icon: Target, title: 'Savings & Goals', text: 'Set a target, add contributions and follow your progress.' },
  { icon: PieChart, title: 'Insights', text: 'View overall profit and loss, with a breakdown for each section.' },
  { icon: Bell, title: 'Due-date alerts', text: 'Get notified about upcoming EMIs, loan payments, debts and tuition fees.' },
  { icon: LayoutGrid, title: 'Home screen widgets', text: 'Check your key numbers without opening the app.' },
];

export const BentoGridFeatures: React.FC = () => (
  <section id="features" className="py-16 sm:py-24">
    <div className="max-w-2xl mb-10 reveal-on-scroll">
      <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Three modes, one app</h2>
      <p className="text-neutral-600 text-base mt-3">
        Choose Local Use, Finance &amp; Loans or Tuition Center when you sign up. Each mode shows the tools you need.
      </p>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {MAIN.map(({ icon: Icon, title, text, className, iconClass, textClass }) => (
        <article key={title} className={`rounded-[32px] border p-7 sm:p-8 reveal-on-scroll ${className}`}>
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconClass}`}>
            <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-black tracking-tight mt-10">{title}</h3>
          <p className={`text-base leading-relaxed mt-2 ${textClass}`}>{text}</p>
        </article>
      ))}
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 mt-12">
      {MORE.map(({ icon: Icon, title, text }) => (
        <article key={title} className="flex gap-4 reveal-on-scroll">
          <Icon className="w-6 h-6 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-extrabold">{title}</h3>
            <p className="text-neutral-600 text-base leading-relaxed mt-1">{text}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);
