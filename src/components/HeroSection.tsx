'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Users } from 'lucide-react';
import { Language } from '../config/hotel';
import { Translations } from '../i18n/translations';
import { EditorialPlate } from './EditorialPlate';

interface HeroSectionProps {
  lang: Language;
  t: Translations;
  onStartInquiry: (prefill?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }) => void;
  onNavigate: (sectionId: string) => void;
}

export function HeroSection({
  lang,
  t,
  onStartInquiry,
  onNavigate,
}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const slides = t.hero.slides;
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartInquiry({ checkIn, checkOut, guests });
  };

  const slide = slides[activeSlide];

  return (
    <section
      id="top"
      className="relative bg-[#17283B] text-[#F8F6F1]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Hero showcase"
    >
      {/* Full-bleed atmospheric slide canvas */}
      <div className="relative min-h-[76vh] md:min-h-[82vh] flex items-center overflow-hidden pt-20 pb-28 md:pb-24">
        {slides.map((item, idx) => (
          <div
            key={item.plate}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <EditorialPlate
              variant={item.plate}
              priority={idx === 0}
              className="h-full w-full"
              showCornerFrame={false}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E1B29]/82 via-[#0E1B29]/50 to-[#0E1B29]/24 rtl:bg-gradient-to-l" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E1B29]/72 via-transparent to-[#0E1B29]/45" />
          </div>
        ))}

        {/* Dominant editorial focal copy */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D8C3A5]">
              {slide.kicker}
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.4rem,4.8vw,4.25rem)] font-medium leading-[1.08] text-[#F8F6F1]">
              {slide.headline}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F8F6F1]/84 md:text-[17px]">
              {slide.subline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onStartInquiry()}
                className="inline-flex items-center justify-center bg-[#B99A65] px-7 py-3.5 text-[13px] font-semibold tracking-[0.06em] text-[#17283B] transition-colors duration-150 hover:bg-[#D8C3A5] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {slide.ctaPrimary}
              </button>

              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    activeSlide === 0
                      ? 'chambres'
                      : activeSlide === 1
                        ? 'services'
                        : 'dakhla',
                  )
                }
                className="inline-flex items-center gap-2 border-b border-[#D8C3A5]/60 pb-1 text-[13px] font-medium tracking-[0.05em] text-[#F8F6F1] transition-colors hover:border-[#D8C3A5] hover:text-[#D8C3A5] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{slide.ctaSecondary}</span>
                {isRtl ? (
                  <ArrowLeft className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          {/* Slide controls */}
          <div className="mt-14 flex items-center justify-between gap-6 border-t border-[#F8F6F1]/14 pt-6 md:mt-16">
            <div className="flex items-center gap-3">
              {slides.map((s, idx) => (
                <button
                  key={s.plate}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`${t.hero.slideLabel} ${idx + 1}`}
                  aria-current={idx === activeSlide ? 'true' : undefined}
                  className={`h-px transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-12 bg-[#D8C3A5]'
                      : 'w-6 bg-[#F8F6F1]/35 hover:bg-[#F8F6F1]/65'
                  }`}
                />
              ))}
              <span
                className="ms-2 tabular-nums text-xs text-[#D8C3A5]/85"
                dir="ltr"
              >
                0{activeSlide + 1} / 0{slides.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={isRtl ? handleNext : handlePrev}
                aria-label={t.hero.prevSlide}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F6F1]/22 text-[#F8F6F1]/90 transition-colors hover:border-[#B99A65] hover:text-[#D8C3A5] cursor-pointer"
              >
                {isRtl ? (
                  <ArrowRight className="h-4 w-4" />
                ) : (
                  <ArrowLeft className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={isRtl ? handlePrev : handleNext}
                aria-label={t.hero.nextSlide}
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F8F6F1]/22 text-[#F8F6F1]/90 transition-colors hover:border-[#B99A65] hover:text-[#D8C3A5] cursor-pointer"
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

      {/* Full-width architectural inquiry bar below hero split (zero cheap booking card clutter) */}
      <div className="relative z-20 border-t border-[#D8C3A5]/20 bg-[#101C2A]">
        <form
          onSubmit={handleQuickSubmit}
          className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#F8F6F1]/12 px-5 md:grid-cols-4 md:divide-y-0 md:divide-x md:divide-[#F8F6F1]/12 rtl:md:divide-x-reverse md:px-10"
        >
          <label className="flex flex-col gap-1.5 py-4 md:pe-6">
            <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#D8C3A5]/85">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.quickBar.checkIn}
            </span>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-sm text-[#F8F6F1] scheme-dark focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 py-4 md:px-6">
            <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#D8C3A5]/85">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.quickBar.checkOut}
            </span>
            <input
              type="date"
              value={checkOut}
              min={checkIn || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              className="bg-transparent text-sm text-[#F8F6F1] scheme-dark focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5 py-4 md:px-6">
            <span className="flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#D8C3A5]/85">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              {t.hero.quickBar.guests}
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="bg-[#101C2A] text-sm text-[#F8F6F1] focus:outline-none"
            >
              <option value="1">{t.hero.quickBar.guestOption}</option>
              {[2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={String(n)}>
                  {n} {t.hero.quickBar.guestsOption}
                </option>
              ))}
            </select>
          </label>

          <div className="flex items-center py-4 md:ps-6">
            <button
              type="submit"
              className="w-full border border-[#B99A65] bg-transparent px-5 py-3 text-[12px] font-semibold tracking-[0.08em] text-[#D8C3A5] transition-colors hover:bg-[#B99A65] hover:text-[#17283B] whitespace-nowrap cursor-pointer"
            >
              {t.hero.quickBar.submit}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
