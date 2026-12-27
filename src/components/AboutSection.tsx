import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { BRAND_IMAGES } from '../data/seedData';
import { ResilientImage } from './ResilientImage';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();
  const { brandProfile } = useStore();

  return (
    <section id="about" className="bg-[#EDF1F7] py-12 lg:py-16">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial visual + clearly framed tagline + optional founder section */}
          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-lg border border-[#D4DDE8] bg-white">
              <ResilientImage
                src={BRAND_IMAGES.aboutCraft}
                alt={t.about.imageAlt}
                fallbackTitle="NS Labz.in"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="divide-y divide-[#E3E9F1] rounded-lg border border-[#D4DDE8] bg-white px-5 py-1">
              <div className="py-4">
                <p className="text-xs font-medium text-[#856522]">{t.about.taglineLabel}</p>
                <p className="mt-1.5 font-display text-base font-semibold leading-snug text-[#071426] text-balance">
                  “{t.meta.tagline}”
                </p>
                <p className="mt-1.5 text-xs text-[#607085]">{t.meta.madeInIndia}</p>
              </div>

              {/* Optional Founder section — intentionally left blank until filled in by the owner */}
              <div className="py-4">
                <p className="text-xs font-medium text-[#856522]">{t.about.founderLabel}</p>
                {brandProfile.founderName ? (
                  <>
                    <p className="mt-1 font-display text-sm font-semibold text-[#071426]">
                      {brandProfile.founderName}
                    </p>
                    {brandProfile.founderNote && (
                      <p className="mt-1 text-xs leading-relaxed text-[#46556B]">
                        {brandProfile.founderNote}
                      </p>
                    )}
                  </>
                ) : (
                  <p className="mt-1 text-sm text-[#607085]">{t.about.founderPlaceholder}</p>
                )}
              </div>
            </div>
          </div>

          {/* Mission narrative + numbered engineering principles */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#856522]">{t.about.kicker}</p>
            <h2 className="mt-2 font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-bold leading-tight tracking-[-0.015em] text-[#071426] text-balance">
              {t.about.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#0F1D30] sm:text-[17px] max-w-[62ch]">
              {t.about.lead}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#46556B] sm:text-base max-w-[65ch]">
              {t.about.body}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {t.about.principles.map((principle) => (
                <div
                  key={principle.number}
                  className="rounded-lg border border-[#D4DDE8] bg-white p-4"
                >
                  <h3 className="font-display text-sm font-semibold text-[#071426] sm:text-base">
                    <span className="me-2 font-mono text-xs font-medium tabular-nums text-[#856522]">
                      {principle.number}
                    </span>
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#46556B] sm:text-sm">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
