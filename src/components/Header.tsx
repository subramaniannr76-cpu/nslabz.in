import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useStore } from '../context/StoreContext';
import { getLanguageOption, SUPPORTED_LANGUAGES } from '../i18n/languages';
import type { RouteView } from '../types';
import { EmblemPlaceholder } from './EmblemPlaceholder';

interface HeaderProps {
  activeView: RouteView;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  onNavigateView: (view: RouteView) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  activeSection,
  onNavigateSection,
  onNavigateView,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { categories, apps } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const hasPublishedCategories = useMemo(
    () =>
      categories.some((cat) =>
        apps.some((app) => app.categoryId === cat.id && app.status === 'released')
      ),
    [categories, apps]
  );

  const currentLang = getLanguageOption(language);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const primaryLinks = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    ...(hasPublishedCategories ? [{ id: 'categories', label: t.nav.categories }] : []),
    { id: 'apps', label: t.nav.apps },
    { id: 'updates', label: t.nav.updates },
    { id: 'feedback', label: t.nav.feedback },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleSectionClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  };

  const handleViewClick = (view: RouteView) => {
    setMobileOpen(false);
    onNavigateView(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#163055] bg-[#071426]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleSectionClick('home');
          }}
          className="font-display text-lg font-bold tracking-[0.03em] text-white transition-colors duration-150 hover:text-[#D4AF62] whitespace-nowrap shrink-0"
        >
          NS Labz.in
        </a>

        {/* Zone 2: Primary single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 text-sm font-medium"
        >
          {primaryLinks.map((item) => {
            const isActive = activeView === 'main' && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSectionClick(item.id);
                }}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#D4AF62]'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[1.5px] bg-[#D4AF62]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language switcher, mobile menu button, and prominent top-right official golden emblem slot */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={t.nav.languageLabel}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#244470] bg-[#0C1F3A] px-3 text-xs font-medium text-[#F1F5F9] transition-colors duration-150 hover:border-[#D4AF62]/70 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#D4AF62] shrink-0" aria-hidden="true" />
              <span>{currentLang.shortLabel}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#94A3B8] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <ul
                role="listbox"
                aria-label={t.nav.languageLabel}
                className="absolute end-0 mt-2 w-52 max-h-80 overflow-y-auto rounded-md border border-[#244470] bg-[#071426] py-1 shadow-xl"
              >
                {SUPPORTED_LANGUAGES.map((option) => {
                  const selected = option.code === language;
                  return (
                    <li key={option.code} role="option" aria-selected={selected}>
                      <button
                        type="button"
                        onClick={() => {
                          setLanguage(option.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2.5 text-start text-sm transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'bg-[#0C1F3A] text-[#D4AF62] font-medium'
                            : 'text-[#E2E8F0] hover:bg-[#0C1F3A]/70 hover:text-white'
                        }`}
                      >
                        <span className="truncate">
                          {option.nativeName}
                          {option.code !== 'en' && (
                            <span className="ms-1.5 text-xs text-[#94A3B8]">
                              {option.englishName}
                            </span>
                          )}
                        </span>
                        {selected && (
                          <Check className="h-4 w-4 text-[#D4AF62] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#244470] bg-[#0C1F3A] text-[#F1F5F9] transition-colors duration-150 hover:border-[#D4AF62]/70 xl:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          {/* Official top-right slot for the NS Labz.in golden logo */}
          <EmblemPlaceholder size="header" />
        </div>
      </div>

      {/* Mobile & tablet navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-[#163055] bg-[#071426] xl:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-[1200px] px-4 py-4 sm:px-6"
          >
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {primaryLinks.map((item) => {
                const isActive = activeView === 'main' && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSectionClick(item.id);
                    }}
                    className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#0C1F3A] text-[#D4AF62]'
                        : 'text-[#E2E8F0] hover:bg-[#0C1F3A]/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#163055] pt-3 px-3 text-xs text-[#94A3B8]">
              <button
                type="button"
                onClick={() => handleViewClick('privacy')}
                className={`min-h-[40px] transition-colors hover:text-[#D4AF62] cursor-pointer ${
                  activeView === 'privacy' ? 'text-[#D4AF62]' : ''
                }`}
              >
                {t.nav.privacy}
              </button>
              <button
                type="button"
                onClick={() => handleViewClick('terms')}
                className={`min-h-[40px] transition-colors hover:text-[#D4AF62] cursor-pointer ${
                  activeView === 'terms' ? 'text-[#D4AF62]' : ''
                }`}
              >
                {t.nav.terms}
              </button>
              <button
                type="button"
                onClick={() => handleViewClick('admin')}
                className={`min-h-[40px] transition-colors hover:text-[#D4AF62] cursor-pointer ${
                  activeView === 'admin' ? 'text-[#D4AF62]' : ''
                }`}
              >
                {t.footer.adminLink}
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
