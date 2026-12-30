'use client';

import { HOTEL_CONFIG, Language } from '../config/hotel';
import { Translations } from '../i18n/translations';

interface FooterProps {
  lang: Language;
  t: Translations;
  onLanguageChange: (lang: Language) => void;
  onNavigate: (sectionId: string) => void;
  onOpenSources: () => void;
}

export function Footer({
  lang,
  t,
  onLanguageChange,
  onNavigate,
  onOpenSources,
}: FooterProps) {
  const navLinks = [
    { id: 'chambres', label: t.nav.rooms },
    { id: 'services', label: t.nav.services },
    { id: 'dakhla', label: t.nav.destination },
    { id: 'galerie', label: t.nav.gallery },
    { id: 'contact', label: t.nav.contact },
  ];

  const langOptions: Array<{ code: Language; label: string }> = [
    { code: 'fr', label: 'Français' },
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' },
  ];

  return (
    <footer className="bg-[#17283B] text-[#F8F6F1] border-t border-[#D8C3A5]/20">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-medium tracking-[0.04em] text-[#F8F6F1]">
              {HOTEL_CONFIG.brandName}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F6F1]/74">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F1]/78">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-[#D8C3A5] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8F6F1]/78">
              <li>
                {HOTEL_CONFIG.address.street}, {HOTEL_CONFIG.address.city}{' '}
                {HOTEL_CONFIG.address.postalCode}
              </li>
              <li>
                <a
                  href={HOTEL_CONFIG.phone.href}
                  dir="ltr"
                  className="tabular-nums hover:text-[#D8C3A5] transition-colors"
                >
                  {HOTEL_CONFIG.phone.display}
                </a>
              </li>
              <li className="tabular-nums text-xs text-[#D8C3A5]/78" dir="ltr">
                {HOTEL_CONFIG.coordinates.display}
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-[#D8C3A5]">
              {t.footer.languagesTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {langOptions.map((opt) => (
                <li key={opt.code}>
                  <button
                    type="button"
                    onClick={() => onLanguageChange(opt.code)}
                    className={`transition-colors cursor-pointer ${
                      lang === opt.code
                        ? 'text-[#D8C3A5] underline underline-offset-4'
                        : 'text-[#F8F6F1]/72 hover:text-[#F8F6F1]'
                    }`}
                  >
                    {opt.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#F8F6F1]/14 pt-7 text-xs text-[#F8F6F1]/68 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {t.footer.copyright}
            </p>
            <p className="text-[#F8F6F1]/55">{t.footer.templateAttribution}</p>
          </div>

          <button
            type="button"
            onClick={onOpenSources}
            className="text-start md:text-end text-[#D8C3A5] underline underline-offset-4 hover:text-[#F8F6F1] transition-colors cursor-pointer"
          >
            {t.footer.sourcesLink}
          </button>
        </div>
      </div>
    </footer>
  );
}
