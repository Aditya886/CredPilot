import React from 'react';
import { PlayStoreButton } from './PlayStoreButton';

export const AppDownloadSection: React.FC = () => (
  <section id="download" className="py-16 sm:py-24">
    <div className="rounded-[36px] bg-[#121316] text-white p-8 sm:p-14 flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left reveal-on-scroll">
      <div>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">Get CredPilot for Android</h2>
        <p className="text-neutral-300 text-base sm:text-lg mt-4 mb-8 max-w-xl">
          Free to download. Works on Android 7.0 and newer.
        </p>
        <PlayStoreButton variant="neon" />
      </div>
      <div className="hidden sm:block shrink-0 bg-white text-[#121316] rounded-3xl p-5 text-center">
        <img src="/play-qr.svg" alt="QR code that opens CredPilot on Google Play" width={184} height={184} loading="lazy" />
        <p className="text-sm font-bold mt-2">Scan to open Google Play</p>
      </div>
    </div>
  </section>
);
