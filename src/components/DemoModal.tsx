import React from 'react';
import { Play } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateDownload?: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose, onNavigateDownload }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="bg-[#121316] text-white border border-neutral-800 rounded-[36px] p-6 sm:p-8 max-w-xl w-full relative shadow-2xl animate-fadeIn">
        <button
          onClick={onClose}
          aria-label="Close walkthrough modal"
          className="absolute top-5 right-5 text-neutral-400 hover:text-white p-2 rounded-full hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          ✕
        </button>

        <div className="flex items-center gap-2 mb-4">
          <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] animate-pulse" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#CCFF00]">
            CredPilot Walkthrough
          </span>
        </div>

        <h3 className="text-2xl font-black text-white mb-2">Simplicity meets sovereign control</h3>
        <p className="text-xs text-neutral-400 mb-6">
          See how easy it is to issue an interest-bearing personal loan, split weekend trip expenses, and monitor monthly cash reserves.
        </p>

        <div className="w-full aspect-video rounded-2xl bg-neutral-900 border border-neutral-800 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="w-14 h-14 rounded-full bg-[#CCFF00] text-black flex items-center justify-center shadow-lg shadow-[#CCFF00]/30 cursor-pointer group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 fill-black ml-1" />
          </div>
          <span className="text-xs font-semibold text-neutral-300 mt-3">Watch 60-Second Walkthrough</span>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <a
            href="#download"
            onClick={() => {
              onClose();
              if (onNavigateDownload) onNavigateDownload();
            }}
            className="text-xs text-[#CCFF00] font-bold hover:underline cursor-pointer"
          >
            Jump to App Downloads →
          </a>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#CCFF00] text-black font-extrabold text-xs hover:bg-[#b8e600] transition-colors cursor-pointer"
          >
            Got it, Let's Try Free
          </button>
        </div>
      </div>
    </div>
  );
};
