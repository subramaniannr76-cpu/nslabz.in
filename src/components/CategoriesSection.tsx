import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { CategoryIcon } from './CategoryIcon';
import { ResilientImage } from './ResilientImage';
import type { AppCategory } from '../types';

interface CategoriesSectionProps {
  onExploreCategory: (categoryId: string) => void;
}

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onExploreCategory }) => {
  const { t } = useLanguage();
  const { categories, apps } = useStore();

  const publishedCategories = categories
    .filter((category) =>
      apps.some((app) => app.categoryId === category.id && app.status === 'released')
    )
    .sort((a, b) => a.displayOrder - b.displayOrder);

  if (publishedCategories.length === 0) {
    return null;
  }

  const getLocalized = (cat: AppCategory) => {
    const localized = t.categories.items[cat.slug];
    return {
      name: localized ? localized.name : cat.name,
      description: localized ? localized.description : cat.description,
    };
  };

  const getCategoryStats = (categoryId: string) => {
    const categoryApps = apps.filter((app) => app.categoryId === categoryId);
    const released = categoryApps.filter((app) => app.status === 'released').length;
    const planned = categoryApps.length - released;
    return { released, planned, total: categoryApps.length };
  };

  return (
    <section id="categories" className="border-t border-[#D4DDE8] bg-[#E7EDF5] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#856522]">{t.categories.kicker}</p>
          <h2 className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-tight tracking-[-0.015em] text-[#071426] text-balance">
            {t.categories.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46556B] sm:text-base">
            {t.categories.subtitle}
          </p>
        </div>

        {/* Asymmetric responsive bento grid featuring WoodCut Pro */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {publishedCategories.map((category) => {
            const { name, description } = getLocalized(category);
            const stats = getCategoryStats(category.id);
            const isFeatured = Boolean(category.featured && category.previewImage);

            const statusSummary =
              stats.released > 0
                ? `${stats.released} ${stats.released === 1 ? t.categories.releasedSingular : t.categories.releasedPlural}${
                    stats.planned > 0 ? ` · ${stats.planned} ${t.categories.plannedLabel}` : ''
                  }`
                : `${t.apps.comingSoon}${stats.planned > 0 ? ` · ${stats.planned} ${t.categories.plannedLabel}` : ''}`;

            if (isFeatured) {
              return (
                <article
                  key={category.id}
                  className="grid grid-cols-1 overflow-hidden rounded-lg border border-[#DCE1E8] bg-[#071426] text-white md:col-span-2 sm:grid-cols-12"
                >
                  <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#D4AF62]/40 bg-[#0C1F3A] text-[#D4AF62]">
                          <CategoryIcon icon={category.icon} className="h-5 w-5" />
                        </div>
                        <p className="text-xs font-medium text-[#D4AF62] tabular-nums">
                          {statusSummary}
                        </p>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                        {name}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#C2CDDB] max-w-[48ch]">
                        {description}
                      </p>
                    </div>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => onExploreCategory(category.id)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#D4AF62] px-5 py-2.5 text-sm font-semibold text-[#071426] transition-colors duration-150 hover:bg-[#E0C27D] whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.categories.exploreBtn}</span>
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="relative h-56 bg-[#0C1F3A] sm:col-span-5 sm:h-auto">
                    <ResilientImage
                      src={category.previewImage!}
                      alt={name}
                      fallbackTitle={name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </article>
              );
            }

            return (
              <article
                key={category.id}
                className="flex flex-col justify-between rounded-lg border border-[#D4DDE8] bg-white p-5 transition-colors duration-150 hover:border-[#B0BECE]"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#D4DDE8] bg-[#EDF1F7] text-[#071426]">
                      <CategoryIcon icon={category.icon} className="h-5 w-5" />
                    </div>
                    <p className="text-xs font-medium text-[#607085] tabular-nums">
                      {statusSummary}
                    </p>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-[#071426]">
                    {name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#46556B]">{description}</p>

                  {category.isChildFocused && (
                    <p className="mt-2.5 text-xs font-medium text-[#856522]">
                      {t.categories.childSafeNote}
                    </p>
                  )}
                </div>

                <div className="mt-4 border-t border-[#E6ECF3] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onExploreCategory(category.id)}
                    className="group inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#071426] transition-colors duration-150 hover:text-[#856522] whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.categories.exploreBtn}</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#856522] transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
