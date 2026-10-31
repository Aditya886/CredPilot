import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Database,
  EyeOff,
  Fingerprint,
  Globe,
  Lock,
  Mail,
  Printer,
  Shield,
  ShieldCheck,
  UserX,
} from 'lucide-react';
import { AppRoute } from '../types';
import { LegalNavbar } from '../components/LegalNavbar';
import { LegalFooter } from '../components/LegalFooter';

interface PrivacyPolicyScreenProps {
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const PrivacyPolicyScreen: React.FC<PrivacyPolicyScreenProps> = ({ onNavigate }) => {
  const [activeSection, setActiveSection] = useState('philosophy');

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
    { id: 'philosophy', title: '1. Sovereign Privacy Philosophy' },
    { id: 'collection', title: '2. Information We Collect (and What We Don\'t)' },
    { id: 'permissions', title: '3. Device Permissions & Biometrics' },
    { id: 'usage', title: '4. How Your Information Is Handled' },
    { id: 'storage', title: '5. Local Storage & Zero-Knowledge Encryption' },
    { id: 'third-parties', title: '6. Third-Party Services & UPI Links' },
    { id: 'rights', title: '7. Your Rights & Data Portability' },
    { id: 'retention', title: '8. Account Deletion & Data Purge' },
    { id: 'compliance', title: '9. GDPR, CCPA & India DPDP Act 2023' },
    { id: 'contact', title: '10. Contact Our Data Protection Officer' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#121316] font-sans flex flex-col justify-between">
      {/* Complete Dedicated Top Navigation */}
      <LegalNavbar
        currentRoute="privacy"
        onNavigate={onNavigate}
        title="Privacy Policy"
        badgeText="Sovereign Vault"
        badgeColor="brand"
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
            <span className="text-[#121316] font-extrabold">Privacy Policy</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-300 text-xs font-bold text-neutral-800 hover:border-black transition-all shadow-sm cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print / Save PDF
            </button>
            <button
              onClick={() => onNavigate('delete-account')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-all shadow-sm cursor-pointer"
            >
              <UserX className="w-3.5 h-3.5" /> Delete Account Portal
            </button>
          </div>
        </div>

        {/* Hero Banner */}
        <div className="rounded-[36px] bg-[#121316] text-white p-8 sm:p-12 mb-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#CCFF00]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#CCFF00] text-black font-mono text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" /> Complete Legal Screen
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
              CredPilot Privacy Policy
            </h1>

            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              We believe your financial life belongs to you alone. CredPilot is built on a zero-knowledge, privacy-first architecture designed to track peer lending and split expenses without corporate surveillance.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-neutral-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#CCFF00]" /> Last Updated: October 31, 2026
              </span>
              <span className="flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#CCFF00]" /> Version 2.6 (Sovereign Vault Edition)
              </span>
            </div>
          </div>
        </div>

        {/* Highlights Bento Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between">
            <div className="w-10 h-10 rounded-2xl bg-[#CCFF00] flex items-center justify-center text-black mb-3">
              <EyeOff className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#121316]">Zero Telemetry</h4>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                We never track where you shop or monetize your personal wealth logs.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between">
            <div className="w-10 h-10 rounded-2xl bg-[#121316] text-[#CCFF00] flex items-center justify-center mb-3">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#121316]">Local First Storage</h4>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                Your debt ledgers and group splits are stored locally on your device by default.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between">
            <div className="w-10 h-10 rounded-2xl bg-[#CCFF00] flex items-center justify-center text-black mb-3">
              <Fingerprint className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#121316]">Biometric Enclave</h4>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                FaceID and fingerprints never leave your device hardware.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-3xl bg-white border border-neutral-200 shadow-sm flex flex-col justify-between">
            <div className="w-10 h-10 rounded-2xl bg-[#121316] text-[#CCFF00] flex items-center justify-center mb-3">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#121316]">Global Compliance</h4>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                Strict adherence to GDPR, CCPA, and India's DPDP Act 2023.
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
                Table of Contents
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

              <div className="pt-4 border-t border-neutral-200">
                <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs">
                  <span className="font-bold text-rose-800 block mb-1">Want to delete all data?</span>
                  <p className="text-rose-600 text-[11px] mb-2 leading-relaxed">
                    You can submit a permanent account and data purge request anytime.
                  </p>
                  <button
                    onClick={() => onNavigate('delete-account')}
                    className="w-full py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <UserX className="w-3.5 h-3.5" /> Go to Delete Account Screen →
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Legal Document Clauses */}
          <div className="lg:col-span-8 space-y-12 text-sm text-neutral-700 leading-relaxed">
            {/* Section 1 */}
            <section id="philosophy" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  1. Sovereign Privacy Philosophy
                </h2>
              </div>
              <p>
                CredPilot ("we", "us", or "our") develops financial ledger, calculation, and multi-party expense software. We believe financial information is uniquely sensitive. Unlike legacy apps that sell your spending habits to credit agencies or flood you with predatory loan promotions, CredPilot was engineered with a <strong>sovereign privacy guarantee</strong>.
              </p>
              <div className="p-4 rounded-2xl bg-neutral-100 border border-neutral-300 font-medium text-neutral-800">
                Key Tenet: We do not act as an NBFC, bank, or loan broker. We do not inspect your individual repayment balances, private loan terms, or social debt settlements.
              </div>
            </section>

            {/* Section 2 */}
            <section id="collection" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  2. Information We Collect (and What We Don't)
                </h2>
              </div>
              <p>We adhere strictly to the principle of <em>data minimization</em>:</p>
              
              <div className="space-y-3 pt-1">
                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <h4 className="font-bold text-neutral-900 flex items-center gap-2 mb-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Information You Explicitly Provide
                  </h4>
                  <ul className="list-disc list-inside text-xs space-y-1 text-neutral-600 pl-1">
                    <li><strong>Account Credentials:</strong> Email address or verified mobile telephone number when creating a cloud backup sync account.</li>
                    <li><strong>Ledger Entries:</strong> Loan amounts, counterparties, interest rates (Fixed or Reducing balance), payment schedules, and expense line items you choose to record.</li>
                    <li><strong>Group Details:</strong> Group titles (e.g. "Trip to Goa", "Apartment 402"), members, and settlement distributions.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200">
                  <h4 className="font-bold text-rose-900 flex items-center gap-2 mb-1">
                    <EyeOff className="w-4 h-4 text-rose-600" /> What We NEVER Collect
                  </h4>
                  <ul className="list-disc list-inside text-xs space-y-1 text-rose-800/80 pl-1">
                    <li>We never ask for or store your bank account passwords, UPI MPIN, ATM PINs, or debit/credit card CVVs.</li>
                    <li>We never read, harvest, or transmit SMS OTPs or personal message threads.</li>
                    <li>We never track your precise GPS coordinates or real-time location.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Section 3 */}
            <section id="permissions" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  3. Device Permissions & Biometrics
                </h2>
              </div>
              <p>
                When running our mobile application (iOS or Android), we request only the permissions strictly required to perform the features you activate:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-[#121316] mb-1">Biometric Authentication</div>
                  <p className="text-xs text-neutral-600">
                    Used solely to unlock your local CredPilot vault via FaceID, TouchID, or Android BiometricPrompt. Biometric verification is handled entirely by your operating system's hardware-isolated Secure Enclave. CredPilot never has access to raw biometric imagery or templates.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-[#121316] mb-1">Camera & Scanner</div>
                  <p className="text-xs text-neutral-600">
                    Used exclusively when you choose to scan another user's group invite QR code or a payment settlement QR code. Images are processed in RAM and discarded immediately.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-[#121316] mb-1">Contacts (Optional)</div>
                  <p className="text-xs text-neutral-600">
                    Used solely when you tap "Add Person from Contacts" to easily select a borrower or group member without typing their name. We do not upload your address book to any remote server.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-[#121316] mb-1">Local Notifications</div>
                  <p className="text-xs text-neutral-600">
                    Used to generate local on-device reminders when loan installment due dates or settling cutoffs arrive.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 4 */}
            <section id="usage" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  4. How Your Information Is Handled
                </h2>
              </div>
              <p>Any data processed by CredPilot is used strictly for:</p>
              <ul className="list-disc list-inside space-y-1.5 pl-2">
                <li>Calculating accurate repayment schedules, compounding periods, and interest distributions (Fixed vs Reducing balance).</li>
                <li>Compiling net debt simplification algorithms ("Who owes whom") across shared trips and living expenses.</li>
                <li>Exporting PDF amortization statements or CSV data backups upon your direct request.</li>
                <li>Generating local AI observations (such as identifying discretionary cash flow leaks) on your device.</li>
              </ul>
            </section>

            {/* Section 5 */}
            <section id="storage" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  5. Local Storage & Zero-Knowledge Encryption
                </h2>
              </div>
              <div className="p-5 rounded-3xl bg-[#121316] text-white space-y-3">
                <div className="flex items-center gap-2 text-[#CCFF00] font-mono text-xs font-bold uppercase tracking-wider">
                  <Lock className="w-4 h-4" /> Cryptographic Safeguards
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  By default, your database resides locally on your mobile device inside an encrypted SQLite/Realm database protected with AES-256 cipher keys stored in iOS Keychain or Android KeyStore. If you enable Cloud Sync, synchronization payloads are encrypted on-device before transmission via TLS 1.3 to our sync cluster.
                </p>
              </div>
            </section>

            {/* Section 6 */}
            <section id="third-parties" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  6. Third-Party Services & UPI Links
                </h2>
              </div>
              <p>
                When you tap "Settle Debt via UPI", CredPilot generates a standardized deep-link (such as <code>upi://pay?pa=...&am=...</code>) that triggers your device's installed payment applications (Google Pay, PhonePe, Paytm, BHIM, or Apple Pay).
              </p>
              <p>
                CredPilot is not an intermediary bank or escrow agent. The entire payment execution and authentication happen strictly within your chosen payment provider's secure app according to their terms and privacy policies.
              </p>
            </section>

            {/* Section 7 */}
            <section id="rights" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  7. Your Rights & Data Portability
                </h2>
              </div>
              <p>You maintain total dominion over your data. At any time, you have the right to:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-[#121316] mb-1">Export Data Archive</div>
                  <p className="text-xs text-neutral-600">
                    Download a complete structured JSON or CSV backup of all loans, amortization tables, and split histories in one tap.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-neutral-200">
                  <div className="font-bold text-xs text-[#121316] mb-1">Rectification & Edit</div>
                  <p className="text-xs text-neutral-600">
                    Update, correct, or zero-out any loan balance or transaction without algorithmic penalty.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 8 */}
            <section id="retention" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  8. Account Deletion & Permanent Data Purge
                </h2>
              </div>
              <p>
                In full compliance with <strong>Apple App Store Guideline 5.1.1(v)</strong> and <strong>Google Play Store Data Safety</strong> requirements, users can initiate a full and irreversible account deletion request directly inside the app or via our dedicated web portal:
              </p>
              <div className="p-5 rounded-2xl bg-neutral-100 border border-neutral-300 space-y-3">
                <ul className="list-disc list-inside text-xs space-y-1.5 text-neutral-700">
                  <li>Immediate revocation of all authentication tokens and active sync sessions.</li>
                  <li>Permanent purge of user identifiers, cloud backup databases, and transaction ledgers within 14 calendar days.</li>
                  <li>Option to instantly wipe the local device database by using the in-app "Reset Database" tool.</li>
                </ul>
                <button
                  onClick={() => onNavigate('delete-account')}
                  className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors cursor-pointer shadow-sm"
                >
                  <UserX className="w-4 h-4" /> Open Account Deletion Portal
                </button>
              </div>
            </section>

            {/* Section 9 */}
            <section id="compliance" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  9. Global Privacy Regulations
                </h2>
              </div>
              <p>CredPilot is designed to comply with modern data protection regulations worldwide:</p>
              <ul className="list-disc list-inside space-y-2 pl-2">
                <li><strong>European Union (GDPR):</strong> Lawful basis for processing under Article 6 (contractual necessity & explicit consent). Right to erasure, restriction, and portability.</li>
                <li><strong>California Consumer Privacy Act (CCPA/CPRA):</strong> We do not sell or share personal information with third parties for cross-context behavioral advertising.</li>
                <li><strong>India Digital Personal Data Protection Act (DPDP Act 2023):</strong> Processing is based on explicit notice and lawful consent. Data fiduciary duties are rigorously upheld.</li>
              </ul>
            </section>

            {/* Section 10 */}
            <section id="contact" className="scroll-mt-28 space-y-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#CCFF00] border border-black" />
                <h2 className="text-2xl font-black text-[#121316] tracking-tight">
                  10. Contact Our Data Protection Officer
                </h2>
              </div>
              <div className="p-6 rounded-3xl bg-white border border-neutral-300 shadow-md space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#121316] text-[#CCFF00] flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-neutral-400 font-bold">Privacy Inquiries & DPO</div>
                    <a href="mailto:privacy@credpilot.com" className="text-sm font-black text-[#121316] hover:underline">
                      privacy@credpilot.com
                    </a>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-200 text-xs text-neutral-600 leading-relaxed">
                  <strong>CredPilot Technologies Inc.</strong><br />
                  Attn: Data Protection Officer / Legal Department<br />
                  Suite 420, Financial District, Bangalore, KA 560103, India<br />
                  Response SLA: Within 48 business hours for all compliance and deletion requests.
                </div>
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
