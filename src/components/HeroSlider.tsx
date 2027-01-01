import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_SLIDES, HERO_SLIDE_MEDIA, OFFICIAL_ASSETS, SITE_CONFIG } from '../config/site';
import type { CategoryId, StudioTranslations } from '../types/studio';

interface HeroSliderProps {
  t: StudioTranslations;
  isRtl: boolean;
  onExploreApps: () => void;
  onBrowseCategories: () => void;
  onSelectSlideCategory?: (categoryId: CategoryId) => void;
}

export function HeroSlider({
  t,
  isRtl,
  onExploreApps,
  onBrowseCategories,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<number[]>(() =>
    HERO_SLIDES.length > 1 ? [0, 1] : [0]
  );
  const total = HERO_SLIDES.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, SITE_CONFIG.autoAdvanceMs);
    return () => window.clearInterval(timer);
  }, [total]);

  const nextIndex = (activeIndex + 1) % total;

  useEffect(() => {
    setLoadedIndices((prev) => {
      const next = prev.includes(activeIndex) ? prev : [...prev, activeIndex];
      return next.includes(nextIndex) ? next : [...next, nextIndex];
    });
  }, [activeIndex, nextIndex]);

  return (
    <section
      id="home"
      className="relative flex min-h-[85vh] w-full flex-col justify-center overflow-hidden border-b border-slate-800/80 bg-[#040914] lg:min-h-[calc(100vh-4rem)]"
      aria-label={SITE_CONFIG.brandName}
    >
      {/* Full-bleed HD Auto-Rotating Background Carousel Layer */}
      <div className="absolute inset-0 z-0" aria-live="off">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const shouldRenderMedia =
            idx === 0 || isActive || idx === nextIndex || loadedIndices.includes(idx);
          const media = HERO_SLIDE_MEDIA[slide.id];
          // Workspace photo (a1) contains thin top/bottom letterbox strips; subtle scale crops them cleanly
          const cropClass =
            slide.image === OFFICIAL_ASSETS.slide1Workspace ? 'scale-[1.12]' : '';
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            >
              {shouldRenderMedia && (
                <picture className="block h-full w-full">
                  {media && (
                    <source type="image/webp" srcSet={media.srcSet} sizes={media.sizes} />
                  )}
                  <img
                    src={slide.image}
                    alt={t.hero.slideAlts[slide.categoryId] ?? slide.alt}
                    width={media?.width}
                    height={media?.height}
                    className={`h-full w-full object-cover object-center ${cropClass}`}
                    referrerPolicy="no-referrer"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding={idx === 0 ? 'sync' : 'async'}
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                  />
                </picture>
              )}
            </div>
          );
        })}

        {/* Directional Dark Navy Gradient Overlay — keeps left text sharp & right imagery vibrant */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-10 ${
            isRtl
              ? 'bg-gradient-to-l from-[#040914]/95 via-[#040914]/70 to-[#040914]/15'
              : 'bg-gradient-to-r from-[#040914]/95 via-[#040914]/70 to-[#040914]/15'
          }`}
        />

        {/* Soft Top & Bottom Navy Vignette for clean header & section transitions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-[#040914]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-36 bg-gradient-to-t from-[#040914]/90 via-[#040914]/40 to-transparent"
        />
      </div>

      {/* Strictly Stationary Left-Side Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wider text-[#e8c468]">
            <span className="h-0.5 w-6 bg-[#e8c468]" aria-hidden="true" />
            <span>{SITE_CONFIG.brandName}</span>
          </p>

          <h1 className="mt-4 text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.12] tracking-tight text-white drop-shadow-[0_2px_18px_rgba(4,9,20,0.65)]">
            {t.hero.headline}{' '}
            <span className="text-[#e8c468]">{t.hero.headlineAccent}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 drop-shadow-[0_1px_12px_rgba(4,9,20,0.75)] sm:text-lg">
            {t.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreApps}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#d4a843] px-6 text-sm font-semibold text-[#040914] shadow-lg shadow-black/30 transition-colors hover:bg-[#e8c468] whitespace-nowrap shrink-0"
            >
              <span>{t.hero.exploreApps}</span>
              {isRtl ? (
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onBrowseCategories}
              className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300/45 bg-[#040914]/55 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#e8c468] hover:text-[#f3d789] whitespace-nowrap shrink-0"
            >
              {t.hero.browseCategories}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
