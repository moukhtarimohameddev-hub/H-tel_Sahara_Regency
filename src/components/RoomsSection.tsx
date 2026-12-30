'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { Language, ROOM_CATEGORIES, RoomCategoryConfig } from '../config/hotel';
import { Translations } from '../i18n/translations';
import { EditorialPlate } from './EditorialPlate';

interface RoomsSectionProps {
  lang: Language;
  t: Translations;
  onInquireRoom: (roomId: RoomCategoryConfig['id']) => void;
}

type RoomFilter = 'all' | 'rooms' | 'suites';

export function RoomsSection({ lang, t, onInquireRoom }: RoomsSectionProps) {
  const [filter, setFilter] = useState<RoomFilter>('all');
  const [selectedRoom, setSelectedRoom] = useState<RoomCategoryConfig | null>(null);
  const isRtl = lang === 'ar';

  const visibleRooms =
    filter === 'all'
      ? ROOM_CATEGORIES
      : ROOM_CATEGORIES.filter((room) => room.group === filter);

  useEffect(() => {
    if (!selectedRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRoom(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRoom]);

  const filterButtons: Array<{ key: RoomFilter; label: string }> = [
    { key: 'all', label: t.rooms.filterAll },
    { key: 'rooms', label: t.rooms.filterRooms },
    { key: 'suites', label: t.rooms.filterSuites },
  ];

  return (
    <section
      id="chambres"
      className="bg-[#F1EDE4] py-20 md:py-28 border-t hairline-navy"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* Section Header + Interactive Filter */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#977A48]">
              {t.rooms.kicker}
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-tight text-[#17283B]">
              {t.rooms.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5A5650]">
              {t.rooms.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.rooms.title}
            className="flex items-center gap-6 border-b hairline-navy pb-2 shrink-0"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                type="button"
                role="tab"
                aria-selected={filter === btn.key}
                onClick={() => setFilter(btn.key)}
                className={`relative pb-2 -mb-[9px] text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === btn.key
                    ? 'text-[#17283B] border-b-2 border-[#B99A65]'
                    : 'text-[#5A5650] hover:text-[#17283B]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Room Categories Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch">
          {visibleRooms.map((room) => (
            <article
              key={room.id}
              className="group flex h-full flex-col bg-[#F8F6F1] border hairline-navy transition-colors duration-200 hover:border-[#B99A65]"
            >
              <button
                type="button"
                onClick={() => setSelectedRoom(room)}
                className="block w-full text-start overflow-hidden cursor-pointer"
                aria-label={`${t.rooms.viewDetails}: ${room.title[lang]}`}
              >
                <EditorialPlate
                  variant={room.plate}
                  className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.03]"
                  badgeText={t.plateBadges.officialPending}
                  label={room.title[lang]}
                />
              </button>

              <div className="flex flex-1 flex-col p-6 md:p-7">
                {room.inventoryNote && (
                  <p className="text-[12px] text-[#977A48]">
                    {room.inventoryNote[lang]}
                  </p>
                )}
                <h3 className="mt-2 font-display text-2xl font-medium text-[#17283B]">
                  {room.title[lang]}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-[#5A5650]">
                  {room.shortDescription[lang]}
                </p>

                <p className="mt-4 border-t hairline-navy pt-4 text-[12px] text-[#5A5650]">
                  {room.viewNote[lang]}
                </p>
                <p className="mt-1 text-[12px] font-medium text-[#17283B]">
                  {t.rooms.rateNotice}
                </p>

                <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(room)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#17283B] border-b border-[#17283B]/40 pb-0.5 transition-colors hover:border-[#B99A65] hover:text-[#977A48] whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.rooms.viewDetails}</span>
                    {isRtl ? (
                      <ArrowLeft className="h-3.5 w-3.5" />
                    ) : (
                      <ArrowRight className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onInquireRoom(room.id)}
                    className="text-[12px] font-semibold tracking-[0.04em] text-[#977A48] hover:text-[#17283B] whitespace-nowrap cursor-pointer"
                  >
                    {t.rooms.inquireCategory}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-[#5A5650]">
          {t.rooms.verificationNote}
        </p>
      </div>

      {/* Room Details Modal (replaces Sona room-details.html) */}
      {selectedRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-detail-title"
        >
          <div
            className="absolute inset-0 bg-[#0E1B29]/75 backdrop-blur-xs"
            onClick={() => setSelectedRoom(null)}
          />
          <div className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#F8F6F1] border hairline-navy md:grid-cols-12 shadow-2xl">
            <div className="md:col-span-5">
              <EditorialPlate
                variant={selectedRoom.plate}
                className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-full"
                badgeText={t.plateBadges.officialPending}
                label={selectedRoom.title[lang]}
              />
            </div>

            <div className="flex flex-col p-7 md:col-span-7 md:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  {selectedRoom.inventoryNote && (
                    <p className="text-xs font-medium text-[#977A48]">
                      {selectedRoom.inventoryNote[lang]}
                    </p>
                  )}
                  <h3
                    id="room-detail-title"
                    className="mt-1 font-display text-3xl font-medium text-[#17283B]"
                  >
                    {selectedRoom.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  aria-label={t.rooms.close}
                  className="inline-flex h-10 w-10 items-center justify-center text-[#5A5650] hover:text-[#17283B] shrink-0 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#252525]">
                {selectedRoom.fullDescription[lang]}
              </p>

              <div className="mt-6 border-t hairline-navy pt-5">
                <h4 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#977A48]">
                  {t.rooms.featuresTitle}
                </h4>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#252525]">
                  {selectedRoom.features.map((feat) => (
                    <li key={feat.en} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 rounded-full bg-[#B99A65]"
                      />
                      <span>{feat[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 text-xs text-[#5A5650] border-t hairline-navy pt-4">
                {t.rooms.rateNotice} · {selectedRoom.viewNote[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedRoom.id;
                    setSelectedRoom(null);
                    onInquireRoom(id);
                  }}
                  className="bg-[#17283B] px-6 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#F8F6F1] transition-colors hover:bg-[#B99A65] hover:text-[#17283B] cursor-pointer"
                >
                  {t.rooms.inquireCategory}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  className="px-4 py-3 text-[13px] font-medium text-[#5A5650] hover:text-[#17283B] cursor-pointer"
                >
                  {t.rooms.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
