import { useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { Check, Copy, Globe, Mail, Send, Star } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  isValidFeedbackInput,
  sanitizeEmail,
  sanitizeSingleLine,
  sanitizeText,
} from '../lib/sanitize';
import type {
  AppItem,
  FeedbackItem,
  FeedbackType,
  PublicFeedbackItem,
  StudioTranslations,
} from '../types/studio';

interface FeedbackSectionProps {
  t: StudioTranslations;
  user: User | null;
  apps: AppItem[];
  feedbackList: PublicFeedbackItem[];
  preselectedAppId: string;
  onSubmitFeedback: (
    item: Omit<FeedbackItem, 'id' | 'status' | 'createdAt'>
  ) => Promise<void>;
}

export function FeedbackSection({
  t,
  user,
  apps,
  feedbackList,
  preselectedAppId,
  onSubmitFeedback,
}: FeedbackSectionProps) {
  const [appId, setAppId] = useState(preselectedAppId || 'general');
  const [type, setType] = useState<FeedbackType>('feedback');
  const [rating, setRating] = useState(5);
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const lastSubmitAtRef = useRef<number>(0);

  useEffect(() => {
    if (preselectedAppId) {
      setAppId(preselectedAppId);
    }
  }, [preselectedAppId]);

  useEffect(() => {
    if (user?.displayName && !authorName) {
      setAuthorName(sanitizeSingleLine(user.displayName, 80));
    }
  }, [user, authorName]);

  const approvedFeedback = feedbackList;

  const COOLDOWN_MS = 30_000;
  const COOLDOWN_KEY = 'nslabz_fb_last_submit_at';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Silently drop automated bot submissions filling the hidden honeypot field
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }
    // Persistent 30s client-side cooldown against rapid spam submissions (survives page refresh)
    const now = Date.now();
    let lastStored = 0;
    try {
      lastStored = Number(window.localStorage.getItem(COOLDOWN_KEY) || '0') || 0;
    } catch {
      lastStored = 0;
    }
    const lastAttempt = Math.max(lastSubmitAtRef.current, lastStored);
    if (now - lastAttempt < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - (now - lastAttempt)) / 1000);
      setError(`Please wait ${waitSec}s before submitting another message.`);
      return;
    }
    if (!isValidFeedbackInput({ authorName, authorEmail, message })) {
      setError(t.feedback.validationError);
      return;
    }
    lastSubmitAtRef.current = now;
    try {
      window.localStorage.setItem(COOLDOWN_KEY, String(now));
    } catch {
      // Ignore storage error
    }
    setError('');
    setSubmitting(true);
    const matchedApp = apps.find((a) => a.id === appId);
    const localizedAppName = matchedApp
      ? matchedApp.isCustom
        ? matchedApp.name
        : t.apps.catalog[matchedApp.id]?.name ?? matchedApp.name
      : t.feedback.generalStudio;
    const cleanEmail = sanitizeEmail(authorEmail);
    try {
      await onSubmitFeedback({
        appId: sanitizeSingleLine(appId, 128) || 'general',
        appName: localizedAppName,
        type,
        rating: Math.min(5, Math.max(1, Math.round(rating))),
        authorName: sanitizeSingleLine(authorName, 80),
        authorEmail: cleanEmail || undefined,
        message: sanitizeText(message, 1000),
      });
      setAuthorName('');
      setAuthorEmail('');
      setMessage('');
      setRating(5);
      setSubmitted(true);
    } catch {
      setError('Could not save feedback right now. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="feedback"
      className="border-t border-slate-800/80 bg-[#081020] py-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sanitized Feedback Form */}
          <div className="rounded-xl border border-slate-800 bg-[#0a1426] p-5 sm:p-6 lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#d4a843]">
              {t.feedback.eyebrow}
            </p>
            <h2 className="mt-1 text-xl font-bold text-white">{t.feedback.title}</h2>
            <p className="mt-1 text-xs text-slate-400">{t.feedback.description}</p>

            {submitted ? (
              <div className="mt-5 rounded-xl border border-[#14b8a6]/40 bg-[#14b8a6]/10 p-5">
                <p className="text-sm font-semibold text-[#5eead4]">
                  {t.feedback.submittedTitle}
                </p>
                <p className="mt-1.5 text-xs text-slate-300">{t.feedback.submittedBody}</p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 rounded-lg border border-[#2dd4bf]/50 px-3.5 py-1.5 text-xs font-semibold text-[#5eead4] hover:bg-[#14b8a6]/15"
                >
                  {t.feedback.submitAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5" noValidate>
                <div className="sr-only" aria-hidden="true">
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-slate-300">
                      {t.feedback.targetApp}
                    </span>
                    <select
                      value={appId}
                      onChange={(e) => setAppId(e.target.value)}
                      className="h-9 w-full rounded-lg border border-slate-700 bg-[#060d1b] px-2.5 text-xs text-white focus:border-[#2dd4bf] focus:outline-none"
                    >
                      <option value="general">{t.feedback.generalStudio}</option>
                      {apps.map((app) => {
                        const label = app.isCustom
                          ? app.name
                          : t.apps.catalog[app.id]?.name ?? app.name;
                        return (
                          <option key={app.id} value={app.id}>
                            {label}
                          </option>
                        );
                      })}
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-slate-300">
                      {t.feedback.feedbackType}
                    </span>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as FeedbackType)}
                      className="h-9 w-full rounded-lg border border-slate-700 bg-[#060d1b] px-2.5 text-xs text-white focus:border-[#2dd4bf] focus:outline-none"
                    >
                      <option value="feedback">{t.feedback.types.feedback}</option>
                      <option value="idea">{t.feedback.types.idea}</option>
                      <option value="bug">{t.feedback.types.bug}</option>
                    </select>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-300">
                    {t.feedback.rating}
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`${value} / 5`}
                        className="rounded p-0.5 text-slate-500 hover:text-[#e8c468]"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            value <= rating
                              ? 'fill-[#e8c468] text-[#e8c468]'
                              : 'text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    maxLength={80}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder={t.feedback.yourNamePlaceholder}
                    aria-label={t.feedback.yourName}
                    className="h-9 w-full rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#2dd4bf] focus:outline-none"
                  />
                  <input
                    type="email"
                    maxLength={120}
                    value={authorEmail}
                    onChange={(e) => setAuthorEmail(e.target.value)}
                    placeholder={t.feedback.yourEmailPlaceholder}
                    aria-label={t.feedback.yourEmail}
                    className="h-9 w-full rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#2dd4bf] focus:outline-none"
                  />
                </div>

                <div>
                  <textarea
                    required
                    rows={3}
                    maxLength={1000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.feedback.messagePlaceholder}
                    aria-label={t.feedback.message}
                    className="w-full rounded-lg border border-slate-700 bg-[#060d1b] p-3 text-xs text-white placeholder:text-slate-500 focus:border-[#2dd4bf] focus:outline-none"
                  />
                  <div className="mt-1 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{t.feedback.securityNote}</span>
                    <span className="font-mono tabular-nums">{message.length}/1000</span>
                  </div>
                </div>

                {error && (
                  <p className="text-xs font-medium text-rose-400" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-[#14b8a6] px-4 text-xs font-semibold text-[#04111d] transition-colors hover:bg-[#2dd4bf] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.feedback.submit}</span>
                </button>
              </form>
            )}
          </div>

          {/* Reviewed Community Feedback & Direct Contact Card */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div>
              <h3 className="text-base font-semibold text-white">
                {t.feedback.recentTitle}
              </h3>
              {approvedFeedback.length === 0 ? (
                <p className="mt-3 text-xs text-slate-400">{t.feedback.emptyList}</p>
              ) : (
                <div className="mt-3 space-y-3">
                  {approvedFeedback.slice(0, 3).map((item) => {
                    const matched = apps.find((a) => a.id === item.appId);
                    const appLabel =
                      item.appId === 'general'
                        ? t.feedback.generalStudio
                        : matched && !matched.isCustom
                          ? t.apps.catalog[matched.id]?.name ?? item.appName
                          : item.appName;
                    return (
                      <article
                        key={item.id}
                        className="rounded-xl border border-slate-800 bg-[#0a1426] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                          <span className="font-medium text-[#2dd4bf]">{appLabel}</span>
                          <span className="font-mono tabular-nums text-[#e8c468]">
                            {item.rating}/5
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-slate-200">
                          {item.message}
                        </p>
                        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
                          <time className="font-mono tabular-nums" dateTime={item.createdAt}>
                            {item.createdAt}
                          </time>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>

            <ContactInlineCard t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInlineCard({ t }: { t: StudioTranslations }) {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const cleanSubject = sanitizeSingleLine(
    subject || t.contact.inquiryDefaultSubject,
    120
  );
  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(cleanSubject)}`;

  return (
    <div
      id="contact"
      className="rounded-xl border border-slate-800 bg-[#0a1426] p-5"
    >
      <p className="text-xs font-semibold tracking-wide text-[#2dd4bf]">
        {t.contact.eyebrow}
      </p>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#e8c468] hover:text-[#f3d789]"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="break-all">{SITE_CONFIG.email}</span>
          </a>
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Globe className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
            <span>{SITE_CONFIG.domain}</span>
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs font-medium text-slate-200 hover:border-[#d4a843]"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? t.contact.copiedEmail : t.contact.copyEmail}</span>
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <input
          type="text"
          maxLength={120}
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={t.contact.quickSubject}
          aria-label={t.contact.quickSubject}
          className="h-9 min-w-[180px] flex-1 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs text-white placeholder:text-slate-500 focus:border-[#2dd4bf] focus:outline-none"
        />
        <a
          href={mailtoHref}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#d4a843] px-4 text-xs font-semibold text-[#060d1b] transition-colors hover:bg-[#e8c468] whitespace-nowrap shrink-0"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.contact.sendEmail}</span>
        </a>
      </div>
    </div>
  );
}
