import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../config/site';
import type { LanguageCode, NavSectionId, StudioTranslations } from '../types/studio';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  t: StudioTranslations;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_ITEMS: NavSectionId[] = [
  'home',
  'categories',
  'apps',
  'updates',
  'feedback',
  'contact',
];

export function Header({
  t,
  language,
  onLanguageChange,
  activeSection,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const currentLang =
    SUPPORTED_LANGUAGES.find((item) => item.code === language) ?? SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNavClick = (section: NavSectionId) => {
    setMobileOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-800/80 bg-[#050c1d]/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Mobile drawer trigger + clean single-line navigation links */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.close : t.nav.menu}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0a1426] text-slate-200 hover:border-[#2dd4bf] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item;
              return (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? 'border-[#2dd4bf] text-[#2dd4bf]'
                      : 'border-transparent text-slate-300 hover:border-[#d4a843]/60 hover:text-white'
                  }`}
                >
                  {t.nav[item]}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: 20-language selector directly beside the golden 3D NS labz.in logo */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={t.nav.language}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0a1426] px-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#d4a843]/70 hover:text-white whitespace-nowrap shrink-0 sm:px-3"
            >
              <Globe className="h-3.5 w-3.5 text-[#2dd4bf]" aria-hidden="true" />
              <span className="max-w-[78px] truncate sm:max-w-[104px]">
                {currentLang.nativeName}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                  langOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.nav.language}
                className={`absolute top-11 z-50 max-h-80 w-60 overflow-y-auto rounded-xl border border-slate-700/90 bg-[#0a1426] p-1.5 shadow-2xl ${
                  currentLang.dir === 'rtl' ? 'left-0' : 'right-0'
                }`}
              >
                {SUPPORTED_LANGUAGES.map((lang) => {
                  const selected = lang.code === language;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-start text-sm transition-colors ${
                        selected
                          ? 'bg-[#14b8a6]/15 font-semibold text-[#5eead4]'
                          : 'text-slate-200 hover:bg-slate-800/80 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{lang.nativeName}</span>
                      <span className="ms-2 shrink-0 text-xs text-slate-400">
                        {lang.name}
                        {lang.dir === 'rtl' ? ' · RTL' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            aria-label="NS labz.in"
            className="flex shrink-0 items-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2dd4bf]"
          >
            <BrandLogo size="header" />
          </a>
        </div>
      </div>

      {/* Responsive mobile drawer — zero exposed admin/edit controls */}
      {mobileOpen && (
        <div className="border-b border-slate-800 bg-[#050c1d] px-4 py-3 shadow-2xl lg:hidden">
          <nav className="mx-auto flex max-w-md flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item;
              return (
                <a
                  key={item}
                  href={`#${item}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#14b8a6]/15 text-[#2dd4bf]'
                      : 'text-slate-200 hover:bg-slate-800/70'
                  }`}
                >
                  {t.nav[item]}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
