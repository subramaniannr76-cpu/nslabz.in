import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { OFFICIAL_EMAIL } from '../lib/firebaseConfig';
import { isValidEmail } from '../lib/validation';
import type { ContactSubmission } from '../types';

interface ContactErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const { submitContact } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState<ContactSubmission | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: ContactErrors = {};

    if (!name.trim()) nextErrors.name = t.feedback.errors.required;
    if (!email.trim()) {
      nextErrors.email = t.feedback.errors.required;
    } else if (!isValidEmail(email)) {
      nextErrors.email = t.feedback.errors.invalidEmail;
    }
    if (!subject.trim()) nextErrors.subject = t.feedback.errors.required;
    if (!message.trim()) {
      nextErrors.message = t.feedback.errors.required;
    } else if (message.trim().length < 10) {
      nextErrors.message = t.feedback.errors.minLength;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const record = submitContact({ name, email, subject, message });
    setErrors({});
    setSubmitted(record);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setSubmitted(null);
  };

  const mailtoHref = submitted
    ? `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(
        submitted.subject
      )}&body=${encodeURIComponent(
        `${submitted.message}\n\n—\n${submitted.name} (${submitted.email})\nRef: ${submitted.id}`
      )}`
    : `mailto:${OFFICIAL_EMAIL}`;

  return (
    <section id="contact" className="border-t border-[#D4DDE8] bg-[#EDF1F7] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Contact info & honest email notification disclosure */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#856522]">{t.contact.kicker}</p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-tight tracking-[-0.015em] text-[#071426] text-balance">
              {t.contact.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46556B] sm:text-base">
              {t.contact.subtitle}
            </p>

            <dl className="mt-5 space-y-4">
              <div className="rounded-lg border border-[#163055] bg-[#071426] p-4 sm:p-5">
                <dt className="text-xs font-medium text-[#95A6BC]">{t.contact.emailLabel}</dt>
                <dd className="mt-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${OFFICIAL_EMAIL}`}
                      className="font-mono text-sm font-medium text-[#D4AF62] underline decoration-[#D4AF62]/60 underline-offset-4 transition-colors hover:text-[#E0C27D]"
                    >
                      {OFFICIAL_EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[32px] items-center gap-1.5 rounded border border-[#244470] bg-[#0C1F3A] px-2.5 py-1 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-[#D4AF62]/70 hover:text-white cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#D4AF62]" aria-hidden="true" />
                          <span>{t.contact.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[#D4AF62]" aria-hidden="true" />
                          <span>{t.contact.copyEmail}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2 text-sm font-medium tracking-[0.01em] text-white">
                    Dev: Subramanian NR
                  </p>
                </dd>
              </div>

              <div className="rounded-lg border border-[#D4DDE8] bg-white p-4">
                <dt className="text-xs font-medium text-[#607085]">{t.contact.locationLabel}</dt>
                <dd className="mt-1 text-sm font-medium text-[#071426]">
                  {t.contact.locationValue}
                </dd>
                <div className="mt-3 border-t border-[#E6ECF3] pt-3 text-xs leading-relaxed text-[#46556B]">
                  <p className="font-semibold text-[#071426]">{t.contact.deliveryNoticeTitle}</p>
                  <p className="mt-1">{t.contact.deliveryNoticeBody}</p>
                </div>
              </div>
            </dl>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#D4DDE8] bg-white p-5 sm:p-6">
              {submitted ? (
                <div className="py-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0E6245]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#071426]">
                        {t.contact.confirmHeading}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#46556B]">
                        {t.contact.confirmBody}
                      </p>
                      <p className="mt-3 text-xs text-[#607085]">
                        {t.contact.confirmRef}:{' '}
                        <span className="font-mono font-medium text-[#071426]">
                          {submitted.id}
                        </span>
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={mailtoHref}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#071426] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0C1F3A] whitespace-nowrap"
                        >
                          <Mail className="h-4 w-4 text-[#D4AF62]" aria-hidden="true" />
                          <span>{t.contact.openEmailClient}</span>
                        </a>
                        <button
                          type="button"
                          onClick={resetForm}
                          className="inline-flex min-h-[40px] items-center rounded-md border border-[#D4DDE8] px-4 py-2 text-sm font-medium text-[#071426] transition-colors hover:bg-[#EDF1F7] cursor-pointer"
                        >
                          {t.contact.sendAnother}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="block text-xs font-medium text-[#071426] sm:text-sm">
                        {t.contact.formName} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        autoComplete="name"
                        maxLength={100}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="c-email" className="block text-xs font-medium text-[#071426] sm:text-sm">
                        {t.contact.formEmail} <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        autoComplete="email"
                        maxLength={160}
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-medium text-[#071426] sm:text-sm">
                      {t.contact.formSubject} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      maxLength={180}
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        setErrors((prev) => ({ ...prev, subject: undefined }));
                      }}
                      aria-invalid={Boolean(errors.subject)}
                      className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                    />
                    {errors.subject && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="c-message" className="block text-xs font-medium text-[#071426] sm:text-sm">
                      {t.contact.formMessage} <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      maxLength={3500}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      aria-invalid={Boolean(errors.message)}
                      className="mt-1 w-full rounded-md border border-[#D4DDE8] bg-white px-3 py-2 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex justify-end pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#071426] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0C1F3A] whitespace-nowrap cursor-pointer"
                    >
                      {t.contact.sendBtn}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
