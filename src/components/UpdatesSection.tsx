import React, { useMemo, useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { formatIsoDate } from '../lib/validation';
import { getLocalizedUpdate } from '../i18n/updateTranslations';
import type { UpdateCategory } from '../types';

type FilterKey = 'all' | UpdateCategory;

export const UpdatesSection: React.FC = () => {
  const { language, t } = useLanguage();
  const { updates, apps } = useStore();
  const [filter, setFilter] = useState<FilterKey>('all');

  const filterKeys: FilterKey[] = [
    'all',
    'new_release',
    'new_feature',
    'bug_fix',
    'version_update',
    'announcement',
  ];

  const filteredUpdates = useMemo(() => {
    const list = filter === 'all' ? updates : updates.filter((u) => u.type === filter);
    return [...list].sort((a, b) => (b.date > a.date ? 1 : -1));
  }, [updates, filter]);

  const hasDemoItems = useMemo(() => updates.some((u) => u.isDemonstration), [updates]);

  return (
    <section id="updates" className="border-t border-[#D4DDE8] bg-[#EDF1F7] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#856522]">{t.updates.kicker}</p>
          <h2 className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-tight tracking-[-0.015em] text-[#071426] text-balance">
            {t.updates.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46556B] sm:text-base">
            {t.updates.subtitle}
          </p>
        </div>

        {hasDemoItems && (
          <p className="mt-4 text-xs font-medium text-[#607085]">{t.updates.demoBanner}</p>
        )}

        {/* Filter buttons */}
        <div
          role="tablist"
          aria-label={t.updates.kicker}
          className="mt-5 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {filterKeys.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(key)}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#071426] text-white'
                    : 'bg-white text-[#334257] border border-[#D4DDE8] hover:border-[#A8B8CB] hover:text-[#071426]'
                }`}
              >
                {t.updates.filters[key]}
              </button>
            );
          })}
        </div>

        {/* Clean editorial update rows inside a crisp white card */}
        {filteredUpdates.length === 0 ? (
          <div className="mt-5 rounded-lg border border-[#D4DDE8] bg-white px-5 py-9 text-center text-sm text-[#607085]">
            {t.updates.emptyState}
          </div>
        ) : (
          <div className="mt-5 divide-y divide-[#E3E9F1] overflow-hidden rounded-lg border border-[#D4DDE8] bg-white">
            {filteredUpdates.map((entry) => {
              const relatedApp = entry.relatedAppId
                ? apps.find((a) => a.id === entry.relatedAppId)
                : undefined;
              const localized = getLocalizedUpdate(entry, language);

              return (
                <article
                  key={entry.id}
                  className="grid grid-cols-1 gap-2 px-5 py-4.5 md:grid-cols-12 md:gap-6"
                >
                  <div className="md:col-span-3">
                    <time
                      dateTime={entry.date}
                      className="font-mono text-xs tabular-nums text-[#607085]"
                    >
                      {formatIsoDate(entry.date, language)}
                    </time>
                    <p className="mt-0.5 text-xs font-semibold text-[#071426]">
                      {t.updates.filters[entry.type]}
                    </p>
                    {entry.isDemonstration && (
                      <p className="mt-0.5 text-xs font-medium text-[#856522]">
                        {t.updates.demoTag}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-9">
                    <h3 className="font-display text-base font-semibold leading-snug text-[#071426] sm:text-lg">
                      {localized.title}
                    </h3>
                    {(relatedApp || entry.version) && (
                      <p className="mt-0.5 text-xs text-[#607085]">
                        {relatedApp?.name}
                        {relatedApp && entry.version && (
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                        )}
                        {entry.version && (
                          <span className="font-mono tabular-nums">{entry.version}</span>
                        )}
                      </p>
                    )}
                    <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-[#46556B]">
                      {localized.summary}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
