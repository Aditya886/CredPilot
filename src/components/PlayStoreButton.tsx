import React from 'react';
import { Play } from 'lucide-react';
import { PLAY_STORE_URL } from '../config';

export const PlayStoreButton: React.FC<{ variant?: 'dark' | 'neon' }> = ({ variant = 'dark' }) => (
  <a
    href={PLAY_STORE_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-2xl font-extrabold shadow-lg transition-colors ${
      variant === 'neon'
        ? 'bg-[#CCFF00] text-black hover:bg-[#b8e600]'
        : 'bg-[#121316] text-[#CCFF00] hover:bg-black'
    }`}
  >
    <Play className="w-5 h-5 fill-current" />
    <span className="text-left leading-none">
      <span className="block text-[10px] uppercase tracking-wider opacity-80">Get it on</span>
      <span className="block text-base font-black mt-1">Google Play</span>
    </span>
  </a>
);
