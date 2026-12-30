import { useEffect, useState } from 'react';
import { Language, RoomCategoryConfig } from './config/hotel';
import { TRANSLATIONS } from './i18n/translations';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RoomsSection } from './components/RoomsSection';
import {
  ExperienceSections,
  HotelIntroSection,
} from './components/ExperienceSections';
import { GallerySection } from './components/GallerySection';
import {
  InquiryContactSection,
  InquiryPrefill,
} from './components/InquiryContactSection';
import { Footer } from './components/Footer';
import { SourcesModal } from './components/SourcesModal';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const param = new URLSearchParams(window.location.search).get('lang');
      if (param === 'fr' || param === 'en' || param === 'ar') return param;
    }
    return 'fr';
  });

  const [prefill, setPrefill] = useState<InquiryPrefill | null>(null);
  const [sourcesOpen, setSourcesOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  // Keep HTML lang, RTL direction, and localized SEO metadata synchronized
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', t.meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', t.meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', t.meta.description);
  }, [lang, t.meta.description, t.meta.title]);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStartInquiry = (data?: {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    roomPreference?: string;
    message?: string;
  }) => {
    if (data) {
      setPrefill({ ...data, nonce: Date.now() });
    }
    scrollToSection('contact');
  };

  const handleRoomInquiry = (roomId: RoomCategoryConfig['id']) => {
    handleStartInquiry({ roomPreference: roomId });
  };

  const handleEventInquiry = () => {
    const messageByLang: Record<Language, string> = {
      fr: 'Demande de devis pour un événement / séminaire (nombre estimé de participants, dates souhaitées et besoins audiovisuels à préciser).',
      en: 'Event / seminar quote request (estimated attendees, preferred dates, and audiovisual needs to be specified).',
      ar: 'طلب عرض سعر لفعالية أو ندوة (يرجى تحديد العدد المتوقع للمشاركين والتواريخ والاحتياجات السمعية البصرية).',
    };
    handleStartInquiry({ message: messageByLang[lang] });
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#252525]">
      <Header
        lang={lang}
        t={t}
        onLanguageChange={setLang}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection
          lang={lang}
          t={t}
          onStartInquiry={handleStartInquiry}
          onNavigate={scrollToSection}
        />

        <HotelIntroSection lang={lang} t={t} onNavigate={scrollToSection} />

        <RoomsSection lang={lang} t={t} onInquireRoom={handleRoomInquiry} />

        <ExperienceSections t={t} onEventInquiry={handleEventInquiry} />

        <GallerySection lang={lang} t={t} />

        <InquiryContactSection lang={lang} t={t} prefill={prefill} />
      </main>

      <Footer
        lang={lang}
        t={t}
        onLanguageChange={setLang}
        onNavigate={scrollToSection}
        onOpenSources={() => setSourcesOpen(true)}
      />

      <SourcesModal
        lang={lang}
        t={t}
        open={sourcesOpen}
        onClose={() => setSourcesOpen(false)}
      />
    </div>
  );
}
