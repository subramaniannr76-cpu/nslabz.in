import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Blocks,
  Box,
  Cpu,
  ExternalLink,
  GraduationCap,
  Hammer,
  Layers,
  MessageSquarePlus,
  Search,
} from 'lucide-react';
import { STUDIO_CATEGORIES } from '../data/initialData';
import { sanitizeUrl } from '../lib/sanitize';
import type {
  AppItem,
  AppReleaseStatus,
  CategoryId,
  StudioTranslations,
  UpdateItem,
} from '../types/studio';

function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  switch (id) {
    case 'kids-learning':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'everyday-utility':
      return <Blocks className={className} aria-hidden="true" />;
    case 'room-planner':
      return <Box className={className} aria-hidden="true" />;
    case 'woodcut-cnc':
      return <Hammer className={className} aria-hidden="true" />;
    case 'smart-systems':
      return <Cpu className={className} aria-hidden="true" />;
    default:
      return <Layers className={className} aria-hidden="true" />;
  }
}

interface CategoriesProps {
  t: StudioTranslations;
  isRtl: boolean;
  apps: AppItem[];
  onSelectCategory: (id: CategoryId) => void;
}

export function CategoriesSection({
  t,
  isRtl,
  apps,
  onSelectCategory,
}: CategoriesProps) {
  return (
    <section
      id="categories"
      className="bg-[#060d1b] py-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2dd4bf]">
              {t.categories.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.categories.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            {t.categories.description}
          </p>
        </div>

        {/* Clean dark-themed vector-icon cards — zero duplicate hero images */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {STUDIO_CATEGORIES.map((category) => {
            const copy = t.categories.items[category.id];
            const count = apps.filter((a) => a.categoryId === category.id).length;
            const isGold = category.accent === 'gold';
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className="group flex h-full flex-col rounded-xl border border-slate-800 bg-[#0a1426] p-5 text-start transition-colors hover:border-[#d4a843]/70 hover:bg-[#0d1a31]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      isGold
                        ? 'border-[#d4a843]/35 bg-[#d4a843]/10 text-[#e8c468]'
                        : 'border-[#14b8a6]/35 bg-[#14b8a6]/10 text-[#2dd4bf]'
                    }`}
                  >
                    <CategoryIcon id={category.id} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {count} {count === 1 ? t.categories.toolSingular : t.categories.toolPlural}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-white group-hover:text-[#f3d789]">
                  {copy.name}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-400">
                  {copy.desc}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#2dd4bf]">
                  <span>{t.categories.viewApps}</span>
                  {isRtl ? (
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface AppsProps {
  t: StudioTranslations;
  apps: AppItem[];
  selectedCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onGiveFeedbackForApp: (app: AppItem, localizedName: string) => void;
}

const STATUS_COLOR: Record<AppReleaseStatus, string> = {
  live: 'text-[#5eead4]',
  beta: 'text-[#f3d789]',
  in_development: 'text-sky-300',
  planned: 'text-slate-400',
};

export function AppsSection({
  t,
  apps,
  selectedCategory,
  onCategoryChange,
  onGiveFeedbackForApp,
}: AppsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<AppReleaseStatus | 'all'>('all');

  const localizedApps = useMemo(
    () =>
      apps.map((app) => {
        const entry = t.apps.catalog[app.id];
        return {
          raw: app,
          displayName: app.isCustom ? app.name : entry?.name ?? app.name,
          displayDesc: app.isCustom ? app.description : entry?.description ?? app.description,
        };
      }),
    [apps, t]
  );

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedApps.filter(({ raw, displayName, displayDesc }) => {
      if (selectedCategory !== 'all' && raw.categoryId !== selectedCategory) return false;
      if (statusFilter !== 'all' && raw.status !== statusFilter) return false;
      if (q) {
        const hay = `${displayName} ${displayDesc} ${t.categories.items[raw.categoryId].name}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [localizedApps, selectedCategory, statusFilter, searchQuery, t]);

  return (
    <section
      id="apps"
      className="border-t border-slate-800/80 bg-[#081020] py-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#d4a843]">
              {t.apps.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {t.apps.title}
            </h2>
            <p className="mt-1 text-sm text-slate-400">{t.apps.description}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative w-full sm:w-56">
              <Search
                className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.apps.searchPlaceholder}
                className="h-9 w-full rounded-lg border border-slate-700 bg-[#060d1b] ps-9 pe-3 text-xs text-white placeholder:text-slate-500 focus:border-[#2dd4bf] focus:outline-none"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as AppReleaseStatus | 'all')}
              aria-label={t.apps.allStatuses}
              className="h-9 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs font-medium text-slate-200 focus:border-[#2dd4bf] focus:outline-none"
            >
              <option value="all">{t.apps.allStatuses}</option>
              <option value="live">{t.apps.statuses.live}</option>
              <option value="beta">{t.apps.statuses.beta}</option>
              <option value="in_development">{t.apps.statuses.in_development}</option>
              <option value="planned">{t.apps.statuses.planned}</option>
            </select>
          </div>
        </div>

        <div
          className="mt-5 flex flex-wrap items-center gap-1.5 border-b border-slate-800/80 pb-4"
          role="group"
          aria-label={t.categories.eyebrow}
        >
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedCategory === 'all'
                ? 'bg-[#14b8a6] text-[#04111d]'
                : 'bg-[#0a1426] text-slate-300 hover:text-white'
            }`}
          >
            {t.apps.allCategories}
          </button>
          {STUDIO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onCategoryChange(cat.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#14b8a6] text-[#04111d]'
                  : 'bg-[#0a1426] text-slate-300 hover:text-white'
              }`}
            >
              {t.categories.items[cat.id].name}
            </button>
          ))}
        </div>

        {filteredApps.length === 0 ? (
          <div className="mt-6 rounded-xl border border-slate-800 bg-[#0a1426] px-6 py-10 text-center">
            <p className="text-sm text-slate-300">{t.apps.noResults}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
                onCategoryChange('all');
              }}
              className="mt-3 rounded-lg border border-slate-700 px-4 py-1.5 text-xs font-medium text-[#2dd4bf] hover:border-[#2dd4bf]"
            >
              {t.apps.clearFilters}
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredApps.map(({ raw: app, displayName, displayDesc }) => {
              const resolvedUrl = sanitizeUrl(
                app.id === 'woodcut-pro-cnc' ? 'https://woodcut-pro-wheat.vercel.app' : app.url
              );
              const isExternal =
                /^https?:\/\//i.test(resolvedUrl) && !resolvedUrl.startsWith('https://nslabz.in/#');
              const isGold =
                app.categoryId === 'woodcut-cnc' || app.categoryId === 'room-planner';
              return (
                <article
                  key={app.id}
                  className="flex h-full flex-col rounded-xl border border-slate-800 bg-[#0a1426] p-5 transition-colors hover:border-slate-700"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isGold
                          ? 'border-[#d4a843]/35 bg-[#d4a843]/10 text-[#e8c468]'
                          : 'border-[#14b8a6]/35 bg-[#14b8a6]/10 text-[#2dd4bf]'
                      }`}
                    >
                      <CategoryIcon id={app.categoryId} className="h-5 w-5" />
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-1.5 text-xs">
                      <span className={STATUS_COLOR[app.status]}>
                        {t.apps.statuses[app.status]}
                      </span>
                      {app.version && (
                        <>
                          <span className="text-slate-600" aria-hidden="true">·</span>
                          <span className="font-mono text-slate-400 tabular-nums">
                            v{app.version}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-slate-400">
                    {t.categories.items[app.categoryId].name}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {displayName}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                    {displayDesc}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
                    <a
                      href={resolvedUrl}
                      target={isExternal ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#14b8a6] px-3 text-xs font-semibold text-[#04111d] transition-colors hover:bg-[#2dd4bf] whitespace-nowrap shrink-0"
                    >
                      <span>{t.apps.openApp}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onGiveFeedbackForApp(app, displayName)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#060d1b] px-3 text-xs font-medium text-slate-200 transition-colors hover:border-[#d4a843] hover:text-[#f3d789] whitespace-nowrap shrink-0"
                    >
                      <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.apps.giveFeedback}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

interface UpdatesProps {
  t: StudioTranslations;
  updates: UpdateItem[];
}

export function UpdatesSection({ t, updates }: UpdatesProps) {
  return (
    <section
      id="updates"
      className="border-t border-slate-800/80 bg-[#060d1b] py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2dd4bf]">
              {t.updates.eyebrow}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              {t.updates.title}
            </h2>
          </div>
          <p className="text-xs text-slate-400">{t.updates.description}</p>
        </div>

        <div className="mt-5 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {updates.map((item) => {
            const loc = item.isCustom ? undefined : t.updates.items[item.id];
            return (
              <article
                key={item.id}
                className="grid gap-1.5 py-4 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <div className="flex items-center gap-2 text-xs text-slate-400 md:col-span-3">
                  <time className="font-mono tabular-nums" dateTime={item.date}>
                    {item.date}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#e8c468]">{t.updates.types[item.category]}</span>
                </div>
                <div className="md:col-span-9">
                  <h3 className="text-sm font-semibold text-white">
                    {loc?.title ?? item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {loc?.summary ?? item.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
