import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ShieldCheck, Star } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { formatIsoDate, isValidEmail } from '../lib/validation';
import type { BugSeverity, FeedbackItem, FeedbackType } from '../types';

interface FeedbackSectionProps {
  presetAppId: string;
  presetType: FeedbackType;
  presetNonce: number;
}

interface FormErrors {
  appId?: string;
  rating?: string;
  authorName?: string;
  authorEmail?: string;
  title?: string;
  message?: string;
  guardianConfirmed?: string;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  presetAppId,
  presetType,
  presetNonce,
}) => {
  const { language, t } = useLanguage();
  const { apps, categories, feedback, firebaseEnabled, submitFeedback } = useStore();

  const [activeTab, setActiveTab] = useState<FeedbackType>('review');
  const [appId, setAppId] = useState<string>('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [rating, setRating] = useState<number>(0);
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [appVersion, setAppVersion] = useState('');
  const [deviceInfo, setDeviceInfo] = useState('');
  const [severity, setSeverity] = useState<BugSeverity>('medium');
  const [stepsToReproduce, setStepsToReproduce] = useState('');
  const [guardianConfirmed, setGuardianConfirmed] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<FeedbackItem | null>(null);

  useEffect(() => {
    if (presetNonce > 0) {
      setActiveTab(presetType);
      setAppId(presetAppId);
      setSubmittedRecord(null);
      setErrors({});
      setGuardianConfirmed(false);
    }
  }, [presetAppId, presetType, presetNonce]);

  const selectedApp = useMemo(() => apps.find((a) => a.id === appId), [apps, appId]);
  const selectedCategory = useMemo(
    () => categories.find((c) => c.id === categoryId),
    [categories, categoryId]
  );

  const isChildFocused = Boolean(
    ((activeTab === 'review' || activeTab === 'bug') && selectedApp?.isChildFocused) ||
      (activeTab === 'suggestion' && (selectedApp?.isChildFocused || selectedCategory?.isChildFocused))
  );

  const approvedReviews = useMemo(
    () => feedback.filter((item) => item.type === 'review' && item.status === 'approved'),
    [feedback]
  );

  const tabs: FeedbackType[] = ['review', 'bug', 'suggestion', 'general'];

  const resetForm = (nextTab?: FeedbackType) => {
    if (nextTab) setActiveTab(nextTab);
    setRating(0);
    setAuthorName('');
    setAuthorEmail('');
    setTitle('');
    setMessage('');
    setAppVersion('');
    setDeviceInfo('');
    setSeverity('medium');
    setStepsToReproduce('');
    setGuardianConfirmed(false);
    setErrors({});
    setSubmittedRecord(null);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if ((activeTab === 'review' || activeTab === 'bug') && !appId) {
      nextErrors.appId = t.feedback.errors.required;
    }
    if (activeTab === 'review' && (rating < 1 || rating > 5)) {
      nextErrors.rating = t.feedback.errors.ratingRequired;
    }
    if (!authorName.trim()) {
      nextErrors.authorName = t.feedback.errors.required;
    }
    if (authorEmail.trim() && !isValidEmail(authorEmail)) {
      nextErrors.authorEmail = t.feedback.errors.invalidEmail;
    }
    if (!title.trim()) {
      nextErrors.title = t.feedback.errors.required;
    }
    if (!message.trim()) {
      nextErrors.message = t.feedback.errors.required;
    } else if (message.trim().length < 10) {
      nextErrors.message = t.feedback.errors.minLength;
    }
    if (isChildFocused && !guardianConfirmed) {
      nextErrors.guardianConfirmed = t.feedback.errors.guardianRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const created = submitFeedback({
      type: activeTab,
      appId: activeTab === 'review' || activeTab === 'bug' ? appId : undefined,
      categoryId: activeTab === 'suggestion' && categoryId ? categoryId : selectedApp?.categoryId,
      isChildFocused,
      guardianConfirmed: isChildFocused ? guardianConfirmed : false,
      authorName: authorName.trim(),
      authorEmail: authorEmail.trim() || undefined,
      rating: activeTab === 'review' ? rating : undefined,
      title: title.trim(),
      message: message.trim(),
      appVersion: activeTab === 'bug' && appVersion.trim() ? appVersion.trim() : undefined,
      deviceInfo: activeTab === 'bug' && deviceInfo.trim() ? deviceInfo.trim() : undefined,
      severity: activeTab === 'bug' ? severity : undefined,
      stepsToReproduce:
        activeTab === 'bug' && stepsToReproduce.trim() ? stepsToReproduce.trim() : undefined,
    });

    setErrors({});
    setSubmittedRecord(created);
  };

  const getAppName = (id?: string) => apps.find((a) => a.id === id)?.name ?? '';

  const getCategoryName = (id: string) => {
    const cat = categories.find((c) => c.id === id);
    if (!cat) return '';
    return t.categories.items[cat.slug]?.name ?? cat.name;
  };

  const titleLabel =
    activeTab === 'suggestion'
      ? t.feedback.fields.suggestionTitle
      : activeTab === 'general'
        ? t.feedback.fields.generalTopic
        : t.feedback.fields.title;

  const messageLabel =
    activeTab === 'review'
      ? t.feedback.fields.reviewMessage
      : activeTab === 'bug'
        ? t.feedback.fields.bugMessage
        : activeTab === 'suggestion'
          ? t.feedback.fields.suggestionMessage
          : t.feedback.fields.generalMessage;

  return (
    <section id="feedback" className="border-t border-[#D4DDE8] bg-[#E7EDF5] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Intro & moderation discipline column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#856522]">{t.feedback.kicker}</p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-tight tracking-[-0.015em] text-[#071426] text-balance">
              {t.feedback.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46556B] sm:text-base">
              {t.feedback.subtitle}
            </p>

            <div className="mt-5 space-y-3 rounded-lg border border-[#D4DDE8] bg-white p-4 text-sm text-[#334257]">
              <p className="leading-relaxed text-xs sm:text-sm">{t.feedback.moderationNotice}</p>
              <div className="flex items-start gap-2.5 border-t border-[#E6ECF3] pt-3 text-xs leading-relaxed text-[#46556B]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#856522]" aria-hidden="true" />
                <p>{t.apps.childFocusedNotice}</p>
              </div>
            </div>

            {/* Publicly visible APPROVED app reviews only */}
            <div className="mt-4 rounded-lg border border-[#D4DDE8] bg-white p-4">
              <h3 className="font-display text-sm font-semibold text-[#071426]">
                {t.feedback.publishedHeading}
                <span className="ms-2 font-mono text-xs font-normal tabular-nums text-[#607085]">
                  ({approvedReviews.length})
                </span>
              </h3>

              {approvedReviews.length === 0 ? (
                <p className="mt-2 text-xs leading-relaxed text-[#607085]">
                  {t.feedback.publishedEmpty}
                </p>
              ) : (
                <div className="mt-3 divide-y divide-[#E6ECF3]">
                  {approvedReviews.slice(0, 5).map((rev) => (
                    <article key={rev.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-center justify-between gap-3 text-xs text-[#607085]">
                        <span className="font-semibold text-[#071426]">{rev.authorName}</span>
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#856522]">
                          <Star className="h-3.5 w-3.5 fill-[#D4AF62] text-[#D4AF62]" aria-hidden="true" />
                          {rev.rating} {t.feedback.starsOutOfFive}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#607085]">
                        {getAppName(rev.appId)} · {formatIsoDate(rev.createdAt, language)}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-[#071426]">{rev.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#46556B]">{rev.message}</p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 4-form tabbed panel */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#D4DDE8] bg-white p-4 sm:p-6">
              <div
                role="tablist"
                aria-label={t.feedback.kicker}
                className="grid grid-cols-2 gap-1 rounded-md bg-[#EDF1F7] p-1 sm:grid-cols-4"
              >
                {tabs.map((tabKey) => {
                  const active = activeTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => resetForm(tabKey)}
                      className={`min-h-[38px] rounded px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 truncate cursor-pointer ${
                        active
                          ? 'bg-[#071426] text-white'
                          : 'text-[#334257] hover:text-[#071426]'
                      }`}
                    >
                      {t.feedback.tabs[tabKey]}
                    </button>
                  );
                })}
              </div>

              {submittedRecord ? (
                <div className="mt-4 rounded-md border border-[#D4DDE8] bg-[#EDF1F7]/60 p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0E6245]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-xs font-medium text-[#856522]">
                        {t.feedback.statusPendingLabel}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#071426]">
                        {t.feedback.confirmHeading}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#46556B]">
                        {t.feedback.confirmBody}
                      </p>
                      <p className="mt-3 text-xs text-[#607085]">
                        {t.feedback.confirmRef}:{' '}
                        <span className="font-mono font-medium text-[#071426]">
                          {submittedRecord.id}
                        </span>
                      </p>
                      {!firebaseEnabled && (
                        <p className="mt-2 text-xs leading-relaxed text-[#607085]">
                          {t.feedback.confirmStorageNote}
                        </p>
                      )}
                      <button
                        type="button"
                        onClick={() => resetForm()}
                        className="mt-4 inline-flex min-h-[40px] items-center rounded-md bg-[#071426] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0C1F3A] cursor-pointer"
                      >
                        {t.feedback.submitAnother}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                  {(activeTab === 'review' || activeTab === 'bug') && (
                    <div>
                      <label
                        htmlFor="fb-app"
                        className="block text-xs font-medium text-[#071426] sm:text-sm"
                      >
                        {t.feedback.fields.selectApp} <span aria-hidden="true">*</span>
                      </label>
                      <select
                        id="fb-app"
                        value={appId}
                        onChange={(e) => {
                          setAppId(e.target.value);
                          setGuardianConfirmed(false);
                          setErrors((prev) => ({ ...prev, appId: undefined }));
                        }}
                        aria-invalid={Boolean(errors.appId)}
                        className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                      >
                        <option value="">{t.feedback.fields.selectAppPlaceholder}</option>
                        {apps.map((app) => (
                          <option key={app.id} value={app.id}>
                            {app.name}
                            {app.isChildFocused ? ' (Ages 1–10)' : ''}
                          </option>
                        ))}
                      </select>
                      {errors.appId && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                          {errors.appId}
                        </p>
                      )}
                    </div>
                  )}

                  {activeTab === 'suggestion' && (
                    <div>
                      <label
                        htmlFor="fb-category"
                        className="block text-xs font-medium text-[#071426] sm:text-sm"
                      >
                        {t.feedback.fields.selectCategory}
                      </label>
                      <select
                        id="fb-category"
                        value={categoryId}
                        onChange={(e) => {
                          setCategoryId(e.target.value);
                          setGuardianConfirmed(false);
                        }}
                        className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                      >
                        <option value="">{t.feedback.fields.generalOption}</option>
                        {categories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {getCategoryName(cat.id)}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Dynamic Parent / Guardian notice for children-focused applications */}
                  {isChildFocused && (
                    <div className="rounded-md border border-[#D4AF62] bg-[#EDF1F7]/60 p-3.5">
                      <div className="flex items-start gap-2.5">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#856522]"
                          aria-hidden="true"
                        />
                        <div className="text-xs leading-relaxed text-[#334257]">
                          <p className="font-semibold text-[#071426]">
                            {t.feedback.childPrivacyHeading}
                          </p>
                          <p className="mt-1">{t.feedback.childPrivacyBody}</p>
                        </div>
                      </div>

                      <label className="mt-2.5 flex items-start gap-2.5 text-xs text-[#071426] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={guardianConfirmed}
                          onChange={(e) => {
                            setGuardianConfirmed(e.target.checked);
                            setErrors((prev) => ({ ...prev, guardianConfirmed: undefined }));
                          }}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-[#071426]"
                        />
                        <span>{t.feedback.guardianCheckbox}</span>
                      </label>

                      {errors.guardianConfirmed && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-[#9F1239]">
                          {errors.guardianConfirmed}
                        </p>
                      )}
                    </div>
                  )}

                  {activeTab === 'review' && (
                    <fieldset>
                      <legend className="text-xs font-medium text-[#071426] sm:text-sm">
                        {t.feedback.fields.rating} <span aria-hidden="true">*</span>
                      </legend>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((value) => {
                          const selected = value <= rating;
                          return (
                            <button
                              key={value}
                              type="button"
                              onClick={() => {
                                setRating(value);
                                setErrors((prev) => ({ ...prev, rating: undefined }));
                              }}
                              aria-label={`${value} ${t.feedback.starsOutOfFive}`}
                              aria-pressed={rating === value}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D4DDE8] bg-[#F8FAFC] transition-colors hover:border-[#D4AF62] cursor-pointer"
                            >
                              <Star
                                className={`h-4 w-4 ${
                                  selected
                                    ? 'fill-[#D4AF62] text-[#D4AF62]'
                                    : 'text-[#94A3B8]'
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          );
                        })}
                        {rating > 0 && (
                          <span className="ms-2 font-mono text-xs tabular-nums text-[#46556B]">
                            {rating} / 5
                          </span>
                        )}
                      </div>
                      {errors.rating && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                          {errors.rating}
                        </p>
                      )}
                    </fieldset>
                  )}

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fb-name"
                        className="block text-xs font-medium text-[#071426] sm:text-sm"
                      >
                        {isChildFocused
                          ? t.feedback.fields.guardianName
                          : t.feedback.fields.name}{' '}
                        <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="fb-name"
                        type="text"
                        maxLength={80}
                        value={authorName}
                        onChange={(e) => {
                          setAuthorName(e.target.value);
                          setErrors((prev) => ({ ...prev, authorName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.authorName)}
                        className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                      />
                      {errors.authorName && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                          {errors.authorName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="fb-email"
                        className="block text-xs font-medium text-[#071426] sm:text-sm"
                      >
                        {isChildFocused
                          ? t.feedback.fields.emailGuardianOptional
                          : t.feedback.fields.emailOptional}
                      </label>
                      <input
                        id="fb-email"
                        type="email"
                        maxLength={140}
                        value={authorEmail}
                        onChange={(e) => {
                          setAuthorEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, authorEmail: undefined }));
                        }}
                        aria-invalid={Boolean(errors.authorEmail)}
                        className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                      />
                      {errors.authorEmail && (
                        <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                          {errors.authorEmail}
                        </p>
                      )}
                    </div>
                  </div>

                  {activeTab === 'bug' && (
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="fb-severity"
                          className="block text-xs font-medium text-[#071426] sm:text-sm"
                        >
                          {t.feedback.fields.severity}
                        </label>
                        <select
                          id="fb-severity"
                          value={severity}
                          onChange={(e) => setSeverity(e.target.value as BugSeverity)}
                          className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                        >
                          <option value="low">{t.feedback.fields.severityLow}</option>
                          <option value="medium">{t.feedback.fields.severityMedium}</option>
                          <option value="high">{t.feedback.fields.severityHigh}</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="fb-version"
                          className="block text-xs font-medium text-[#071426] sm:text-sm"
                        >
                          {t.feedback.fields.appVersion}
                        </label>
                        <input
                          id="fb-version"
                          type="text"
                          maxLength={30}
                          value={appVersion}
                          onChange={(e) => setAppVersion(e.target.value)}
                          placeholder="e.g. 1.0.0"
                          className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm font-mono text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="fb-device"
                          className="block text-xs font-medium text-[#071426] sm:text-sm"
                        >
                          {t.feedback.fields.deviceInfo}
                        </label>
                        <input
                          id="fb-device"
                          type="text"
                          maxLength={80}
                          value={deviceInfo}
                          onChange={(e) => setDeviceInfo(e.target.value)}
                          placeholder="Chrome / Android"
                          className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="fb-title"
                      className="block text-xs font-medium text-[#071426] sm:text-sm"
                    >
                      {titleLabel} <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fb-title"
                      type="text"
                      maxLength={140}
                      value={title}
                      onChange={(e) => {
                        setTitle(e.target.value);
                        setErrors((prev) => ({ ...prev, title: undefined }));
                      }}
                      aria-invalid={Boolean(errors.title)}
                      className="mt-1 h-10 w-full rounded-md border border-[#D4DDE8] bg-white px-3 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                    />
                    {errors.title && (
                      <p role="alert" className="mt-1 text-xs font-medium text-[#9F1239]">
                        {errors.title}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="fb-message"
                      className="block text-xs font-medium text-[#071426] sm:text-sm"
                    >
                      {messageLabel} <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="fb-message"
                      rows={3}
                      maxLength={3000}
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

                  {activeTab === 'bug' && (
                    <div>
                      <label
                        htmlFor="fb-steps"
                        className="block text-xs font-medium text-[#071426] sm:text-sm"
                      >
                        {t.feedback.fields.stepsToReproduce}
                      </label>
                      <textarea
                        id="fb-steps"
                        rows={2}
                        maxLength={2000}
                        value={stepsToReproduce}
                        onChange={(e) => setStepsToReproduce(e.target.value)}
                        className="mt-1 w-full rounded-md border border-[#D4DDE8] bg-white px-3 py-2 text-sm text-[#0F1D30] focus:border-[#071426] focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="font-mono text-xs text-[#607085]">
                      {t.feedback.statusPendingLabel}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#071426] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0C1F3A] whitespace-nowrap cursor-pointer"
                    >
                      {t.feedback.submitBtn}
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
