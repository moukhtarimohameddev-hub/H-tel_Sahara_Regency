'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HOTEL_CONFIG, Language } from '../config/hotel';
import { Translations } from '../i18n/translations';
import { EditorialPlate } from './EditorialPlate';

interface ExperienceSectionsProps {
  lang: Language;
  t: Translations;
  onNavigate: (sectionId: string) => void;
  onEventInquiry: () => void;
}

export function HotelIntroSection({
  lang,
  t,
  onNavigate,
}: Omit<ExperienceSectionsProps, 'onEventInquiry'>) {
  const isRtl = lang === 'ar';

  return (
      /* Hotel Introduction (asymmetric Sona aboutus-section evolution) */
      <section className="bg-[#F8F6F1] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 lg:grid-cols-12 lg:items-stretch md:px-10">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#977A48]">
              {t.intro.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-tight text-[#17283B]">
              {t.intro.title}
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#252525]/90">
              {t.intro.p1}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5650]">
              {t.intro.p2}
            </p>

            <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t hairline-navy pt-7">
              {t.intro.highlights.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#5A5650]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-medium text-[#17283B] tabular-nums">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 border-b border-[#17283B] pb-1 text-[13px] font-semibold tracking-[0.05em] text-[#17283B] transition-colors hover:border-[#B99A65] hover:text-[#977A48] cursor-pointer"
              >
                <span>{t.intro.cta}</span>
                {isRtl ? (
                  <ArrowLeft className="h-3.5 w-3.5" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-12 lg:col-span-7 items-stretch">
            <EditorialPlate
              variant="intro-facade"
              className="aspect-[4/5] sm:col-span-7 sm:aspect-auto sm:min-h-[420px]"
              badgeText={t.plateBadges.officialPending}
              label={`${HOTEL_CONFIG.fullName}`}
              sublabel={`${HOTEL_CONFIG.address.street}, ${HOTEL_CONFIG.city}`}
            />
            <EditorialPlate
              variant="intro-courtyard"
              className="aspect-[4/3] sm:col-span-5 sm:aspect-auto sm:min-h-[420px]"
              badgeText={t.plateBadges.officialPending}
              label={HOTEL_CONFIG.starCategoryNote[lang]}
            />
          </div>
        </div>
      </section>
  );
}

export function ExperienceSections({
  t,
  onEventInquiry,
}: Pick<ExperienceSectionsProps, 't' | 'onEventInquiry'>) {
  return (
    <>

      {/* Dining Section */}
      <section className="bg-[#F8F6F1] py-20 md:py-28 border-t hairline-navy">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#977A48]">
              {t.dining.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-tight text-[#17283B]">
              {t.dining.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5650]">
              {t.dining.subtitle}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 items-stretch">
            {t.dining.items.map((item) => (
              <article key={item.plate} className="flex flex-col">
                <EditorialPlate
                  variant={item.plate}
                  className="aspect-[16/10] w-full"
                  badgeText={t.plateBadges.officialPending}
                  label={item.title}
                />
                <div className="mt-6 flex flex-1 flex-col border-b hairline-navy pb-6">
                  <h3 className="font-display text-2xl font-medium text-[#17283B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-[#5A5650]">
                    {item.description}
                  </p>
                  <p className="mt-auto pt-4 text-xs font-medium text-[#977A48]">
                    {item.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities & Services */}
      <section
        id="services"
        className="bg-[#17283B] py-20 md:py-28 text-[#F8F6F1]"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D8C3A5]">
                {t.services.kicker}
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-tight text-[#F8F6F1]">
                {t.services.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#F8F6F1]/78">
                {t.services.subtitle}
              </p>
              <div className="mt-8">
                <EditorialPlate
                  variant="pool-rooftop"
                  className="aspect-[16/10] w-full"
                  badgeText={t.plateBadges.officialPending}
                  label={t.services.items[0].title}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-10 gap-y-0 sm:grid-cols-2 lg:col-span-8 lg:ps-6">
              {t.services.items.map((service) => (
                <div
                  key={service.index}
                  className="border-t border-[#F8F6F1]/14 py-7"
                >
                  <span
                    className="tabular-nums text-xs font-medium text-[#B99A65]"
                    dir="ltr"
                  >
                    {service.index}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#F8F6F1]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#F8F6F1]/76">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Meetings & Events */}
      <section className="bg-[#F1EDE4] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 lg:grid-cols-12 lg:items-stretch md:px-10">
          <div className="lg:col-span-7">
            <EditorialPlate
              variant="events-hall"
              className="aspect-[16/10] h-full w-full"
              badgeText={t.plateBadges.officialPending}
              label={t.events.kicker}
              sublabel={t.events.capacityValue}
            />
          </div>

          <div className="flex flex-col justify-center lg:col-span-5 lg:ps-4">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#977A48]">
              {t.events.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium leading-tight text-[#17283B]">
              {t.events.title}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#252525]/88">
              {t.events.description}
            </p>

            <div className="mt-7 border-y hairline-navy py-5">
              <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#5A5650]">
                {t.events.capacityLabel}
              </p>
              <p className="mt-1 font-display text-2xl font-medium text-[#17283B] tabular-nums">
                {t.events.capacityValue}
              </p>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#5A5650]">
              {t.events.note}
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onEventInquiry}
                className="bg-[#17283B] px-6 py-3.5 text-[13px] font-semibold tracking-[0.05em] text-[#F8F6F1] transition-colors hover:bg-[#B99A65] hover:text-[#17283B] cursor-pointer"
              >
                {t.events.cta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Dakhla */}
      <section
        id="dakhla"
        className="bg-[#F8F6F1] py-20 md:py-28 border-t hairline-navy"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#977A48]">
              {t.destination.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-tight text-[#17283B]">
              {t.destination.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5650]">
              {t.destination.subtitle}
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 items-stretch">
            {t.destination.cards.map((card, idx) => {
              const spanClass =
                idx === 0
                  ? 'lg:col-span-7'
                  : idx === 1
                    ? 'lg:col-span-5'
                    : idx === 2
                      ? 'lg:col-span-5'
                      : 'lg:col-span-7';
              return (
                <article
                  key={card.plate}
                  className={`flex flex-col ${spanClass}`}
                >
                  <EditorialPlate
                    variant={card.plate}
                    className="aspect-[16/10] w-full"
                    badgeText={t.plateBadges.destinationArt}
                    label={card.title}
                  />
                  <div className="mt-4 flex flex-1 flex-col border-b hairline-navy pb-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-medium text-[#17283B]">
                        {card.title}
                      </h3>
                      <span className="text-[12px] text-[#977A48]">
                        {card.distanceNote}
                      </span>
                    </div>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#5A5650]">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
