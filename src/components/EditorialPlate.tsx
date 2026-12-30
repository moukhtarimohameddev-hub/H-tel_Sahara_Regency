import { useState } from 'react';
import { PlateVariant } from '../config/hotel';

interface EditorialPlateProps {
  variant: PlateVariant;
  className?: string;
  badgeText?: string;
  label?: string;
  sublabel?: string;
  showCornerFrame?: boolean;
  priority?: boolean;
  alt?: string;
}

/**
 * Generated high-resolution photography mapped strictly without duplicating
 * photos across sibling cards. Unphotographed categories retain our bespoke
 * architectural linework plates until official hotel photos are supplied.
 */
const VARIANT_IMAGES: Partial<Record<PlateVariant, { src: string; alt: string; position?: string }>> = {
  'hero-lagoon': {
    src: '/src/assets/images/hero_dakhla_lagoon_1798646645899.jpg',
    alt: 'Dakhla lagoon at golden hour with desert peninsula horizon',
    position: 'object-center',
  },
  'hero-architecture': {
    src: '/src/assets/images/hotel_facade_dusk_1798646646508.jpg',
    alt: 'Contemporary Moroccan hotel facade concept at blue hour dusk',
    position: 'object-center',
  },
  'hero-dunes': {
    src: '/src/assets/images/dakhla_white_dune_1798646647337.jpg',
    alt: 'La Dune Blanche meeting the turquoise lagoon in Dakhla, Morocco',
    position: 'object-center',
  },
  'intro-facade': {
    src: '/src/assets/images/hotel_facade_dusk_1798646646508.jpg',
    alt: 'Exterior architectural concept on a palm-lined avenue at dusk',
    position: 'object-center',
  },
  'intro-courtyard': {
    src: '/src/assets/images/dining_moroccan_lounge_1798646647709.jpg',
    alt: 'Contemporary Moroccan arched dining interior concept',
    position: 'object-center',
  },
  'room-standard': {
    src: '/src/assets/images/room_standard_dakhla_1798646941504.jpg',
    alt: 'Standard Room Moroccan interior concept with coastal daylight',
    position: 'object-center',
  },
  'room-junior': {
    src: '/src/assets/images/suite_moroccan_interior_1798646646507.jpg',
    alt: 'Junior Suite Moroccan interior concept overlooking coastal light',
    position: 'object-center',
  },
  'room-senior': {
    src: '/src/assets/images/suite_senior_lounge_1798646941920.jpg',
    alt: 'Senior Suite living room and adjoining bedroom concept overlooking the lagoon',
    position: 'object-center',
  },
  'dining-restaurant': {
    src: '/src/assets/images/dining_moroccan_lounge_1798646647709.jpg',
    alt: 'Hotel restaurant concept with arched walls and brass pendant lights',
    position: 'object-center',
  },
  'dining-terrace': {
    src: '/src/assets/images/rooftop_pool_terrace_1798646646861.jpg',
    alt: 'Rooftop terrace and sunset pool overlooking Dakhla bay',
    position: 'object-center',
  },
  'pool-rooftop': {
    src: '/src/assets/images/rooftop_pool_terrace_1798646646861.jpg',
    alt: 'Rooftop swimming pool concept illuminated by brass lanterns at sunset',
    position: 'object-center',
  },
  'events-hall': {
    src: '/src/assets/images/conference_hall_moroccan_1798646942457.jpg',
    alt: 'Contemporary Moroccan conference hall concept set up for corporate meetings',
    position: 'object-center',
  },
  'dest-dune': {
    src: '/src/assets/images/dakhla_white_dune_1798646647337.jpg',
    alt: 'La Dune Blanche curving into the shallow waters of Dakhla Lagoon',
    position: 'object-center',
  },
  'dest-lagoon': {
    src: '/src/assets/images/hero_dakhla_lagoon_1798646645899.jpg',
    alt: 'Tranquil waters of Dakhla Lagoon at golden hour',
    position: 'object-left',
  },
  'dest-desert': {
    src: '/src/assets/images/dakhla_desert_trails_1798646942545.jpg',
    alt: 'Golden Sahara desert ridges and 4x4 trails near Dakhla',
    position: 'object-center',
  },
  'dest-atlantic': {
    src: '/src/assets/images/dakhla_atlantic_coast_1798646943216.jpg',
    alt: 'Sandstone cliffs and deep navy Atlantic Ocean waves along Dakhla peninsula',
    position: 'object-center',
  },
};

