import React from 'react';

const SCREENS = [
  { file: 'lending', alt: 'Finance Center showing total lent, outstanding amount, interest earned and recent payments' },
  { file: 'trips', alt: 'Plans and Trips showing budgets, money spent and money left' },
  { file: 'tuition', alt: 'Tuition Center showing fees collected, pending fees and upcoming dues' },
  { file: 'calculator', alt: 'Interest calculator with simple, compound and reducing options' },
  { file: 'insights', alt: 'Financial Insights showing overall profit and loss for each section' },
];

export const ScreenshotGallery: React.FC = () => (
  <section id="screens" className="py-16 sm:py-24">
    <div className="max-w-2xl mb-10 reveal-on-scroll">
      <h2 className="text-3xl sm:text-5xl font-black tracking-tight">See the app</h2>
      <p className="text-neutral-600 text-base mt-3">Real screens from CredPilot on Android.</p>
    </div>
    <div className="grid grid-flow-col auto-cols-[68%] sm:auto-cols-[38%] lg:grid-flow-row lg:grid-cols-5 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-proximity pb-3">
      {SCREENS.map(({ file, alt }) => (
        <img
          key={file}
          src={`/screens/${file}.webp`}
          alt={alt}
          width={720}
          height={1280}
          loading="lazy"
          decoding="async"
          className="w-full h-auto rounded-3xl border border-neutral-200 snap-start"
        />
      ))}
    </div>
  </section>
);
