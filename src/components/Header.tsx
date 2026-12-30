'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { HOTEL_CONFIG, Language } from '../config/hotel';
import { Translations } from '../i18n/translations';

interface HeaderProps {
  lang: Language;
  t: Translations;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
}

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
];

export function Header({ lang, t, onLanguageChange, onNavigate }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { id: 'chambres', label: t.nav.rooms },
    { id: 'services', label: t.nav.services },
    { id: 'dakhla', label: t.nav.destination },
    { id: 'galerie', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-[#17283B]/96 backdrop-blur-md border-b border-[#D8C3A5]/18'
            : 'bg-gradient-to-b from-[#0E1B29]/82 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
          {/* Zone 1: Clean single-line brand wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('top');
            }}
            className="font-display text-2xl font-medium tracking-[0.04em] text-[#F8F6F1] whitespace-nowrap shrink-0 md:text-[26px]"
          >
            {HOTEL_CONFIG.brandName}
          </a>

          {/* Zone 2: Concise single-line desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className="relative text-[13px] font-medium tracking-[0.06em] text-[#F8F6F1]/88 transition-colors duration-150 hover:text-[#D8C3A5] whitespace-nowrap shrink-0 after:absolute after:-bottom-1 after:inset-x-0 after:h-px after:origin-center after:scale-x-0 after:bg-[#B99A65] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language switcher + Single primary action */}
          <div className="flex items-center gap-4 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="hidden sm:flex items-center gap-1.5 text-[12px] font-medium"
            >
              {LANGUAGES.map((entry, idx) => (
                <div key={entry.code} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onLanguageChange(entry.code)}
                    aria-pressed={lang === entry.code}
                    className={`px-1 py-0.5 tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === entry.code
                        ? 'text-[#D8C3A5] border-b border-[#B99A65]'
                        : 'text-[#F8F6F1]/68 hover:text-[#F8F6F1]'
                    }`}
                  >
                    {entry.label}
                  </button>
                  {idx < LANGUAGES.length - 1 && (
                    <span aria-hidden="true" className="text-[#F8F6F1]/30">
                      /
                    </span>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden md:inline-flex items-center justify-center border border-[#B99A65] bg-[#B99A65] px-5 py-2.5 text-[12px] font-semibold tracking-[0.06em] text-[#17283B] transition-colors duration-150 hover:bg-[#D8C3A5] hover:border-[#D8C3A5] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.inquire}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menuOpen}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center text-[#F8F6F1] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile off-canvas drawer (RTL aware) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-[#0E1B29]/70 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 end-0 flex w-full max-w-xs flex-col bg-[#17283B] text-[#F8F6F1] border-s border-[#D8C3A5]/18 p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F8F6F1]/12 pb-5">
              <span className="font-display text-2xl tracking-[0.04em]">
                {HOTEL_CONFIG.brandName}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.nav.menuClose}
                className="inline-flex h-10 w-10 items-center justify-center text-[#F8F6F1]/85 hover:text-[#D8C3A5] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-7 flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="border-b border-[#F8F6F1]/10 py-3.5 text-base font-medium text-[#F8F6F1]/90 hover:text-[#D8C3A5]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-7">
              <div className="flex items-center gap-4 text-sm">
                {LANGUAGES.map((entry) => (
                  <button
                    key={entry.code}
                    type="button"
                    onClick={() => onLanguageChange(entry.code)}
                    aria-pressed={lang === entry.code}
                    className={`py-1 tracking-[0.08em] cursor-pointer ${
                      lang === entry.code
                        ? 'text-[#D8C3A5] border-b border-[#B99A65]'
                        : 'text-[#F8F6F1]/68 hover:text-[#F8F6F1]'
                    }`}
                  >
                    {entry.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="mt-6 w-full bg-[#B99A65] px-5 py-3.5 text-sm font-semibold text-[#17283B] transition-colors hover:bg-[#D8C3A5] cursor-pointer"
              >
                {t.nav.inquire}
              </button>

              <div className="mt-6 text-xs text-[#D8C3A5]/80 space-y-1.5">
                <p dir="ltr" className="text-start tabular-nums">
                  {HOTEL_CONFIG.phone.display}
                </p>
                <p>
                  {HOTEL_CONFIG.address.street}, {HOTEL_CONFIG.address.city}
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
