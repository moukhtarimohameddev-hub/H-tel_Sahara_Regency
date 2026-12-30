'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItemConfig, Language } from '../config/hotel';
import { Translations } from '../i18n/translations';
import { EditorialPlate } from './EditorialPlate';

interface GallerySectionProps {
  lang: Language;
  t: Translations;
}

type GalleryFilter = 'all' | 'hotel' | 'rooms' | 'destination';

export function GallerySection({ lang, t }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isRtl = lang === 'ar';

  const items =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + (isRtl ? -1 : 1) + items.length) % items.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + (isRtl ? 1 : -1) + items.length) % items.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isRtl, items.length]);

  const filterOptions: Array<{ key: GalleryFilter; label: string }> = [
    { key: 'all', label: t.gallery.filterAll },
    { key: 'hotel', label: t.gallery.filterHotel },
    { key: 'rooms', label: t.gallery.filterRooms },
    { key: 'destination', label: t.gallery.filterDestination },
  ];

  const activeItem: GalleryItemConfig | null =
    activeIndex !== null ? items[activeIndex] ?? null : null;

  return (
    <section
      id="galerie"
      className="bg-[#F1EDE4] py-20 md:py-28 border-t hairline-navy"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#977A48]">
              {t.gallery.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-tight text-[#17283B]">
              {t.gallery.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5650]">
              {t.gallery.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.gallery.title}
            className="flex flex-wrap items-center gap-5 border-b hairline-navy pb-2 shrink-0"
          >
            {filterOptions.map((opt) => (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={filter === opt.key}
                onClick={() => {
                  setFilter(opt.key);
                  setActiveIndex(null);
                }}
                className={`relative pb-2 -mb-[9px] text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  filter === opt.key
                    ? 'text-[#17283B] border-b-2 border-[#B99A65]'
                    : 'text-[#5A5650] hover:text-[#17283B]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sona-inspired gallery grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative flex flex-col text-start overflow-hidden border hairline-navy bg-[#F8F6F1] transition-colors hover:border-[#B99A65] cursor-pointer"
            >
              <div className="relative w-full overflow-hidden">
                <EditorialPlate
                  variant={item.plate}
                  className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  badgeText={
                    item.sourceType === 'official-required'
                      ? t.gallery.officialPendingLabel
                      : t.gallery.destinationArtLabel
                  }
                  label={item.title[lang]}
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 end-4 inline-flex h-9 w-9 items-center justify-center bg-[#17283B]/80 text-[#F8F6F1] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <h3 className="font-display text-xl font-medium text-[#17283B]">
                  {item.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A5650]">
                  {item.sourceType === 'official-required'
                    ? t.gallery.officialPendingLabel
                    : item.referenceNote ?? t.gallery.destinationArtLabel}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Keyboard-navigable Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1B29]/90 p-4 md:p-10 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={t.gallery.close}
            className="absolute top-5 end-5 inline-flex h-11 w-11 items-center justify-center border border-[#F8F6F1]/25 text-[#F8F6F1] hover:border-[#B99A65] hover:text-[#D8C3A5] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="w-full max-w-4xl">
            <EditorialPlate
              variant={activeItem.plate}
              className="aspect-[16/10] w-full border border-[#D8C3A5]/25"
              badgeText={
                activeItem.sourceType === 'official-required'
                  ? t.gallery.officialPendingLabel
                  : t.gallery.destinationArtLabel
              }
              label={activeItem.title[lang]}
              sublabel={activeItem.caption[lang]}
            />

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[#F8F6F1]">
              <div>
                <p className="font-display text-2xl">{activeItem.title[lang]}</p>
                <p className="mt-1 text-xs text-[#D8C3A5]/85">
                  {activeItem.caption[lang]}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label={t.gallery.prev}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F6F1]/25 text-[#F8F6F1] hover:border-[#B99A65] hover:text-[#D8C3A5] cursor-pointer"
                >
                  {isRtl ? (
                    <ArrowRight className="h-4 w-4" />
                  ) : (
                    <ArrowLeft className="h-4 w-4" />
                  )}
                </button>
                <span className="tabular-nums px-2 text-xs text-[#D8C3A5]" dir="ltr">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  aria-label={t.gallery.next}
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F6F1]/25 text-[#F8F6F1] hover:border-[#B99A65] hover:text-[#D8C3A5] cursor-pointer"
                >
                  {isRtl ? (
                    <ArrowLeft className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