export function EditorialPlate({
  variant,
  className = '',
  badgeText,
  label,
  sublabel,
  showCornerFrame = true,
  priority = false,
  alt,
}: EditorialPlateProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const photo = VARIANT_IMAGES[variant];
  const hasPhoto = Boolean(photo) && !imgFailed;
  const isHero = variant.startsWith('hero-');

  const isDark =
    hasPhoto ||
    variant === 'hero-lagoon' ||
    variant === 'hero-architecture' ||
    variant === 'hero-dunes' ||
    variant === 'events-hall' ||
    variant === 'dest-atlantic' ||
    variant === 'dining-terrace' ||
    variant === 'pool-rooftop';

  const bgGradient = (() => {
    switch (variant) {
      case 'hero-lagoon':
        return 'linear-gradient(150deg, #0E1B29 0%, #17283B 46%, #243C54 76%, #6B5E4A 100%)';
      case 'hero-architecture':
        return 'linear-gradient(160deg, #101E2E 0%, #17283B 55%, #34373D 82%, #8C734B 100%)';
      case 'hero-dunes':
        return 'linear-gradient(145deg, #122131 0%, #1F3347 45%, #846E4E 82%, #D8C3A5 100%)';
      case 'intro-facade':
        return 'linear-gradient(165deg, #EFE9DE 0%, #D8C3A5 100%)';
      case 'intro-courtyard':
        return 'linear-gradient(160deg, #17283B 0%, #243A50 70%, #3E484F 100%)';
      case 'room-standard':
        return 'linear-gradient(155deg, #F3EEE5 0%, #E2D2BA 100%)';
      case 'room-junior':
        return 'linear-gradient(150deg, #EBE2D3 0%, #CEB692 100%)';
      case 'room-senior':
        return 'linear-gradient(150deg, #1D3044 0%, #2F4357 58%, #9A8155 100%)';
      case 'dining-restaurant':
        return 'linear-gradient(155deg, #EFE8DC 0%, #D8C3A5 80%, #C6AB80 100%)';
      case 'dining-terrace':
        return 'linear-gradient(155deg, #111F2E 0%, #1C3147 62%, #8C724A 100%)';
      case 'pool-rooftop':
        return 'linear-gradient(160deg, #122436 0%, #1D3A52 55%, #3B5F74 82%, #B99A65 100%)';
      case 'wellness-spa':
        return 'linear-gradient(155deg, #ECE4D7 0%, #D8C3A5 68%, #BFA47B 100%)';
      case 'events-hall':
        return 'linear-gradient(155deg, #132233 0%, #17283B 60%, #2E3F50 100%)';
      case 'dest-dune':
        return 'linear-gradient(180deg, #DCE3E7 0%, #EDE7DC 46%, #D8C3A5 78%, #BFA174 100%)';
      case 'dest-lagoon':
        return 'linear-gradient(170deg, #1C3B50 0%, #27516A 45%, #8BA1A8 76%, #D8C3A5 100%)';
      case 'dest-desert':
        return 'linear-gradient(165deg, #E8DCC8 0%, #D4B992 50%, #A98453 100%)';
      case 'dest-atlantic':
        return 'linear-gradient(165deg, #112131 0%, #1C354C 48%, #415868 78%, #B99A65 100%)';
    }
  })();

  const strokePrimary = isDark ? 'rgba(216,195,165,0.28)' : 'rgba(23,40,59,0.22)';
  const strokeGold = isDark ? 'rgba(185,154,101,0.52)' : 'rgba(185,154,101,0.6)';
  const textClass = isDark ? 'text-[#F8F6F1]' : 'text-[#17283B]/85';
  const mutedTextClass = isDark ? 'text-[#F8F6F1]/82' : 'text-[#252525]/65';
  const seniorDark = variant === 'room-senior';

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{ background: bgGradient }}
      aria-hidden={!label && !photo}
    >
      {hasPhoto && photo ? (
        <>
          <img
            src={photo.src}
            alt={alt ?? label ?? photo.alt}
            loading={priority || isHero ? 'eager' : 'lazy'}
            decoding={priority || isHero ? 'sync' : 'async'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover ${photo.position ?? 'object-center'}`}
          />
          {/* Measured gradient scrim for WCAG AA legibility on non-hero cards */}
          {!isHero && (badgeText || label || sublabel) && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1B29]/78 via-[#0E1B29]/18 to-[#0E1B29]/36" />
          )}
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute inset-0 editorial-grain opacity-70" />
          <svg
            viewBox="0 0 800 500"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {(variant === 'hero-lagoon' || variant === 'dest-lagoon') && (
              <>
                <circle cx="620" cy="145" r="78" fill="rgba(216,195,165,0.12)" />
                <circle cx="620" cy="145" r="118" fill="none" stroke={strokeGold} strokeWidth="0.7" strokeDasharray="3 5" />
                <path d="M0 305 Q 190 280 390 300 T 800 288 L 800 500 L 0 500 Z" fill="rgba(216,195,165,0.12)" />
                <path d="M0 342 Q 220 318 430 340 T 800 326 L 800 500 L 0 500 Z" fill="rgba(185,154,101,0.14)" />
                <line x1="0" y1="292" x2="800" y2="292" stroke={strokePrimary} strokeWidth="0.75" />
              </>
            )}

            {(variant === 'hero-dunes' || variant === 'dest-dune' || variant === 'dest-desert') && (
              <>
                <path
                  d="M-20 340 C 140 245, 290 240, 440 320 C 560 385, 690 290, 830 250 L 830 520 L -20 520 Z"
                  fill={isDark ? 'rgba(216,195,165,0.14)' : 'rgba(255,252,245,0.48)'}
                />
                <path
                  d="M-20 400 C 190 310, 350 380, 560 315 C 680 280, 760 310, 830 340 L 830 520 L -20 520 Z"
                  fill={isDark ? 'rgba(185,154,101,0.2)' : 'rgba(185,154,101,0.22)'}
                />
                <path
                  d="M-20 340 C 140 245, 290 240, 440 320 C 560 385, 690 290, 830 250"
                  fill="none"
                  stroke={strokeGold}
                  strokeWidth="1"
                />
                <circle cx="215" cy="140" r="46" fill="none" stroke={strokePrimary} strokeWidth="0.7" />
              </>
            )}

            {(variant === 'hero-architecture' || variant === 'intro-facade' || variant === 'events-hall') && (
              <>
                <path d="M120 460 V220 A110 110 0 0 1 340 220 V460" fill="none" stroke={strokeGold} strokeWidth="1.2" />
                <path d="M290 460 V220 A110 110 0 0 1 510 220 V460" fill="none" stroke={strokePrimary} strokeWidth="1" />
                <path d="M460 460 V220 A110 110 0 0 1 680 220 V460" fill="none" stroke={strokeGold} strokeWidth="1.2" />
                <line x1="60" y1="460" x2="740" y2="460" stroke={strokePrimary} strokeWidth="1" />
                <line x1="60" y1="120" x2="740" y2="120" stroke={strokePrimary} strokeWidth="0.6" strokeDasharray="4 6" />
              </>
            )}

            {(variant === 'intro-courtyard' ||
              variant === 'room-standard' ||
              variant === 'room-junior' ||
              variant === 'room-senior' ||
              variant === 'dining-restaurant' ||
              variant === 'dining-terrace' ||
              variant === 'wellness-spa') && (
              <>
                <path
                  d="M270 480 V215 C270 130 335 78 400 78 C465 78 530 130 530 215 V480"
                  fill={seniorDark || isDark ? 'rgba(216,195,165,0.06)' : 'rgba(23,40,59,0.04)'}
                  stroke={strokeGold}
                  strokeWidth="1.2"
                />
                <path
                  d="M300 480 V228 C300 158 348 112 400 112 C452 112 500 158 500 228 V480"
                  fill="none"
                  stroke={strokePrimary}
                  strokeWidth="0.8"
                />
                <line x1="110" y1="380" x2="690" y2="380" stroke={strokePrimary} strokeWidth="0.7" />
                <line x1="400" y1="46" x2="400" y2="112" stroke={strokeGold} strokeWidth="0.7" />
                <circle cx="400" cy="46" r="4" fill="none" stroke={strokeGold} strokeWidth="0.9" />
                <rect x="378" y="238" width="44" height="44" fill="none" stroke={strokeGold} strokeWidth="0.75" />
                <rect
                  x="378"
                  y="238"
                  width="44"
                  height="44"
                  fill="none"
                  stroke={strokeGold}
                  strokeWidth="0.75"
                  transform="rotate(45 400 260)"
                />
              </>
            )}

            {(variant === 'pool-rooftop' || variant === 'dest-atlantic') && (
              <>
                <rect x="140" y="250" width="520" height="150" fill="rgba(248,246,241,0.06)" stroke={strokeGold} strokeWidth="1" />
                <line x1="140" y1="295" x2="660" y2="295" stroke={strokePrimary} strokeWidth="0.7" />
                <line x1="140" y1="335" x2="660" y2="335" stroke={strokePrimary} strokeWidth="0.7" />
                <line x1="140" y1="370" x2="660" y2="370" stroke={strokeGold} strokeWidth="0.6" strokeDasharray="3 5" />
                <path d="M0 190 Q 260 155 520 190 T 800 175" fill="none" stroke={strokePrimary} strokeWidth="0.8" />
              </>
            )}
          </svg>
        </>
      )}

      {/* Subtle architectural inner frame strictly on non-photo blueprint plates */}
      {showCornerFrame && !isHero && !hasPhoto && (
        <div
          className="pointer-events-none absolute inset-4 border"
          style={{
            borderColor: isDark ? 'rgba(216,195,165,0.22)' : 'rgba(23,40,59,0.12)',
          }}
        />
      )}

      {/* Clean caption overlays for non-hero plates */}
      {!isHero && (badgeText || label || sublabel) && (
        <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            {badgeText && !hasPhoto && (
              <span className={`text-[11px] font-medium tracking-[0.14em] uppercase ${mutedTextClass}`}>
                {badgeText}
              </span>
            )}
            {!hasPhoto && (
              <span
                className={`tabular-nums text-[10px] tracking-[0.12em] ${mutedTextClass}`}
                dir="ltr"
              >
                23.70°N · 15.93°W
              </span>
            )}
          </div>

          {(label || sublabel) && (
            <div className="max-w-sm">
              {label && (
                <p className={`font-display text-xl leading-snug md:text-2xl ${textClass}`}>
                  {label}
                </p>
              )}
              {sublabel && (
                <p className={`mt-1 text-xs leading-relaxed ${mutedTextClass}`}>{sublabel}</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
