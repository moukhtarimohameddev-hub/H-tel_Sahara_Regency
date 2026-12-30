'use client';

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { HOTEL_CONFIG, Language, ROOM_CATEGORIES } from '../config/hotel';
import { Translations } from '../i18n/translations';

export interface InquiryPrefill {
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  roomPreference?: string;
  message?: string;
  nonce: number;
}

interface InquiryContactSectionProps {
  lang: Language;
  t: Translations;
  prefill: InquiryPrefill | null;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomPreference: string;
  message: string;
}

type FormErrors = Partial<Record<'fullName' | 'email' | 'phone' | 'dates' | 'guests', string>>;

export function InquiryContactSection({
  lang,
  t,
  prefill,
}: InquiryContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
    roomPreference: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setSubmittedRef(null);
    setForm((prev) => ({
      ...prev,
      checkIn: prefill.checkIn ?? prev.checkIn,
      checkOut: prefill.checkOut ?? prev.checkOut,
      guests: prefill.guests ?? prev.guests,
      roomPreference: prefill.roomPreference ?? prev.roomPreference,
      message: prefill.message ?? prev.message,
    }));
  }, [prefill]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = t.contact.form.errors.fullName;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      next.email = t.contact.form.errors.email;
    }
    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 7) {
      next.phone = t.contact.form.errors.phone;
    }
    if (form.checkIn && form.checkOut && form.checkOut <= form.checkIn) {
      next.dates = t.contact.form.errors.dates;
    }
    const guestCount = Number(form.guests);
    if (!Number.isFinite(guestCount) || guestCount < 1 || guestCount > 20) {
      next.guests = t.contact.form.errors.guests;
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const code = `SR-${new Date().getFullYear()}-${String(
        Math.floor(1000 + Math.random() * 9000),
      )}`;
      setSubmittedRef(code);
      setSubmitting(false);
    }, 350);
  };

  const roomLabel =
    ROOM_CATEGORIES.find((r) => r.id === form.roomPreference)?.title[lang] ??
    t.contact.form.roomAny;

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `Sahara Regency Dakhla — ${t.contact.form.title} (${submittedRef ?? ''})`,
    );
    const body = encodeURIComponent(
      [
        `${t.contact.form.fullName}: ${form.fullName}`,
        `${t.contact.form.email}: ${form.email}`,
        `${t.contact.form.phone}: ${form.phone}`,
        `${t.contact.form.checkIn}: ${form.checkIn || '-'}`,
        `${t.contact.form.checkOut}: ${form.checkOut || '-'}`,
        `${t.contact.form.guests}: ${form.guests}`,
        `${t.contact.form.roomPreference}: ${roomLabel}`,
        `${t.contact.form.message}: ${form.message || '-'}`,
      ].join('\n'),
    );
    return `mailto:${HOTEL_CONFIG.directoryEmail.value}?subject=${subject}&body=${body}`;
  })();

  const inputBase =
    'mt-2 w-full border border-[#17283B]/18 bg-[#F8F6F1] px-4 py-3 text-sm text-[#252525] placeholder:text-[#5A5650]/65 transition-colors focus:border-[#B99A65] focus:outline-none';

  return (
    <section
      id="contact"
      className="bg-[#F8F6F1] py-20 md:py-28 border-t hairline-navy"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#977A48]">
            {t.contact.kicker}
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-tight text-[#17283B]">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5A5650]">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          {/* Contact details & Map */}
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div className="border hairline-navy bg-[#F1EDE4] p-7 md:p-8">
              <h3 className="font-display text-2xl font-medium text-[#17283B]">
                {t.contact.infoTitle}
              </h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3 border-b hairline-navy pb-4">
                  <MapPin className="mt-0.5 h-4 w-4 text-[#977A48] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#5A5650]">
                      {t.contact.addressLabel}
                    </dt>
                    <dd className="mt-1 text-[#252525]">
                      {HOTEL_CONFIG.address.street}, {HOTEL_CONFIG.address.city}{' '}
                      {HOTEL_CONFIG.address.postalCode}, {HOTEL_CONFIG.country[lang]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-b hairline-navy pb-4">
                  <Phone className="mt-0.5 h-4 w-4 text-[#977A48] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#5A5650]">
                      {t.contact.phoneLabel}
                    </dt>
                    <dd className="mt-1 space-y-1">
                      <a
                        href={HOTEL_CONFIG.phone.href}
                        dir="ltr"
                        className="inline-block font-medium text-[#17283B] tabular-nums hover:text-[#977A48]"
                      >
                        {HOTEL_CONFIG.phone.display}
                      </a>
                      <p className="text-xs text-[#5A5650]" dir="ltr">
                        {t.contact.faxLabel}: {HOTEL_CONFIG.fax.display}
                      </p>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-b hairline-navy pb-4">
                  <Mail className="mt-0.5 h-4 w-4 text-[#977A48] shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#5A5650]">
                      {t.contact.emailLabel}
                    </dt>
                    <dd className="mt-1">
                      <span dir="ltr" className="text-[#252525] tabular-nums">
                        {HOTEL_CONFIG.directoryEmail.value}
                      </span>
                      <p className="mt-1 text-xs text-[#977A48]">
                        {t.contact.emailUnconfirmedNote}
                      </p>
                    </dd>
                  </div>
                </div>

                <div>
                  <dt className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#5A5650]">
                    {t.contact.coordinatesLabel}
                  </dt>
                  <dd className="mt-1 tabular-nums text-[#252525]" dir="ltr">
                    {HOTEL_CONFIG.coordinates.display}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 border-t hairline-navy pt-4 text-xs leading-relaxed text-[#5A5650]">
                {t.contact.whatsappPendingNote}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={HOTEL_CONFIG.phone.href}
                  className="inline-flex items-center justify-center gap-2 bg-[#17283B] px-5 py-3 text-[12px] font-semibold tracking-[0.05em] text-[#F8F6F1] transition-colors hover:bg-[#B99A65] hover:text-[#17283B] whitespace-nowrap"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.contact.callNow}</span>
                </a>

                <a
                  href={HOTEL_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#17283B]/30 px-5 py-3 text-[12px] font-semibold tracking-[0.05em] text-[#17283B] transition-colors hover:border-[#B99A65] hover:text-[#977A48] whitespace-nowrap"
                >
                  <span>{t.contact.openInMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map centered on verified coordinates */}
            <div className="overflow-hidden border hairline-navy bg-[#F1EDE4]">
              <iframe
                title="Sahara Regency Dakhla — Google Maps"
                src={HOTEL_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 md:h-72"
              />
            </div>
          </div>

          {/* Validated Reservation Inquiry Form */}
          <div className="border hairline-navy bg-white p-7 md:p-10 lg:col-span-7">
            <h3 className="font-display text-2xl font-medium text-[#17283B] md:text-3xl">
              {t.contact.form.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5A5650]">
              {t.contact.form.disclaimer}
            </p>

            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 border border-[#B99A65] bg-[#F8F6F1] p-6 md:p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 text-[#977A48] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-display text-2xl font-medium text-[#17283B]">
                      {t.contact.form.success.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#252525]">
                      {t.contact.form.success.body}
                    </p>
                    <p className="mt-4 text-xs text-[#5A5650]">
                      {t.contact.form.success.referenceLabel}:{' '}
                      <span className="font-medium text-[#17283B] tabular-nums" dir="ltr">
                        {submittedRef}
                      </span>
                    </p>

                    <dl className="mt-5 grid grid-cols-1 gap-3 border-t hairline-navy pt-4 text-xs sm:grid-cols-2">
                      <div>
                        <dt className="text-[#5A5650]">{t.contact.form.fullName}</dt>
                        <dd className="mt-0.5 font-medium text-[#17283B]">{form.fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-[#5A5650]">{t.contact.form.roomPreference}</dt>
                        <dd className="mt-0.5 font-medium text-[#17283B]">{roomLabel}</dd>
                      </div>
                      <div>
                        <dt className="text-[#5A5650]">{t.contact.form.checkIn} / {t.contact.form.checkOut}</dt>
                        <dd className="mt-0.5 font-medium text-[#17283B] tabular-nums" dir="ltr">
                          {form.checkIn || '—'} → {form.checkOut || '—'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5A5650]">{t.contact.form.guests}</dt>
                        <dd className="mt-0.5 font-medium text-[#17283B] tabular-nums">{form.guests}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 bg-[#17283B] px-5 py-3 text-xs font-semibold tracking-[0.05em] text-[#F8F6F1] transition-colors hover:bg-[#B99A65] hover:text-[#17283B]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contact.form.success.emailClientCta}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmittedRef(null)}
                        className="border border-[#17283B]/25 px-5 py-3 text-xs font-semibold text-[#17283B] transition-colors hover:border-[#B99A65] cursor-pointer"
                      >
                        {t.contact.form.success.newInquiryCta}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                      {t.contact.form.fullName} *
                    </span>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder={t.contact.form.fullNamePlaceholder}
                      aria-invalid={Boolean(errors.fullName)}
                      className={`${inputBase} ${errors.fullName ? 'border-[#9B2C2C]' : ''}`}
                    />
                    {errors.fullName && (
                      <span className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.fullName}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                      {t.contact.form.email} *
                    </span>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder={t.contact.form.emailPlaceholder}
                      dir="ltr"
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputBase} text-start ${errors.email ? 'border-[#9B2C2C]' : ''}`}
                    />
                    {errors.email && (
                      <span className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </span>
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                      {t.contact.form.phone} *
                    </span>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder={t.contact.form.phonePlaceholder}
                      dir="ltr"
                      aria-invalid={Boolean(errors.phone)}
                      className={`${inputBase} text-start ${errors.phone ? 'border-[#9B2C2C]' : ''}`}
                    />
                    {errors.phone && (
                      <span className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.phone}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                      {t.contact.form.guests} *
                    </span>
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={form.guests}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, guests: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.guests)}
                      className={`${inputBase} tabular-nums ${errors.guests ? 'border-[#9B2C2C]' : ''}`}
                    />
                    {errors.guests && (
                      <span className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.guests}
                      </span>
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                      {t.contact.form.checkIn}
                    </span>
                    <input
                      type="date"
                      value={form.checkIn}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, checkIn: e.target.value }))
                      }
                      className={`${inputBase} tabular-nums`}
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                      {t.contact.form.checkOut}
                    </span>
                    <input
                      type="date"
                      value={form.checkOut}
                      min={form.checkIn || undefined}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, checkOut: e.target.value }))
                      }
                      aria-invalid={Boolean(errors.dates)}
                      className={`${inputBase} tabular-nums ${errors.dates ? 'border-[#9B2C2C]' : ''}`}
                    />
                    {errors.dates && (
                      <span className="mt-1.5 flex items-center gap-1.5 text-xs text-[#9B2C2C]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.dates}
                      </span>
                    )}
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                    {t.contact.form.roomPreference}
                  </span>
                  <select
                    value={form.roomPreference}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        roomPreference: e.target.value,
                      }))
                    }
                    className={inputBase}
                  >
                    <option value="">{t.contact.form.roomAny}</option>
                    {ROOM_CATEGORIES.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.title[lang]}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-xs font-medium tracking-[0.06em] uppercase text-[#17283B]">
                    {t.contact.form.message}
                  </span>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder={t.contact.form.messagePlaceholder}
                    className={inputBase}
                  />
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto bg-[#17283B] px-8 py-4 text-[13px] font-semibold tracking-[0.06em] text-[#F8F6F1] transition-colors hover:bg-[#B99A65] hover:text-[#17283B] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? t.contact.form.submitting : t.contact.form.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
