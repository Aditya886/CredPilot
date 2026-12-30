import React from 'react';
import { AppDownloadSection } from '../components/AppDownloadSection';
import { BentoGridFeatures } from '../components/BentoGridFeatures';
import { LendingDashboardDeepDive } from '../components/LendingDashboardDeepDive';
import { PlayStoreButton } from '../components/PlayStoreButton';
import { PricingSection } from '../components/PricingSection';
import { ScreenshotGallery } from '../components/ScreenshotGallery';
import { AppRoute } from '../types';

interface HomeScreenProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => (
  <main className="pt-28 sm:pt-32 px-4 sm:px-8 lg:px-12 w-full max-w-[1400px] mx-auto">
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pb-10">
      <div className="text-center lg:text-left">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08]">
          Your money, your control.
        </h1>
        <p className="text-neutral-600 text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mt-6">
          Track who owes whom, manage loans and EMIs, split trip costs, save towards goals and run your tuition
          centre, all in one Android app.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mt-8">
          <PlayStoreButton />
          <button
            onClick={() => onNavigate('home', 'features')}
            className="px-6 py-4 rounded-2xl border border-neutral-300 bg-white font-bold hover:bg-neutral-100 transition-colors"
          >
            See the features
          </button>
        </div>
      </div>
      <div className="flex justify-center gap-4 sm:gap-5">
        <img
          src="/screens/lending.webp"
          alt="CredPilot Finance Center with total lent, outstanding amount and recent payments"
          width={720}
          height={1280}
          fetchPriority="high"
          className="w-[46%] max-w-[290px] h-auto rounded-3xl border border-neutral-200"
        />
        <img
          src="/screens/tuition.webp"
          alt="CredPilot Tuition Center with fees collected and pending"
          width={720}
          height={1280}
          className="w-[46%] max-w-[290px] h-auto rounded-3xl border border-neutral-200 mt-10"
        />
      </div>
    </section>

    <BentoGridFeatures />
    <ScreenshotGallery />
    <LendingDashboardDeepDive />
    <PricingSection />
    <AppDownloadSection />
  </main>
);
