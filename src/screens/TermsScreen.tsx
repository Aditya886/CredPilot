import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  FileCheck,
  FileText,
  Lock,
  Printer,
  Scale,
  Shield,
  UserX,
} from 'lucide-react';
import { AppRoute } from '../types';
import { LegalNavbar } from '../components/LegalNavbar';
import { LegalFooter } from '../components/LegalFooter';

interface TermsScreenProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const TermsScreen: React.FC<TermsScreenProps> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState('acceptance');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const sections = [
    { id: 'acceptance', title: '1. Acceptance of Terms & Eligibility' },
    { id: 'nature-of-service', title: '2. Nature of CredPilot (Not a Bank/NBFC)' },
    { id: 'p2p-disclaimer', title: '3. Peer Lending & Usury Laws Disclaimer' },
    { id: 'account-security', title: '4. Passcodes, Enclaves & Biometrics' },
    { id: 'acceptable-use', title: '5. Acceptable Use & Prohibited Conduct' },
    { id: 'calculations', title: '6. Mathematical Formulae & Amortization' },
    { id: 'intellectual-prop', title: '7. Intellectual Property & Licenses' },
    { id: 'disclaimer-warranties', title: '8. Disclaimer of Warranties' },
    { id: 'limitation-liability', title: '9. Limitation of Liability' },
    { id: 'dispute-resolution', title: '10. Governing Law & Arbitration' },
    { id: 'termination', title: '11. Termination & Account Deletion' },
    { id: 'contact', title: '12. Legal Inquiries & Notices' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#121316] font-sans flex flex-col justify-between">
      {/* Complete Dedicated Top Navigation */}
      <LegalNavbar
        currentRoute="terms"
        onNavigate={onNavigate}
        title="Terms & Conditions"
        badgeText="Legal Agreement"
        badgeColor="amber"
      />

      {/* Screen Body */}
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 max-w-6xl mx-auto w-full">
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
            <span className="text-neutral-400">Legal Documentation</span>
            <span>/</span>
            <span className="text-[#121316] font-extrabold">Terms & Conditions</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-neutral-800 hover:border-black transition-all shadow-sm cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              onClick={() => onNavigate('privacy')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-neutral-800 hover:border-black transition-all shadow-sm cursor-pointer"
            >
              <FileCheck className="w-3.5 h-3.5" /> Privacy Policy
            </button>
            <button
              onClick={() => onNavigate('delete-account')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all shadow-sm cursor-pointer"
            >
              <UserX className="w-3.5 h-3.5" /> Delete Account
            </button>
          </div>
        </div>

        {/* Hero Banner */}
        <div className="rounded-[36px] bg-[#121316] text-white p-8 sm:p-12 mb-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#CCFF00] text-black font-mono text-xs font-bold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5" /> Complete Legal Screen
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              CredPilot Terms and Conditions
            </h1>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              Please read these Terms carefully before using the CredPilot application, web services, or lending calculations. These terms define the legal rights and responsibilities of both parties.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#CCFF00]" /> Effective Date: October 31, 2026
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#CCFF00]" /> Applicable to iOS, Android & Web
              </span>
            </div>
          </div>
        </div>

        {/* Regulatory Callout Box */}
        <div className="p-6 sm:p-8 rounded-[32px] bg-amber-500/10 border-2 border-amber-500/30 text-neutral-900 mb-12 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-black flex items-center justify-center flex-shrink-0 shadow-md">
              <AlertTriangle className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-black text-[#121316] tracking-tight">
                IMPORTANT REGULATORY NOTICE: CredPilot Is NOT a Financial Institution or Lender
              </h3>
              <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                CredPilot is an informational software calculator and ledger application. CredPilot <strong>DOES NOT</strong> lend money, solicit deposits, underwrite loans, disburse funds, act as an escrow agent, or collect debts. Any loan or credit agreement tracked using CredPilot is solely an independent private contract between the lender and borrower. Users are individually responsible for complying with applicable local money-lending laws, interest caps, and tax declarations.
              </p>
            </div>
          </div>
        </div>

        {/* Content & Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Table of Contents Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 p-6 rounded-3xl bg-white border border-neutral-200 shadow-sm space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400">
                Contract Navigation
              </h3>
              <nav className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-between ${
                      activeSection === section.id
                        ? 'bg-[#121316] text-[#CCFF00] shadow-sm'
                        : 'text-neutral-600 hover:bg-neutral-100 hover:text-black'
                    }`}
                  >
                    <span className="truncate">{section.title}</span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-50 flex-shrink-0" />
                  </button>
                ))}
              </nav>

              <div className="pt-4 border-t border-neutral-200 space-y-2 text-xs">
                <div className="font-bold text-neutral-800">Need account assistance?</div>
                <p className="text-neutral-500 text-[11px] leading-relaxed">
                  If you ever wish to cease using CredPilot and delete all saved records:
                </p>
                <button
                  onClick={() => onNavigate('delete-account')}
                  className="w-full py-2 px-3 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <UserX className="w-3.5 h-3.5 text-rose-600" /> Account Deletion Portal →
                </button>
              </div>
            </div>
          </aside>

          {/* Terms Clauses */}
          <div className="lg:col-span-8 space-y-12 text-sm text-neutral-700 leading-relaxed">
            {/* Section 1 */}
            <section id="acceptance" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  1. Acceptance of Terms & Eligibility
                </h2>
              </div>
              <p>
                By downloading, installing, accessing, or using CredPilot (the "Service" or "Application"), you signify that you have read, understood, and agreed to be bound by these Terms and Conditions ("Terms") and our Privacy Policy.
              </p>
              <p>
                You must be at least <strong>18 years of age</strong> (or the age of legal majority in your jurisdiction) to use CredPilot. By utilizing the platform, you represent and warrant that you possess the legal capacity to enter into a binding agreement.
              </p>
            </section>

            {/* Section 2 */}
            <section id="nature-of-service" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  2. Nature of CredPilot (Informational Ledger Tool)
                </h2>
              </div>
              <p>
                CredPilot Technologies Inc. provides digital calculation software, peer debt bookkeeping, installment schedule visualizers, and group expense split calculators.
              </p>
              <div className="p-4 rounded-2xl bg-white border border-neutral-300 space-y-2">
                <div className="font-bold text-neutral-900 text-xs uppercase font-mono">You acknowledge and agree that:</div>
                <ul className="list-disc list-inside text-xs space-y-1 text-neutral-600">
                  <li>CredPilot is NOT a Non-Banking Financial Company (NBFC), registered bank, or credit institution.</li>
                  <li>CredPilot does NOT guarantee the creditworthiness or repayment intent of any individual counterparty.</li>
                  <li>CredPilot does NOT hold customer funds, maintain deposit accounts, or operate payment settlement escrow.</li>
                </ul>
              </div>
            </section>

            {/* Section 3 */}
            <section id="p2p-disclaimer" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  3. Peer-to-Peer Lending & Usury Laws Disclaimer
                </h2>
              </div>
              <p>
                When using CredPilot's Smart Lending CRM module to simulate or record loans between private individuals:
              </p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong>Local Compliance:</strong> You are solely responsible for ensuring any interest rate, loan term, or agreement complied with applicable moneylending regulations, usury rate caps (e.g., state Money Lenders Acts in India or applicable state usury limits in the US), and statutory licensing thresholds.</li>
                <li><strong>Taxes:</strong> You bear sole responsibility for reporting interest earnings or deductions to the relevant tax authorities (e.g. Income Tax Department, IRS, HMRC). CredPilot does not issue Form 16, 1099-INT, or tax withholding certifications.</li>
                <li><strong>No Debt Recovery:</strong> CredPilot does not participate in debt recovery, dispute mediation, or collections. We strictly provide payment calculation tools and automated courtesy notification drafts.</li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="account-security" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  4. Passcodes, Device Enclaves & Biometrics
                </h2>
              </div>
              <p>
                You are entirely responsible for maintaining the physical and digital security of the device where CredPilot is installed. We strongly urge all users to activate <strong>Biometric Vault Auto-Lock (FaceID / Fingerprint)</strong> within the application settings.
              </p>
              <p>
                CredPilot cannot be held liable for unauthorized access resulting from compromised device passcodes, jailbroken or rooted operating systems, or sharing device access with third parties.
              </p>
            </section>

            {/* Section 5 */}
            <section id="acceptable-use" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  5. Acceptable Use & Prohibited Conduct
                </h2>
              </div>
              <p>
                You agree that you will not use the Service for any unlawful or unauthorized purposes, including but not limited to:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-rose-600 mb-1">Financial Crime & Laundering</div>
                  <p className="text-xs text-neutral-600">
                    Using the ledger or split features to record illegal proceeds, wash funds, or evade anti-money laundering (AML) controls.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-rose-600 mb-1">Harassment & Extortion</div>
                  <p className="text-xs text-neutral-600">
                    Sending threatening, coercive, or abusive payment reminder messages or split requests to any individual.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-rose-600 mb-1">Reverse Engineering</div>
                  <p className="text-xs text-neutral-600">
                    Attempting to decompile, reverse-engineer, or tamper with the application binary or underlying cryptographic vaults.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-rose-600 mb-1">Automated Scraping</div>
                  <p className="text-xs text-neutral-600">
                    Deploying bots, spiders, or automated scripts against our cloud synchronization APIs.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6 */}
            <section id="calculations" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  6. Mathematical Formulae & Amortization
                </h2>
              </div>
              <p>
                CredPilot calculates interest yields and amortization schedules based on industry-standard financial formulas (Fixed Flat Rate vs. Reducing Balance EMI equations). While our math engines are rigorously validated, variations may arise due to leap year conventions (365 vs 366 days), bank day-count fractional rounding, or regional banking holiday policies.
              </p>
              <p>
                Calculation results and generated PDF amortization schedules are provided for informational and planning purposes only and do not constitute professional certified financial advice.
              </p>
            </section>

            {/* Section 7 */}
            <section id="intellectual-prop" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  7. Intellectual Property & Licenses
                </h2>
              </div>
              <p>
                All software, logos, trademarks, UI layouts, aesthetic color schemes, algorithms, and designs related to CredPilot are the proprietary intellectual property of CredPilot Technologies Inc.
              </p>
            </section>

            {/* Section 8 */}
            <section id="disclaimer-warranties" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  8. Disclaimer of Warranties
                </h2>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-100 border border-neutral-300 text-xs font-mono uppercase text-neutral-700 leading-relaxed">
                THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR UNINTERRUPTED OPERATION.
              </div>
            </section>

            {/* Section 9 */}
            <section id="limitation-liability" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  9. Limitation of Liability
                </h2>
              </div>
              <p>
                To the maximum extent permitted under applicable law, in no event shall CredPilot Technologies Inc., its directors, employees, or partners be liable for any indirect, incidental, punitive, special, or consequential damages, including loss of profits, uncollected loan balances, default by borrowers, or loss of device data.
              </p>
            </section>

            {/* Section 10 */}
            <section id="dispute-resolution" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  10. Governing Law & Dispute Resolution
                </h2>
              </div>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of <strong>India</strong> (and the State of Karnataka), without regard to its conflict of law principles. Any dispute or claim arising from these terms shall be submitted to confidential, binding arbitration in Bangalore in accordance with the Arbitration and Conciliation Act, 1996.
              </p>
            </section>

            {/* Section 11 */}
            <section id="termination" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  11. Termination & Account Deletion
                </h2>
              </div>
              <p>
                You may terminate this agreement at any time by ceasing all use of the Service, uninstalling the app, or submitting an irreversible account deletion request.
              </p>
              <div className="p-4 rounded-2xl bg-white border border-neutral-200 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-[#121316]">Ready to initiate account deletion?</div>
                  <div className="text-[11px] text-neutral-500">Purges cloud tokens, backup sync ledgers, and profile data.</div>
                </div>
                <button
                  onClick={() => onNavigate('delete-account')}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Delete Account Screen →
                </button>
              </div>
            </section>

            {/* Section 12 */}
            <section id="contact" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  12. Legal Inquiries & Notices
                </h2>
              </div>
              <div className="p-5 rounded-3xl bg-white border border-neutral-300 space-y-2">
                <div className="font-mono text-xs text-neutral-500 font-bold uppercase">CredPilot Legal Department</div>
                <div className="text-sm font-bold text-neutral-900">CredPilot Technologies Inc.</div>
                <div className="text-xs text-neutral-600">Email: <a href="mailto:legal@credpilot.com" className="text-black font-mono font-bold hover:underline">legal@credpilot.com</a></div>
                <div className="text-xs text-neutral-500">Suite 420, Financial District, Bangalore, KA 560103, India</div>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Complete Dedicated Footer */}
      <LegalFooter onNavigate={onNavigate} />
    </div>
  );
};
