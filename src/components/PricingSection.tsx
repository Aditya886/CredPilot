import React from 'react';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Free',
    price: '₹0',
    period: '',
    className: 'bg-white border-neutral-200',
    items: [
      '100 entries in each section',
      'Watch 5 ads to raise the limit to 500 for good',
      'One app mode, chosen at sign-up',
      'Watch 10 ads to unlock one more mode for good',
    ],
  },
  {
    name: 'Pro',
    price: '₹99',
    period: 'per year',
    className: 'bg-[#121316] text-white border-[#121316]',
    items: ['Unlimited entries', 'All three app modes', 'Delete records whenever you need to', 'No need to watch ads'],
  },
];

export const PricingSection: React.FC = () => (
  <section id="pricing" className="py-16 sm:py-24">
    <div className="max-w-2xl mb-10 reveal-on-scroll">
      <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Start free, upgrade if you need more</h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      {PLANS.map((plan) => (
        <article key={plan.name} className={`rounded-[32px] border p-7 sm:p-9 reveal-on-scroll ${plan.className}`}>
          <h3 className="text-xl font-extrabold">CredPilot {plan.name}</h3>
          <p className="mt-3">
            <span className="text-5xl font-black tracking-tight">{plan.price}</span>
            {plan.period && <span className="ml-2 text-neutral-400">{plan.period}</span>}
          </p>
          <ul className="mt-7 space-y-3.5">
            {plan.items.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className={`w-5 h-5 mt-0.5 shrink-0 ${plan.name === 'Pro' ? 'text-[#CCFF00]' : ''}`} />
                {item}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
    <p className="text-sm text-neutral-600 mt-5">
      Pro is a yearly subscription bought through Google Play. The price shown in Google Play at checkout is final.
    </p>
  </section>
);
