import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { BRAND_IMAGES } from '../data/seedData';
import { SUPPORTED_LANGUAGES } from '../i18n/languages';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigateSection: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateSection }) => {
  const { t } = useLanguage();
  const { categories, apps } = useStore();

  const publishedCategoriesCount = categories.filter((cat) =>
    apps.some((app) => app.categoryId === cat.id && app.status === 'released')
  ).length;

  const stats = [
    ...(publishedCategoriesCount > 0
      ? [
          {
            value: String(publishedCategoriesCount).padStart(2, '0'),
            label: t.hero.statCategoriesLabel,
            detail: t.hero.statCategoriesDetail,
          },
        ]
      : []),
    {
      value: String(SUPPORTED_LANGUAGES.length),
      label: t.hero.statLanguagesLabel,
      detail: t.hero.statLanguagesDetail,
    },
    {
      value: t.hero.statCadenceValue,
      label: t.hero.statCadenceLabel,
      detail: t.hero.statCadenceDetail,
    },
    {
      value: '100%',
      label: t.hero.statModerationLabel,
      detail: t.hero.statModerationDetail,
    },
  ];

  return (
    <section
      id="home"
      className="bg-[#071426] text-[#F6F7F9]"
    >
      <div className="mx-auto max-w-[1200px] px-4 pt-14 pb-14 sm:px-6 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary headline column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#D4AF62] tracking-[0.01em]">
              {t.hero.kicker.replace('NS LABZ', 'NS labz')}
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.2rem,3.9vw,3.45rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white text-balance">
              {t.meta.tagline}
            </h1>
            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#C2CDDB] tracking-[0.005em] sm:text-[17px]">
              {t.hero.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigateSection('apps')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#D4AF62] px-6 py-3 text-sm font-semibold text-[#071426] transition-colors duration-150 hover:bg-[#E0C27D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>

              {publishedCategoriesCount > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigateSection('categories')}
                  className="inline-flex min-h-[44px] items-center border-b border-[#D4AF62]/55 pb-0.5 text-sm font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#D4AF62] hover:text-[#D4AF62] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {t.hero.secondaryCta}
                </button>
              )}
            </div>
          </div>

          {/* Dominant visual anchor */}
          <div className="lg:col-span-6">
            <div className="relative h-72 overflow-hidden rounded-lg border border-[#1E3A63] bg-[#0C1F3A] sm:h-96 lg:h-full lg:min-h-[410px]">
              <ResilientImage
                src={BRAND_IMAGES.heroWorkspace}
                alt={t.hero.imageAlt}
                fallbackTitle="NS Labz.in"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426]/45 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-width factual editorial strip */}
        <div
          className={`mt-14 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-[#163055] pt-8 sm:grid-cols-3 lg:mt-16 ${
            stats.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          }`}
        >
          {stats.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="font-mono text-2xl font-medium tabular-nums text-[#D4AF62] sm:text-[26px]">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-white">{item.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#95A6BC]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
