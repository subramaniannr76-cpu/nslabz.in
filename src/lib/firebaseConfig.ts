import { BRAND_STANDARD } from '../config/brandStandard';

export const OFFICIAL_EMAIL = BRAND_STANDARD.officialEmail;
export const AUTHORIZED_ADMIN_EMAIL =
  (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)?.trim() || OFFICIAL_EMAIL;

export interface FirebaseEnvStatus {
  key: string;
  label: string;
  configured: boolean;
}

const FIREBASE_ENV_FIELDS = [
  { key: 'VITE_FIREBASE_API_KEY', label: 'Firebase Web API Key' },
  { key: 'VITE_FIREBASE_AUTH_DOMAIN', label: 'Firebase Auth Domain' },
  { key: 'VITE_FIREBASE_PROJECT_ID', label: 'Firebase Project ID' },
  { key: 'VITE_FIREBASE_STORAGE_BUCKET', label: 'Firebase Storage Bucket' },
  { key: 'VITE_FIREBASE_MESSAGING_SENDER_ID', label: 'Messaging Sender ID' },
  { key: 'VITE_FIREBASE_APP_ID', label: 'Firebase App ID' },
] as const;

export function getFirebaseEnvStatuses(): FirebaseEnvStatus[] {
  const env = import.meta.env as Record<string, string | undefined>;
  return FIREBASE_ENV_FIELDS.map((field) => ({
    key: field.key,
    label: field.label,
    configured: Boolean(env[field.key] && env[field.key]!.trim().length > 0),
  }));
}

export function isFirebaseConfigured(): boolean {
  return getFirebaseEnvStatuses().every((item) => item.configured);
}

export function getSetupChecklist() {
  return [
    {
      step: '01.',
      title: 'Create a Firebase project & enable Cloud Firestore',
      detail:
        'Create a dedicated project in the Firebase Console, register a Web app, and provision a Firestore database in production mode.',
    },
    {
      step: '02.',
      title: 'Enable an identity provider for administrator access',
      detail: `Enable Google Sign-In (recommended) or Email/Password in Firebase Authentication and ensure ${AUTHORIZED_ADMIN_EMAIL} is verified. Never store passwords in client source code.`,
    },
    {
      step: '03.',
      title: 'Configure environment variables',
      detail:
        'Add the six VITE_FIREBASE_* values documented in .env.example to your hosting provider environment settings and rebuild the bundle.',
    },
    {
      step: '04.',
      title: 'Deploy prepared Firestore security rules',
      detail: `Deploy the root firestore.rules file via Firebase CLI (firebase deploy --only firestore:rules). It grants write & moderation rights exclusively to verified ${AUTHORIZED_ADMIN_EMAIL}, forces new feedback to status "pending", and isolates private contact emails from public reads.`,
    },
    {
      step: '05.',
      title: 'Optional: server-side email notifications',
      detail:
        'If you want automatic email alerts for new contact messages, attach a Cloud Function or backend route using a transactional mail API key (such as Resend, Postmark, or SendGrid). Never enter a personal Gmail password into the application.',
    },
    {
      step: '06.',
      title: 'Optional: add founder details when ready',
      detail:
        'The official NS Labz.in golden logo is already embedded. Whenever you are ready to display founder details under About NS Labz.in, update INITIAL_BRAND_PROFILE in src/data/seedData.ts or preview it in the Admin Area.',
    },
  ];
}
