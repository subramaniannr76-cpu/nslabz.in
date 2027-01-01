import { Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { LegalDocType, NavSectionId, StudioTranslations } from '../types/studio';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  t: StudioTranslations;
  onNavigate: (section: NavSectionId) => void;
  onOpenLegal: (doc: LegalDocType) => void;
}

function MadeInIndiaBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-300">
      <span
        aria-hidden="true"
        className="inline-flex h-2 w-5 overflow-hidden rounded-[2px] border border-slate-600/60"
      >
        <span className="h-full w-1/3 bg-[#FF9933]" />
        <span className="h-full w-1/3 bg-white" />
        <span className="h-full w-1/3 bg-[#138808]" />
      </span>
      <span>{label}</span>
    </span>
  );
}

export function Footer({ t, onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#040914]">
      <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Column 1: Brand, tagline, single Made in India badge */}
          <div className="space-y-3">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
              aria-label={`${SITE_CONFIG.brandName} — ${t.nav.home}`}
            >
              <BrandLogo size="footer" />
            </a>
            <div>
              <p className="text-sm font-bold text-white">{SITE_CONFIG.brandName}</p>
              <p className="mt-1 text-xs text-slate-400">{t.footer.tagline}</p>
            </div>
            <div>
              <MadeInIndiaBadge label={t.footer.madeInIndia} />
            </div>
          </div>

          {/* Column 2: Explore & Legal Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-wide text-[#e8c468]">
              {t.footer.exploreHeading}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-slate-300 transition-colors hover:text-[#2dd4bf]"
                >
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('categories');
                  }}
                  className="text-slate-300 transition-colors hover:text-[#2dd4bf]"
                >
                  {t.nav.categories}
                </a>
              </li>
              <li>
                <a
                  href="#apps"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('apps');
                  }}
                  className="text-slate-300 transition-colors hover:text-[#2dd4bf]"
                >
                  {t.footer.appsAndTools}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-slate-300 transition-colors hover:text-[#2dd4bf]"
                >
                  {t.footer.privacyPolicy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-slate-300 transition-colors hover:text-[#2dd4bf]"
                >
                  {t.footer.termsConditions}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('disclaimer')}
                  className="text-slate-300 transition-colors hover:text-[#2dd4bf]"
                >
                  {t.footer.disclaimer}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Developer Credit (no public Admin button, no duplicate badge) */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#e8c468]">
              {t.footer.contactHeading}
            </h3>
            <div className="space-y-2.5 text-sm">
              <div>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-[#e8c468]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#2dd4bf]" aria-hidden="true" />
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>
              </div>
              <p className="text-xs text-slate-400">{t.footer.developerCredit}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-800/80 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>{t.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-slate-300"
            >
              {t.footer.cookieNotice}
            </button>
            <span aria-hidden="true">·</span>
            <span>{SITE_CONFIG.domain}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
