import React from 'react';
import { Mail } from 'lucide-react';
import { LegalPage, LegalSection } from '../components/LegalPage';
import { SUPPORT_EMAIL } from '../config';
import { AppRoute } from '../types';

const SUBJECT = 'Delete my CredPilot account';
const BODY = 'Please permanently delete my CredPilot account and all its data.\n\nRegistered email address: ';
const MAILTO = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;

const SECTIONS: LegalSection[] = [
  {
    id: 'steps',
    title: 'How to request deletion',
    body: (
      <ol>
        <li>Email <a href={MAILTO}>{SUPPORT_EMAIL}</a> from the email address you use for CredPilot.</li>
        <li>Use the subject "{SUBJECT}".</li>
        <li>We may reply to confirm that the account is yours.</li>
        <li>We delete the account within 14 days of confirming your request.</li>
      </ol>
    ),
  },
  {
    id: 'deleted',
    title: 'What we delete',
    body: (
      <ul>
        <li>Your profile, including your name, email address, phone number and photo.</li>
        <li>Debts, borrowers, loans, payments and EMIs.</li>
        <li>Trips, expenses, savings goals and contributions.</li>
        <li>Students, batches, attendance and fee records.</li>
      </ul>
    ),
  },
  {
    id: 'before',
    title: 'Before you ask',
    body: (
      <ul>
        <li><strong>Deletion is permanent.</strong> We cannot restore your records afterwards, so note down anything you need.</li>
        <li><strong>Cancel Pro separately.</strong> Open Google Play, go to Payments &amp; subscriptions, then Subscriptions. Google keeps its own purchase history.</li>
        <li><strong>Real debts still apply.</strong> Deleting a record does not cancel money that you owe or are owed.</li>
        <li><strong>Clear your phone.</strong> Uninstall the app to remove data stored on your device.</li>
      </ul>
    ),
  },
];

export const DeleteAccountScreen: React.FC<{ onNavigate: (route: AppRoute, anchor?: string) => void }> = ({ onNavigate }) => (
  <LegalPage
    route="delete-account"
    title="Delete your CredPilot account"
    intro="You can ask us to permanently delete your CredPilot account and all the data in it."
    sections={SECTIONS}
    onNavigate={onNavigate}
  >
    <a href={MAILTO} className="inline-flex items-center gap-2 mt-8 px-6 py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold transition-colors">
      <Mail className="w-5 h-5" /> Email a deletion request
    </a>
  </LegalPage>
);
