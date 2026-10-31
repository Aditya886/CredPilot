import React, { useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  HelpCircle,
  Info,
  Lock,
  Mail,
  RefreshCw,
  Shield,
  Trash2,
  UserCheck,
  UserX,
} from 'lucide-react';
import { AppRoute } from '../types';
import { LegalNavbar } from '../components/LegalNavbar';
import { LegalFooter } from '../components/LegalFooter';

interface DeleteAccountScreenProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const DeleteAccountScreen: React.FC<DeleteAccountScreenProps> = ({ onNavigate }) => {
  const [identifier, setIdentifier] = useState('');
  const [reason, setReason] = useState('no-longer-needed');
  const [feedback, setFeedback] = useState('');
  const [acknowledgedDebts, setAcknowledgedDebts] = useState(false);
  const [acknowledgedBackup, setAcknowledgedBackup] = useState(false);
  const [confirmInput, setConfirmInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);
  const [downloadSimulated, setDownloadSimulated] = useState(false);

  const isFormValid =
    identifier.trim().length > 4 &&
    acknowledgedDebts &&
    acknowledgedBackup &&
    confirmInput.trim().toUpperCase() === 'DELETE';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const randomTicket = `CP-DEL-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedTicket(randomTicket);
      setIsSubmitting(false);
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }, 1200);
  };

  const handleSimulateDownload = () => {
    setDownloadSimulated(true);
    const dummyData = {
      app: 'CredPilot',
      version: '2.6',
      exportDate: new Date().toISOString(),
      account: identifier || 'user@credpilot.local',
      summary: 'Data Archive Export: All loans, amortizations, split ledgers, and contact aliases.',
      sampleLendingVolume: '₹6,85,000',
      activeBorrowers: 2,
    };
    const blob = new Blob([JSON.stringify(dummyData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `credpilot_archive_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setTimeout(() => setDownloadSimulated(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#121316] font-sans flex flex-col justify-between">
      {/* Complete Dedicated Top Navigation */}
      <LegalNavbar
        currentRoute="delete-account"
        onNavigate={onNavigate}
        title="Account Deletion"
        badgeText="Data Safety Portal"
        badgeColor="rose"
      />

      {/* Screen Body */}
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-8 lg:px-12 max-w-5xl mx-auto w-full">
        {/* Breadcrumb Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pt-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-black transition-colors flex items-center gap-1 cursor-pointer font-bold text-neutral-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
            </button>
            <span>/</span>
            <span className="text-neutral-400">Account Safety</span>
            <span>/</span>
            <span className="text-rose-600 font-extrabold">Delete Account Portal</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate('privacy')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-neutral-800 hover:border-black transition-all shadow-sm cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5" /> Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('terms')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-neutral-800 hover:border-black transition-all shadow-sm cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="rounded-[36px] bg-[#121316] text-white p-8 sm:p-12 mb-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500 text-white font-mono text-xs font-bold uppercase tracking-wider">
              <Trash2 className="w-3.5 h-3.5" /> Complete Account Deletion Screen
            </div>

            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              Delete CredPilot Account
            </h1>

            <p className="text-neutral-300 text-sm leading-relaxed">
              In compliance with Apple App Store Guideline 5.1.1(v) and Google Play Store policies, you can request the permanent erasure of your CredPilot cloud account, synchronization tokens, and stored records at any time.
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400 pt-1">
              <Shield className="w-3.5 h-3.5 text-[#CCFF00]" />
              <span>Encrypted verification with 14-day safety recovery buffer</span>
            </div>
          </div>
        </div>

        {submittedTicket ? (
          /* SUCCESS CONFIRMATION STATE */
          <div className="rounded-[36px] bg-white border-2 border-emerald-500/40 p-8 sm:p-12 shadow-xl animate-fadeIn space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Request Logged Successfully
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#121316] tracking-tight">
                Account Deletion Scheduled
              </h2>
              <p className="text-sm text-neutral-600 max-w-md mx-auto">
                Your deletion ticket has been recorded. All cloud-synchronized ledgers and account identifiers for <strong className="text-black font-mono">{identifier}</strong> will be permanently wiped.
              </p>
            </div>

            <div className="max-w-md mx-auto p-4 rounded-2xl bg-[#F4F5F7] border border-neutral-300 text-left font-mono text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-neutral-500">Ticket Reference:</span>
                <span className="font-bold text-black">{submittedTicket}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Scheduled Purge Date:</span>
                <span className="font-bold text-rose-600">
                  {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Status:</span>
                <span className="font-bold text-amber-600">14-Day Grace Period</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 text-left max-w-md mx-auto leading-relaxed">
              <strong>Changed your mind?</strong> If you made this request in error, you may cancel it within 14 calendar days by emailing <a href="mailto:privacy@credpilot.com" className="font-bold underline">privacy@credpilot.com</a> quoting ticket <strong>{submittedTicket}</strong>.
            </div>

            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={() => onNavigate('home')}
                className="px-6 py-3 rounded-2xl bg-[#121316] text-[#CCFF00] font-bold text-xs uppercase tracking-wider hover:bg-black transition-colors cursor-pointer"
              >
                Return to Homepage
              </button>
              <button
                onClick={() => {
                  setSubmittedTicket(null);
                  setConfirmInput('');
                  setAcknowledgedDebts(false);
                  setAcknowledgedBackup(false);
                }}
                className="px-6 py-3 rounded-2xl bg-white border border-neutral-300 text-neutral-700 font-bold text-xs hover:bg-neutral-100 transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          </div>
        ) : (
          /* DELETION WORKFLOW FORM */
          <div className="space-y-10">
            {/* Important Distinction Banner: Cloud vs Local */}
            <div className="p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2 border-b md:border-b-0 md:border-r border-neutral-200 pb-4 md:pb-0 md:pr-4">
                <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase text-neutral-800">
                  <Info className="w-4 h-4 text-blue-600" /> Option A: Local Device Reset
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  If you simply want to start fresh on your phone without losing your cloud sync or deleting your profile, use <strong>CredPilot App Settings → Vault → Reset Local Database</strong>. This avoids terminating your sync account.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase text-rose-600">
                  <AlertOctagon className="w-4 h-4 text-rose-600" /> Option B: Permanent Cloud Deletion
                </div>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  The form below completely terminates your cloud account, revokes your phone/email authentication, wipes your cloud sync snapshots, and severs all shared split group ties permanently.
                </p>
              </div>
            </div>

            {/* Data Archive Backup Box */}
            <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-sm font-bold text-emerald-950 flex items-center justify-center sm:justify-start gap-1.5">
                  <Download className="w-4 h-4 text-emerald-700" /> Download Your Data Archive Before Deleting
                </h3>
                <p className="text-xs text-emerald-800/80 max-w-lg leading-relaxed">
                  We strongly recommend downloading a structured JSON / CSV copy of your amortization schedules, loan ledgers, and split transaction history.
                </p>
              </div>

              <button
                onClick={handleSimulateDownload}
                className="px-4 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 hover:border-emerald-600 text-xs font-bold transition-all shadow-sm flex-shrink-0 flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {downloadSimulated ? 'Archive Downloaded!' : 'Download Archive'}
              </button>
            </div>

            {/* Interactive Form */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 rounded-[36px] bg-white border border-neutral-200 shadow-xl space-y-8">
              <div className="border-b border-neutral-200 pb-4">
                <h2 className="text-xl font-black text-[#121316]">Account Deletion Request Form</h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Please complete all fields and acknowledge the legal consequences below.
                </p>
              </div>

              {/* Step 1: Identifier */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 uppercase tracking-wider block">
                  1. Registered Email or Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="e.g. soren.k@example.com or +91 98765 43210"
                  required
                  className="w-full bg-[#F4F5F7] border border-neutral-300 rounded-2xl px-4 py-3 text-sm font-mono text-[#121316] placeholder-neutral-400 focus:outline-none focus:border-black focus:bg-white transition-colors"
                />
                <span className="text-[11px] text-neutral-400 block">
                  Must match the identity used during CredPilot cloud authentication.
                </span>
              </div>

              {/* Step 2: Reason */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 uppercase tracking-wider block">
                  2. Reason for Leaving (Optional)
                </label>
                <select
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="w-full bg-[#F4F5F7] border border-neutral-300 rounded-2xl px-4 py-3 text-xs text-[#121316] focus:outline-none focus:border-black focus:bg-white cursor-pointer"
                >
                  <option value="no-longer-needed">No longer need loan or expense tracking</option>
                  <option value="switching-apps">Switching to another platform / spreadsheet</option>
                  <option value="privacy-concern">Privacy or data storage concerns</option>
                  <option value="too-complex">Found the app too complex / feature overload</option>
                  <option value="temporary-break">Taking a temporary break / will re-register later</option>
                  <option value="other">Other reason</option>
                </select>
              </div>

              {/* Step 3: Feedback (optional) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 uppercase tracking-wider block">
                  3. What could we have done better? (Optional)
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={3}
                  placeholder="Tell us what feature was missing or how we can improve..."
                  className="w-full bg-[#F4F5F7] border border-neutral-300 rounded-2xl p-4 text-xs text-[#121316] placeholder-neutral-400 focus:outline-none focus:border-black focus:bg-white resize-none"
                />
              </div>

              {/* Mandatory Acknowledgements */}
              <div className="p-5 rounded-2xl bg-rose-50/60 border border-rose-200 space-y-3.5">
                <div className="text-xs font-bold text-rose-900 uppercase font-mono tracking-wider flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-600" /> Mandatory Acknowledgements
                </div>

                <label className="flex items-start gap-3 text-xs text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acknowledgedDebts}
                    onChange={(e) => setAcknowledgedDebts(e.target.checked)}
                    className="mt-0.5 rounded text-rose-600 focus:ring-rose-500 w-4 h-4 cursor-pointer"
                  />
                  <span>
                    <strong>Independent Real-World Debts:</strong> I understand that deleting my CredPilot account does NOT discharge, forgive, or erase real-world legal money that I owe to borrowers, lenders, or group split members.
                  </span>
                </label>

                <label className="flex items-start gap-3 text-xs text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={acknowledgedBackup}
                    onChange={(e) => setAcknowledgedBackup(e.target.checked)}
                    className="mt-0.5 rounded text-rose-600 focus:ring-rose-500 w-4 h-4 cursor-pointer"
                  />
                  <span>
                    <strong>Irreversible Loss:</strong> I acknowledge that after the 14-day grace period, all my cloud snapshots, loan amortization logs, and calculated balances cannot be restored by CredPilot support.
                  </span>
                </label>
              </div>

              {/* Security Confirmation: Type DELETE */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-800 uppercase tracking-wider block">
                  Type the word <span className="font-mono text-rose-600 font-black">DELETE</span> to confirm:
                </label>
                <input
                  type="text"
                  value={confirmInput}
                  onChange={(e) => setConfirmInput(e.target.value)}
                  placeholder="DELETE"
                  className="w-full sm:w-64 bg-[#F4F5F7] border border-neutral-300 rounded-2xl px-4 py-3 text-sm font-mono tracking-widest text-[#121316] placeholder-neutral-400 focus:outline-none focus:border-rose-600 uppercase"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                    isFormValid && !isSubmitting
                      ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/25 active:scale-95'
                      : 'bg-neutral-300 text-neutral-500 cursor-not-allowed opacity-70'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Submitting Request...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" /> Permanently Request Account Deletion
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Deletion FAQ Section */}
            <div className="p-6 sm:p-10 rounded-[36px] bg-white border border-neutral-200 shadow-sm space-y-6">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-neutral-700" />
                <h3 className="text-lg font-black text-[#121316]">Frequently Asked Questions About Deletion</h3>
              </div>

              <div className="space-y-4 text-xs text-neutral-600 divide-y divide-neutral-100">
                <div className="pt-3 first:pt-0 space-y-1">
                  <div className="font-bold text-neutral-900 text-sm">
                    What happens to group splits where other people are active?
                  </div>
                  <p className="leading-relaxed">
                    Your profile name will be replaced by an anonymized placeholder (e.g. <code>Former Member #402</code>) so that existing shared group calculations do not break for other roommates or trip companions. All your private personal loans and unshared ledgers are permanently purged.
                  </p>
                </div>

                <div className="pt-3 space-y-1">
                  <div className="font-bold text-neutral-900 text-sm">
                    Why is there a 14-day grace period?
                  </div>
                  <p className="leading-relaxed">
                    The 14-day grace period is an industry standard protection against unauthorized or accidental account deletions (such as malware, device theft, or disgruntled third parties). During these 14 days, your cloud sync is immediately suspended, and data is automatically purged on day 15 unless cancelled.
                  </p>
                </div>

                <div className="pt-3 space-y-1">
                  <div className="font-bold text-neutral-900 text-sm">
                    How can I delete local data right now from my phone?
                  </div>
                  <p className="leading-relaxed">
                    Open the CredPilot mobile app, tap the <strong>Vault (Lock)</strong> icon in the bottom dock, select <strong>Data & Storage</strong>, and tap <strong>Wipe Local Database</strong>. This immediately cleans out device storage without waiting.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Support Assistance */}
            <div className="p-6 rounded-3xl bg-[#121316] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#CCFF00] text-black flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Need help or having trouble submitting?</div>
                  <div className="text-[11px] text-neutral-400">Our privacy and support team can process manual deletion requests directly.</div>
                </div>
              </div>
              <a
                href="mailto:privacy@credpilot.com?subject=Manual%20Account%20Deletion%20Request"
                className="px-4 py-2 rounded-xl bg-white text-black font-bold text-xs hover:bg-neutral-200 transition-colors whitespace-nowrap"
              >
                Email Support
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Complete Dedicated Footer */}
      <LegalFooter onNavigate={onNavigate} />
    </div>
  );
};
