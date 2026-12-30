import React from 'react';
import { LegalPage, LegalSection } from '../components/LegalPage';
import { SUPPORT_EMAIL } from '../config';
import { AppRoute } from '../types';

const email = <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
const external = { target: '_blank', rel: 'noopener noreferrer' };

const SECTIONS: LegalSection[] = [
  {
    id: 'collection',
    title: 'Information we collect',
    body: (
      <>
        <p>We collect the information you enter in the app:</p>
        <ul>
          <li><strong>Account details:</strong> your name, email address and password. Your phone number and profile photo are optional. Passwords are stored in hashed form.</li>
          <li><strong>Your records:</strong> debts, loans, payments, EMIs, trips, expenses, savings goals, students, batches, attendance and fees.</li>
          <li><strong>Details of other people:</strong> names, phone numbers and addresses you add for borrowers, contacts, students or parents.</li>
        </ul>
        <p>Some information is collected automatically:</p>
        <ul>
          <li><strong>Device and app information:</strong> such as device type, app version and a push notification ID.</li>
          <li><strong>Advertising information:</strong> such as your device's advertising ID and how you interact with ads.</li>
          <li><strong>Subscription status:</strong> whether you have an active Pro plan bought through Google Play.</li>
        </ul>
        <p>We do not ask for your bank passwords, card numbers, UPI PIN or bank OTPs. The app does not read your SMS messages, phone contacts or location.</p>
      </>
    ),
  },
  {
    id: 'use',
    title: 'How we use it',
    body: (
      <ul>
        <li>To create your account and verify your email address.</li>
        <li>To save your records and show balances, interest, dues and insights.</li>
        <li>To send reminders about EMIs, loans, debts and tuition fees.</li>
        <li>To manage free limits, ad rewards and Pro subscriptions.</li>
        <li>To show ads in the free version.</li>
        <li>To answer support requests and keep the service secure.</li>
      </ul>
    ),
  },
  {
    id: 'storage',
    title: 'Where your data is stored',
    body: (
      <>
        <p>Your account and records are stored on our cloud servers, so you can sign in again and see them. Some information is also kept on your phone, including the data shown in home screen widgets.</p>
        <p>The app connects to our servers over an encrypted (HTTPS) connection. No online service can promise complete security, so please use a strong password and keep your phone locked.</p>
      </>
    ),
  },
  {
    id: 'third-parties',
    title: 'Services we use',
    body: (
      <>
        <p>We do not sell your records. These services process some information so the app can work:</p>
        <ul>
          <li><strong>Google AdMob</strong> shows rewarded ads and may use your advertising ID and device information. See <a href="https://policies.google.com/technologies/partner-sites" {...external}>how Google uses this information</a>.</li>
          <li><strong>Google Play</strong> handles Pro payments. We do not receive your card or UPI details.</li>
          <li><strong>OneSignal</strong> delivers notifications using your account ID, email address and device's push ID. See the <a href="https://onesignal.com/privacy_policy" {...external}>OneSignal privacy policy</a>.</li>
          <li><strong>Hosting, database and email providers</strong> store your data and send verification codes for us.</li>
        </ul>
        <p>We may also share information if the law requires it.</p>
      </>
    ),
  },
  {
    id: 'permissions',
    title: 'Permissions and ads',
    body: (
      <ul>
        <li><strong>Notifications:</strong> used for reminders. You can turn them off in your phone settings.</li>
        <li><strong>Photos:</strong> used only when you choose a profile picture.</li>
        <li><strong>Advertising ID:</strong> used by AdMob. You can reset or delete it in your Android privacy settings.</li>
      </ul>
    ),
  },
  {
    id: 'others',
    title: "Other people's information",
    body: <p>If you add details about borrowers, friends, students or parents, make sure you are allowed to do so. If you run a tuition centre, get a parent's or guardian's permission before adding a child's details.</p>,
  },
  {
    id: 'rights',
    title: 'Your choices',
    body: (
      <>
        <p>You can update your profile in the app. To ask for a copy, correction or deletion of your data, email {email} from your registered address.</p>
        <p>We keep your data while your account is active. After you ask us to delete your account, we remove it as described on the <a href="#/delete-account">Delete Account page</a>.</p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: <p>CredPilot accounts are for adults aged 18 and over. We do not knowingly let children create accounts.</p>,
  },
  {
    id: 'changes',
    title: 'Changes and contact',
    body: <p>If we change this policy, we will update this page and the date at the top. For questions or complaints about privacy, email {email}.</p>,
  },
];

export const PrivacyPolicyScreen: React.FC<{ onNavigate: (route: AppRoute, anchor?: string) => void }> = ({ onNavigate }) => (
  <LegalPage
    route="privacy"
    title="Privacy Policy"
    intro="This policy explains what information the CredPilot app collects, why we need it and the choices you have."
    sections={SECTIONS}
    onNavigate={onNavigate}
  />
);
