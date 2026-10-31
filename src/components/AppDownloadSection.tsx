import React, { useState } from 'react';
import { Apple, CheckCircle2, Download, Play, QrCode, ShieldCheck, Star } from 'lucide-react';

interface AppDownloadSectionProps {
  onOpenModal: () => void;
}

export const AppDownloadSection: React.FC<AppDownloadSectionProps> = ({ onOpenModal }) => {
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [linkSent, setLinkSent] = useState(false);

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneOrEmail.trim()) {
      setLinkSent(true);
      setTimeout(() => setLinkSent(false), 5000);
      setPhoneOrEmail('');
    }
  };

  return (
    <section id="download" className="py-20 sm:py-28 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="rounded-[40px] bg-[#121316] text-white p-8 sm:p-14 md:p-16 relative overflow-hidden shadow-2xl reveal-on-scroll">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#CCFF00] text-black">
                <Download className="w-3.5 h-3.5" /> Mobile App Available
              </span>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                Download CredPilot for iOS and Android.
              </h2>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-xl">
                Track personal loans, split group bills with QR codes, and monitor daily liquidity wherever you go with our zero-knowledge biometric mobile app.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onOpenModal}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white text-black font-extrabold text-sm flex items-center justify-center gap-3 hover:bg-neutral-100 transition-all shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Apple className="w-5 h-5 fill-black" />
                  <div className="text-left leading-none">
                    <div className="text-[10px] text-neutral-500 uppercase font-mono">Download on the</div>
                    <div className="text-sm font-black">App Store</div>
                  </div>
                </button>

                <button
                  onClick={onOpenModal}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-[#1D1F24] border border-neutral-700 text-white font-extrabold text-sm flex items-center justify-center gap-3 hover:bg-neutral-800 transition-all shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <div className="text-left leading-none">
                    <div className="text-[10px] text-neutral-400 uppercase font-mono">Get it on</div>
                    <div className="text-sm font-black">Google Play</div>
                  </div>
                </button>
              </div>

              <div className="pt-4 max-w-md mx-auto lg:mx-0">
                <div className="text-xs text-neutral-400 mb-2 font-medium">Or receive a direct download link via SMS:</div>
                <form onSubmit={handleSendLink} className="flex gap-2">
                  <input
                    type="tel"
                    value={phoneOrEmail}
                    onChange={(e) => setPhoneOrEmail(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="bg-[#1D1F24] border border-neutral-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#CCFF00] flex-1 font-mono"
                    required
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#CCFF00] hover:bg-[#b8e600] text-black font-bold text-xs transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Send Link
                  </button>
                </form>
                {linkSent && (
                  <div className="text-xs text-[#CCFF00] mt-2 flex items-center gap-1.5 font-semibold animate-fadeIn">
                    <CheckCircle2 className="w-4 h-4" /> Link sent! Check your messages.
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-3 text-xs text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-[#CCFF00] fill-[#CCFF00]" /> 4.9 Rating (24K+ reviews)
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#CCFF00]" /> AES-256 On-Device
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white text-[#121316] rounded-3xl p-6 sm:p-8 text-center shadow-2xl max-w-xs w-full border border-neutral-200">
                <div className="w-10 h-10 rounded-2xl bg-[#121316] text-[#CCFF00] font-black text-lg flex items-center justify-center mx-auto mb-3">
                  CP
                </div>

                <div className="text-base font-black text-[#121316]">Scan with your phone</div>
                <div className="text-xs text-neutral-500 mt-0.5 mb-4">Point your camera to download CredPilot immediately</div>

                <div className="p-3 bg-[#F4F5F7] rounded-2xl border border-neutral-200 inline-block mb-4 shadow-inner">
                  <div className="w-44 h-44 bg-white p-2 rounded-xl border border-neutral-300 flex flex-col items-center justify-center relative">
                    <QrCode className="w-36 h-36 text-[#121316]" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-lg bg-[#CCFF00] border-2 border-black flex items-center justify-center font-black text-xs text-black shadow-sm">
                        CP
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-[11px] font-mono text-neutral-500">
                  Compatible with iOS 16+ & Android 10+
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
