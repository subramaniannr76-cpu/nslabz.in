import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Search,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { formatIsoDate, isSafeHttpUrl } from '../lib/validation';
import type { AppItem, FeedbackType } from '../types';
import { CategoryIcon } from './CategoryIcon';
import { ResilientImage } from './ResilientImage';

const ROOM_PLANNER_PREVIEW_IMAGE =
  '/assets/aistudio/b126b9b7-55a3-4d6a-a601-f13da4e04f8c_71a4d091.jpg';

interface AppsSectionProps {
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  onStartFeedbackForApp: (appId: string, type: FeedbackType) => void;
}

export const AppsSection: React.FC<AppsSectionProps> = ({
  selectedCategoryId,
  onSelectCategory,
  onStartFeedbackForApp,
}) => {
  const { language, t } = useLanguage();
  const { categories, apps, feedback } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAppId, setActiveAppId] = useState<string | null>(null);

  const publishedCategories = useMemo(
    () =>
      categories
        .filter((cat) => apps.some((app) => app.categoryId === cat.id && app.status === 'released'))
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [categories, apps]
  );

  const effectiveCategoryId = useMemo(
    () =>
      publishedCategories.some((cat) => cat.id === selectedCategoryId)
        ? selectedCategoryId
        : 'all',
    [publishedCategories, selectedCategoryId]
  );

  const getCategoryName = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    if (!cat) return '';
    return t.categories.items[cat.slug]?.name ?? cat.name;
  };

  const getStatusLabel = (status: AppItem['status']) => {
    if (status === 'released') return t.apps.released;
    if (status === 'in_testing') return t.apps.inTesting;
    return t.apps.comingSoon;
  };

  const getAppShortDescription = (app: AppItem) =>
    t.apps.shortDescriptions?.[app.id] || app.shortDescription;

  const hasAnyReleased = useMemo(() => apps.some((a) => a.status === 'released'), [apps]);

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      const matchesCategory =
        effectiveCategoryId === 'all' || app.categoryId === effectiveCategoryId;
      if (!matchesCategory) return false;
      if (!query) return true;
      const catName = getCategoryName(app.categoryId).toLowerCase();
      return (
        app.name.toLowerCase().includes(query) ||
        app.shortDescription.toLowerCase().includes(query) ||
        getAppShortDescription(app).toLowerCase().includes(query) ||
        catName.includes(query)
      );
    });
  }, [apps, effectiveCategoryId, searchQuery, categories, t]);

  const activeApp = useMemo(
    () => (activeAppId ? apps.find((a) => a.id === activeAppId) ?? null : null),
    [apps, activeAppId]
  );

  const approvedReviewsForActiveApp = useMemo(() => {
    if (!activeApp) return [];
    return feedback.filter(
      (item) => item.type === 'review' && item.status === 'approved' && item.appId === activeApp.id
    );
  }, [feedback, activeApp]);

  useEffect(() => {
    if (!activeApp) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveAppId(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeApp]);

  const renderPrimaryDestination = (app: AppItem, fullWidth = false) => {
    const canOpen = app.status === 'released' && isSafeHttpUrl(app.appUrl);
    const canDownload = app.status === 'released' && isSafeHttpUrl(app.downloadUrl);

    if (canOpen || canDownload) {
      return (
        <div className={`flex flex-wrap items-center gap-3 ${fullWidth ? 'w-full' : ''}`}>
          {canOpen && (
            <a
              href={app.appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-[#D4AF62]/75 bg-[#071426] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#D4AF62] hover:bg-[#0C1F3A] whitespace-nowrap"
            >
              <span>{t.apps.openApp}</span>
              <ExternalLink className="h-4 w-4 text-[#D4AF62]" aria-hidden="true" />
            </a>
          )}
          {canDownload && (
            <a
              href={app.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#071426] px-4 py-2 text-sm font-semibold text-[#071426] transition-colors duration-150 hover:bg-[#F5F6F8] whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{t.apps.downloadApp}</span>
            </a>
          )}
        </div>
      );
    }

    return (
      <span
        className={`inline-flex min-h-[40px] items-center text-xs font-medium text-[#607085] ${
          fullWidth ? 'rounded-md border border-[#DCE1E8] bg-[#F5F6F8] px-4 py-2.5 text-sm' : ''
        }`}
      >
        {fullWidth ? t.apps.comingSoonBtn : getStatusLabel(app.status)}
      </span>
    );
  };

  return (
    <section id="apps" className="border-t border-[#D4DDE8] bg-[#E7EDF5] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#856522]">{t.apps.kicker}</p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-tight tracking-[-0.015em] text-[#071426] text-balance">
              {t.apps.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46556B] sm:text-base">
              {t.apps.subtitle}
            </p>
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#607085]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.apps.searchPlaceholder}
              aria-label={t.apps.searchPlaceholder}
              className="h-10 w-full rounded-md border border-[#D4DDE8] bg-white ps-10 pe-3.5 text-sm text-[#0F1D30] placeholder:text-[#607085] transition-colors focus:border-[#071426] focus:outline-none"
            />
          </div>
        </div>

        {/* Honest catalog note when no live release has shipped yet */}
        {!hasAnyReleased && (
          <div className="mt-5 rounded-md border border-[#D4DDE8] bg-white px-4 py-3 text-sm text-[#334257]">
            {t.apps.honestyNotice}
          </div>
        )}

        {/* Interactive category filter controls (only shown when categories have published apps) */}
        {publishedCategories.length > 0 && (
          <div
            role="tablist"
            aria-label={t.categories.kicker}
            className="mt-5 flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={effectiveCategoryId === 'all'}
              onClick={() => onSelectCategory('all')}
              className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                effectiveCategoryId === 'all'
                  ? 'bg-[#071426] text-white'
                  : 'border border-[#D4DDE8] bg-white text-[#334257] hover:border-[#B0BECE] hover:text-[#071426]'
              }`}
            >
              {t.apps.allCategories}
            </button>
            {publishedCategories.map((cat) => {
              const active = effectiveCategoryId === cat.id;
              const label = t.categories.items[cat.slug]?.name ?? cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat.id)}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#071426] text-white'
                      : 'border border-[#D4DDE8] bg-white text-[#334257] hover:border-[#B0BECE] hover:text-[#071426]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}

        {/* App cards grid */}
        {filteredApps.length === 0 ? (
          <div className="mt-6 rounded-lg border border-[#D4DDE8] bg-white px-6 py-10 text-center">
            <p className="text-sm text-[#46556B]">{t.apps.noResults}</p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                setSearchQuery('');
              }}
              className="mt-3.5 inline-flex min-h-[38px] items-center rounded-md border border-[#071426] px-4 py-1.5 text-xs font-semibold text-[#071426] transition-colors hover:bg-[#EDF1F7] cursor-pointer"
            >
              {t.apps.clearFilters}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map((app) => {
              const categoryName = getCategoryName(app.categoryId);
              const versionText = app.version || t.apps.plannedVersion;
              const statusText = getStatusLabel(app.status);
              const statusColor =
                app.status === 'released' ? 'text-[#0E6245]' : 'text-[#856522]';
              const releaseText = app.releaseDate
                ? formatIsoDate(app.releaseDate, language)
                : t.apps.tba;

              return (
                <article
                  key={app.id}
                  className="flex flex-col justify-between rounded-lg border border-[#D4DDE8] bg-white p-5 transition-colors duration-150 hover:border-[#A8B8CB]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#071426] text-[#D4AF62]">
                        <CategoryIcon icon={app.icon} className="h-5 w-5" />
                      </div>
                      <span className={`text-xs font-semibold ${statusColor}`}>
                        {statusText}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-base font-semibold text-[#071426] sm:text-lg">
                      {app.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#607085]">{categoryName}</p>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#46556B]">
                      {getAppShortDescription(app)}
                    </p>

                    <dl className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#607085]">
                      <div className="flex items-center gap-1">
                        <dt>{t.apps.versionLabel}:</dt>
                        <dd className="font-mono tabular-nums text-[#0F1D30]">{versionText}</dd>
                      </div>
                      <span aria-hidden="true">·</span>
                      <div className="flex items-center gap-1">
                        <dt>{t.apps.releaseDateLabel}:</dt>
                        <dd className="tabular-nums text-[#0F1D30]">{releaseText}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6ECF3] pt-3.5">
                    <button
                      type="button"
                      onClick={() => setActiveAppId(app.id)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-semibold text-[#071426] transition-colors duration-150 hover:text-[#856522] whitespace-nowrap cursor-pointer"
                    >
                      <span>{t.apps.viewDetails}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>

                    {renderPrimaryDestination(app, false)}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible App Detail Modal */}
      {activeApp && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040C18]/70 p-4 backdrop-blur-[2px]"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveAppId(null);
          }}
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#DCE1E8] bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#DCE1E8] bg-white px-6 py-5">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#071426] text-[#D4AF62]">
                  <CategoryIcon icon={activeApp.icon} className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="app-modal-title"
                    className="font-display text-xl font-bold text-[#071426] truncate"
                  >
                    {activeApp.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#607085]">
                    {getCategoryName(activeApp.categoryId)}
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span
                      className={
                        activeApp.status === 'released'
                          ? 'font-semibold text-[#0E6245]'
                          : 'font-semibold text-[#856522]'
                      }
                    >
                      {getStatusLabel(activeApp.status)}
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveAppId(null)}
                aria-label={t.apps.closeModal}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#DCE1E8] text-[#334257] transition-colors hover:bg-[#F5F6F8] hover:text-[#071426] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-7 px-6 py-6">
              {activeApp.isChildFocused && (
                <div className="flex items-start gap-3 rounded-md border border-[#D4AF62]/50 bg-[#F5F6F8] p-4 text-xs leading-relaxed text-[#334257]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#856522]" aria-hidden="true" />
                  <p>{t.apps.childFocusedNotice}</p>
                </div>
              )}

              {activeApp.id === 'app-room-planner' ? (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#071426]">
                    {t.roomPlannerModal.aboutHeading}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#334257]">
                    {t.roomPlannerModal.description}
                  </p>
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-[#334257]">{activeApp.fullDescription}</p>
              )}

              <dl className="grid grid-cols-2 gap-4 border-y border-[#ECEFF3] py-4 text-xs sm:grid-cols-4">
                <div>
                  <dt className="text-[#607085]">{t.apps.statusLabel}</dt>
                  <dd className="mt-1 font-semibold text-[#071426]">
                    {getStatusLabel(activeApp.status)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#607085]">{t.apps.versionLabel}</dt>
                  <dd className="mt-1 font-mono tabular-nums font-medium text-[#071426]">
                    {activeApp.version || t.apps.plannedVersion}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#607085]">{t.apps.releaseDateLabel}</dt>
                  <dd className="mt-1 tabular-nums font-medium text-[#071426]">
                    {activeApp.releaseDate
                      ? formatIsoDate(activeApp.releaseDate, language)
                      : t.apps.tba}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#607085]">{t.apps.platformsLabel}</dt>
                  <dd className="mt-1 font-medium text-[#071426]">
                    {activeApp.id === 'app-room-planner'
                      ? t.roomPlannerModal.platformWeb
                      : activeApp.platforms.length > 0
                        ? activeApp.platforms.join(', ')
                        : '—'}
                  </dd>
                </div>
              </dl>

              {/* Real action destination OR honest Coming Soon indication */}
              <div>{renderPrimaryDestination(activeApp, true)}</div>

              {/* Screenshots / Concept previews */}
              {activeApp.id === 'app-room-planner' ? (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#071426]">
                    {t.roomPlannerModal.previewHeading}
                  </h4>
                  <figure className="mt-3 overflow-hidden rounded-lg border border-[#D4AF62]/65 bg-[#071426]">
                    <ResilientImage
                      src={ROOM_PLANNER_PREVIEW_IMAGE}
                      alt={t.roomPlannerModal.previewAlt}
                      fallbackTitle={activeApp.name}
                      className="block h-auto w-full object-contain"
                    />
                    <figcaption className="border-t border-[#D4AF62]/30 bg-[#071426] px-4 py-2.5 text-xs leading-relaxed text-[#E7EDF5]">
                      {t.roomPlannerModal.previewCaption}
                    </figcaption>
                  </figure>
                </div>
              ) : (
                <div>
                  <h4 className="font-display text-sm font-semibold text-[#071426]">
                    {t.apps.screenshotsHeading}
                  </h4>
                  {activeApp.screenshots.length === 0 ? (
                    <p className="mt-2 text-xs text-[#607085]">{t.apps.noScreenshots}</p>
                  ) : (
                    <div className="mt-3 grid grid-cols-1 gap-4">
                      {activeApp.screenshots.map((shot) => (
                        <figure
                          key={shot.id}
                          className="overflow-hidden rounded-md border border-[#DCE1E8] bg-[#F5F6F8]"
                        >
                          {shot.imageUrl && (
                            <ResilientImage
                              src={shot.imageUrl}
                              alt={shot.caption}
                              fallbackTitle={activeApp.name}
                              className="aspect-[16/9] w-full object-cover"
                            />
                          )}
                          <figcaption className="px-4 py-2.5 text-xs text-[#46556B]">
                            {shot.isConcept && (
                              <span className="font-semibold text-[#856522] me-1.5">
                                {t.apps.conceptLabel} ·
                              </span>
                            )}
                            {shot.caption}
                          </figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Features list */}
              {activeApp.id === 'app-room-planner' ? (
                <>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#071426]">
                      {t.roomPlannerModal.featuresHeading}
                    </h4>
                    <ul className="mt-3 space-y-3 border-t border-[#ECEFF3] pt-3">
                      {t.roomPlannerModal.features.map((feature) => (
                        <li
                          key={`${activeApp.id}-feat-${feature.number}`}
                          className="flex items-start gap-3 rounded-md border border-[#DCE1E8] bg-[#F5F6F8] p-3.5 text-start"
                        >
                          <span className="mt-0.5 shrink-0 font-mono text-xs font-semibold tabular-nums text-[#856522]">
                            {feature.number}.
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#071426]">{feature.title}</p>
                            <p className="mt-1 text-sm leading-relaxed text-[#46556B]">
                              {feature.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#071426]">
                      {t.roomPlannerModal.howToUseHeading}
                    </h4>
                    <ol className="mt-3 space-y-3 border-t border-[#ECEFF3] pt-3">
                      {t.roomPlannerModal.steps.map((step, index) => (
                        <li
                          key={`${activeApp.id}-step-${index}`}
                          className="rounded-md border border-[#DCE1E8] bg-white p-3.5 text-start"
                        >
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-xs font-semibold text-[#856522]">
                              {step.label}
                            </span>
                            <span aria-hidden="true" className="text-xs text-[#607085]">
                              —
                            </span>
                            <p className="text-sm font-semibold text-[#071426]">{step.title}</p>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-[#46556B]">
                            {step.description}
                          </p>
                        </li>
                      ))}
                    </ol>
                  </div>
                </>
              ) : (
                activeApp.features.length > 0 && (
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#071426]">
                      {t.apps.featuresHeading}
                    </h4>
                    <ul className="mt-3 space-y-2 border-t border-[#ECEFF3] pt-3">
                      {activeApp.features.map((feature, index) => (
                        <li
                          key={`${activeApp.id}-feat-${index}`}
                          className="flex items-start gap-3 text-sm text-[#334257]"
                        >
                          <span className="font-mono text-xs tabular-nums text-[#856522] mt-0.5">
                            {String(index + 1).padStart(2, '0')}.
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}

              {/* Approved public reviews for this application */}
              <div className="border-t border-[#ECEFF3] pt-5">
                <h4 className="font-display text-sm font-semibold text-[#071426]">
                  {t.apps.reviewsHeading}
                </h4>
                {approvedReviewsForActiveApp.length === 0 ? (
                  <p className="mt-2 text-xs text-[#607085]">{t.apps.noApprovedReviews}</p>
                ) : (
                  <div className="mt-3 space-y-4">
                    {approvedReviewsForActiveApp.map((review) => (
                      <div key={review.id} className="border-b border-[#ECEFF3] pb-4 last:border-b-0">
                        <div className="flex items-center justify-between gap-3 text-xs text-[#607085]">
                          <span className="font-semibold text-[#071426]">{review.authorName}</span>
                          <span className="inline-flex items-center gap-1 font-mono tabular-nums text-[#856522]">
                            <Star className="h-3.5 w-3.5 fill-[#D4AF62] text-[#D4AF62]" aria-hidden="true" />
                            {review.rating} {t.feedback.starsOutOfFive}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-[#071426]">{review.title}</p>
                        <p className="mt-1 text-sm text-[#46556B]">{review.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Jump to Feedback pre-selected for this application */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#DCE1E8] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const id = activeApp.id;
                    setActiveAppId(null);
                    onStartFeedbackForApp(id, 'suggestion');
                  }}
                  className="min-h-[40px] rounded-md border border-[#DCE1E8] px-3.5 py-2 text-xs font-medium text-[#071426] transition-colors hover:bg-[#F5F6F8] cursor-pointer"
                >
                  {t.apps.suggestFeature}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeApp.id;
                    setActiveAppId(null);
                    onStartFeedbackForApp(id, 'bug');
                  }}
                  className="min-h-[40px] rounded-md border border-[#DCE1E8] px-3.5 py-2 text-xs font-medium text-[#071426] transition-colors hover:bg-[#F5F6F8] cursor-pointer"
                >
                  {t.apps.reportIssue}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeApp.id;
                    setActiveAppId(null);
                    onStartFeedbackForApp(id, 'review');
                  }}
                  className="min-h-[40px] rounded-md border border-[#DCE1E8] px-3.5 py-2 text-xs font-medium text-[#071426] transition-colors hover:bg-[#F5F6F8] cursor-pointer"
                >
                  {t.apps.writeReview}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
