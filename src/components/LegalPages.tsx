import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { OFFICIAL_EMAIL } from '../lib/firebaseConfig';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
  onBack: () => void;
}

export const LegalPages: React.FC<LegalPageProps> = ({ mode, onBack }) => {
  const { language, t } = useLanguage();
  const isPrivacy = mode === 'privacy';

  return (
    <section className="bg-[#EDF1F7] py-10 lg:py-14">
      <div className="mx-auto max-w-[840px] px-4 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[38px] items-center gap-2 text-sm font-medium text-[#46556B] transition-colors hover:text-[#071426] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.nav.backToSite}</span>
        </button>

        <div className="mt-4 rounded-lg border border-[#D4DDE8] bg-white p-5 sm:p-8">
          <header className="border-b border-[#E3E9F1] pb-6">
            <p className="text-sm font-medium text-[#856522]">NS LABZ</p>
            <h1 className="mt-1.5 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-bold tracking-tight text-[#071426]">
              {isPrivacy ? t.legal.privacyTitle : t.legal.termsTitle}
            </h1>
            <p className="mt-1.5 font-mono text-xs text-[#607085]">
              {isPrivacy ? t.legal.privacyUpdated : t.legal.termsUpdated}
            </p>
            {language !== 'en' && (
              <p className="mt-3 rounded-md border border-[#D4DDE8] bg-[#EDF1F7] px-4 py-2.5 text-xs leading-relaxed text-[#334257]">
                {t.legal.englishNotice}
              </p>
            )}
          </header>

          <div dir="ltr" className="mt-6 space-y-6 text-[15px] leading-[1.68] text-[#334257]">
          {isPrivacy ? (
            <>
              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  1. Overview and Contact
                </h2>
                <p className="mt-2">
                  NS LABZ (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your
                  privacy and is committed to collecting only the minimum information necessary to
                  operate this website and improve our digital applications. For any privacy
                  question or deletion request, contact{' '}
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="font-medium text-[#071426] underline decoration-[#D4AF62] underline-offset-4"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  2. Information You Provide Voluntarily
                </h2>
                <p className="mt-2">
                  When you submit a feedback form (app review, bug report, suggestion, or general
                  feedback) or the contact form, you voluntarily provide fields such as your display
                  name, optional email address, subject, message, and—for bug reports—optional
                  device or browser details. You are never asked to enter personal passwords for
                  external accounts such as Gmail.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  3. Children&apos;s Privacy (Ages 1–5 and Ages 5–10)
                </h2>
                <p className="mt-2">
                  We take children&apos;s privacy seriously. NS LABZ does not knowingly collect
                  personal information directly from children using our Early Childhood Learning
                  (Ages 1–5) or Kids Learning (Ages 5–10) applications. Feedback forms for
                  children-focused applications are intended solely for parents or legal guardians
                  and require explicit guardian confirmation prior to submission. If you believe a
                  child has inadvertently submitted personal data, email{' '}
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="font-medium text-[#071426] underline decoration-[#D4AF62] underline-offset-4"
                  >
                    {OFFICIAL_EMAIL}
                  </a>{' '}
                  and we will remove it promptly.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  4. Feedback Moderation and Public Visibility
                </h2>
                <p className="mt-2">
                  All feedback submissions enter with a <strong>PENDING</strong> status and are
                  never published automatically. Optional email addresses submitted with app reviews
                  are kept private for administrative follow-up and are never published alongside
                  approved reviews.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  5. Browser Storage and Language Preferences
                </h2>
                <p className="mt-2">
                  This website uses browser local storage strictly to remember your selected display
                  language across visits. When a backend cloud database is not yet configured in a
                  preview build, test form submissions and draft admin edits are also stored only in
                  your local browser storage and are not transmitted to an external server.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  6. Future Services and Monetization
                </h2>
                <p className="mt-2">
                  Some future NS LABZ applications may introduce clearly disclosed advertising or
                  optional paid/premium features. Currently, this website displays no advertisements
                  and processes no payment details. Before any third-party advertising, analytics,
                  or billing service is activated, this Privacy Policy will be updated accordingly.
                  Children-focused applications will remain subject to strict family-safety rules.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  7. Data Retention and Your Rights
                </h2>
                <p className="mt-2">
                  When cloud storage is active, inquiries and feedback are retained only as long as
                  needed for product maintenance, moderation records, or legal obligations. You may
                  request access to, correction of, or deletion of personal information you
                  submitted by emailing{' '}
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="font-medium text-[#071426] underline decoration-[#D4AF62] underline-offset-4"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                  .
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  1. Acceptance of Terms
                </h2>
                <p className="mt-2">
                  By accessing or using the NS LABZ website and future published applications, you
                  agree to these Terms and Conditions. If you do not agree, please discontinue use
                  of the site.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  2. Intellectual Property
                </h2>
                <p className="mt-2">
                  The NS LABZ name, tagline (&ldquo;Small Ideas. Meaningful Solutions. A Better
                  Tomorrow.&rdquo;), official golden emblem, application designs, text, and original
                  software are the property of NS LABZ unless stated otherwise. You may not copy,
                  rebrand, or redistribute them without prior written permission.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  3. Upcoming Applications (&ldquo;Coming Soon&rdquo;)
                </h2>
                <p className="mt-2">
                  Applications listed as &ldquo;Coming Soon&rdquo; or &ldquo;In Testing&rdquo; are
                  planned works in progress. Descriptions, screenshots marked as development
                  previews, feature lists, and anticipated release cadence (approximately one app
                  per month after testing) are informational only and may change without notice.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  4. Practical Tools, Calculators, and Safety Disclaimer
                </h2>
                <p className="mt-2">
                  NS LABZ calculators and technical guides—including woodworking calculations
                  (WoodCut Pro and timber estimators), electronics and Arduino helpers, and repair
                  or troubleshooting checklists—are provided strictly as informational aids. Always
                  verify all measurements, saw clearances, electrical voltage/current ratings, and
                  manufacturer safety precautions independently before cutting materials, powering
                  circuits, or repairing equipment. Consult a qualified professional whenever safety
                  is uncertain.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  5. User Feedback and Submissions
                </h2>
                <p className="mt-2">
                  By submitting a review, bug report, suggestion, or message, you confirm that your
                  content is lawful, respectful, and accurate, and—for children-focused apps—that
                  you are a parent or legal guardian. NS LABZ reserves the right to review, approve,
                  reject, or remove submitted feedback at its discretion.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  6. External Links and Future Paid Applications
                </h2>
                <p className="mt-2">
                  Once applications are released, download or launch links may direct you to
                  official app stores or external hosts governed by their own terms. This website
                  does not currently process financial transactions; any future premium offerings
                  will display clear pricing and terms before purchase.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-semibold text-[#071426]">
                  7. Limitation of Liability &amp; Contact
                </h2>
                <p className="mt-2">
                  To the maximum extent permitted by applicable law, NS LABZ provides this website
                  and its tools &ldquo;as is&rdquo; without warranties of uninterrupted availability
                  or fitness for a particular commercial purpose. Questions regarding these Terms
                  may be sent to{' '}
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="font-medium text-[#071426] underline decoration-[#D4AF62] underline-offset-4"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                  .
                </p>
              </section>
            </>
          )}
          </div>
        </div>
      </div>
    </section>
  );
};
