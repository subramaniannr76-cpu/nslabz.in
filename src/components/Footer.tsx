import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { OFFICIAL_EMBLEM_IMAGE_PATH } from '../data/seedData';
import { OFFICIAL_EMAIL } from '../lib/firebaseConfig';
import type { RouteView } from '../types';
import { EmblemPlaceholder } from './EmblemPlaceholder';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onNavigateView: (view: RouteView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onNavigateView }) => {
  const { t } = useLanguage();
  const { emblemPreviewUrl, categories, apps } = useStore();
  const hasOfficialEmblem = Boolean(emblemPreviewUrl || OFFICIAL_EMBLEM_IMAGE_PATH);
  const hasPublishedCategories = categories.some((cat) =>
    apps.some((app) => app.categoryId === cat.id && app.status === 'released')
  );

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    ...(hasPublishedCategories ? [{ id: 'categories', label: t.nav.categories }] : []),
    { id: 'apps', label: t.nav.apps },
    { id: 'updates', label: t.nav.updates },
    { id: 'feedback', label: t.nav.feedback },
  ];

  return (
    <footer className="border-t border-[#163055] bg-[#071426] text-[#CBD5E1]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand identity + official golden emblem */}
          <div className="md:col-span-5">
            <div className="flex flex-col items-start gap-4">
              <EmblemPlaceholder size="footer" />
              <div>
                <p className="font-display text-lg font-bold tracking-[0.06em] text-white">
                  {t.meta.siteTitle}
                </p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#95A6BC]">
                  <span>{t.meta.madeInIndia}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-3.5 w-3.5 shrink-0 flex-col overflow-hidden rounded-full ring-1 ring-white/25"
                  >
                    <span className="h-1/3 w-full bg-[#FF9933]" />
                    <span className="h-1/3 w-full bg-[#FFFFFF]" />
                    <span className="h-1/3 w-full bg-[#138808]" />
                  </span>
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-[#E2E8F0]">
              “{t.meta.tagline}”
            </p>
            {!hasOfficialEmblem && (
              <p className="mt-3 text-xs text-[#8FA2B8]">{t.emblem.reservedHint}</p>
            )}
          </div>

          {/* Site navigation mirror */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">
              {t.footer.navigationHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(item.id);
                    }}
                    className="text-[#B8C5D6] transition-colors duration-150 hover:text-[#D4AF62]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links & direct contact */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white">
              {t.footer.legalHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('privacy');
                  }}
                  className="text-[#B8C5D6] transition-colors duration-150 hover:text-[#D4AF62]"
                >
                  {t.nav.privacy}
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('terms');
                  }}
                  className="text-[#B8C5D6] transition-colors duration-150 hover:text-[#D4AF62]"
                >
                  {t.nav.terms}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('contact');
                  }}
                  className="text-[#B8C5D6] transition-colors duration-150 hover:text-[#D4AF62]"
                >
                  {t.nav.contact}
                </a>
              </li>
              <li>
                <a
                  href="#admin"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateView('admin');
                  }}
                  className="text-[#B8C5D6] transition-colors duration-150 hover:text-[#D4AF62]"
                >
                  {t.footer.adminLink}
                </a>
              </li>
            </ul>

            <div className="mt-6 border-t border-[#163055] pt-4">
              <p className="text-xs text-[#95A6BC]">{t.footer.emailHeading}</p>
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="mt-1 inline-block font-mono text-sm text-[#D4AF62] transition-colors hover:text-[#E0C27D]"
              >
                {OFFICIAL_EMAIL}
              </a>
              <p className="mt-1.5 text-sm font-medium tracking-[0.01em] text-white">
                Dev: Subramanian NR
              </p>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('home');
                }}
                className="mt-2 inline-block text-xs font-medium text-[#CBD5E1] underline decoration-[#D4AF62]/60 underline-offset-4 transition-colors hover:text-[#D4AF62]"
              >
                Visit NS Labz.in Website
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#163055] pt-6 text-xs text-[#95A6BC] sm:flex-row sm:items-center">
          <p>
            {t.meta.copyright}{' '}
            <span className="ms-1 text-[#CBD5E1]">{t.meta.madeInIndia}</span>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-[#D4AF62] cursor-pointer"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};
