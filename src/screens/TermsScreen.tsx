import React from 'react';
import { LegalPage, LegalSection } from '../components/LegalPage';
import { SUPPORT_EMAIL } from '../config';
import { AppRoute } from '../types';

const SECTIONS: LegalSection[] = [
  { id: 'acceptance', title: 'Using CredPilot', body: <p>By using CredPilot, you agree to these terms and our <a href="#/privacy">Privacy Policy</a>. You must be at least 18 years old and give accurate account details.</p> },
  {
    id: 'service',
    title: 'What CredPilot is',
    body: (
      <>
        <p>CredPilot is a record-keeping and calculation app for debts, loans, EMIs, trips, savings goals and tuition centres.</p>
        <p><strong>CredPilot is not a bank, NBFC, lender, loan broker or debt collector.</strong> We do not lend money, hold funds, transfer payments or recover debts. Marking something as paid in the app only updates your records.</p>
      </>
    ),
  },
  { id: 'lending', title: 'Your loans and records', body: <p>Any loan or debt you record is an agreement between you and the other person. You are responsible for following money-lending, interest and tax laws, and for having permission to store other people's details.</p> },
  { id: 'calculations', title: 'Calculations', body: <p>Interest, EMI, split and insight figures are estimates based on what you enter. They are not financial, legal or tax advice. Check important amounts yourself before you act on them.</p> },
  {
    id: 'plans',
    title: 'Free plan, ads and Pro',
    body: (
      <ul>
        <li>The free plan has limits on entries, app modes and deleting records. The current limits are shown in the app.</li>
        <li>You can watch rewarded ads to raise some limits. A reward is added once the ad is verified, and ads may not always be available.</li>
        <li>CredPilot Pro is a yearly subscription sold through Google Play. It renews automatically unless you cancel it in Google Play.</li>
        <li>Payments, cancellations and refunds follow Google Play's policies. Deleting the app or your account does not cancel a subscription.</li>
      </ul>
    ),
  },
  { id: 'account', title: 'Your account', body: <p>Keep your password private and your phone secure. Tell us if you think someone else has used your account.</p> },
  {
    id: 'acceptable-use',
    title: 'What is not allowed',
    body: (
      <ul>
        <li>Using CredPilot for illegal activity, including illegal lending or money laundering.</li>
        <li>Using it to threaten or harass anyone.</li>
        <li>Trying to break, copy, overload or gain unauthorised access to the app or its servers.</li>
        <li>Faking ad views or purchases.</li>
      </ul>
    ),
  },
  { id: 'ownership', title: 'Ownership', body: <p>The CredPilot name, logo, design and software belong to CredPilot. The records you enter remain yours.</p> },
  { id: 'liability', title: 'Availability and liability', body: <p>The app is provided "as is". We work to keep it available and accurate, but cannot guarantee it will always be free of errors or interruptions. As far as the law allows, we are not liable for unpaid loans, lost profits, lost data or other indirect losses. Keep your own copy of important records.</p> },
  { id: 'termination', title: 'Ending your use', body: <p>You can stop using CredPilot at any time and <a href="#/delete-account">ask us to delete your account</a>. We may suspend accounts that break these terms.</p> },
  { id: 'law', title: 'Law, changes and contact', body: <p>These terms are governed by the laws of India. If we change them, we will update this page and the date at the top. For questions, email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p> },
];

export const TermsScreen: React.FC<{ onNavigate: (route: AppRoute, anchor?: string) => void }> = ({ onNavigate }) => (
  <LegalPage
    route="terms"
    title="Terms & Conditions"
    intro="Please read these terms before you use the CredPilot app or website."
    sections={SECTIONS}
    onNavigate={onNavigate}
  />
);
