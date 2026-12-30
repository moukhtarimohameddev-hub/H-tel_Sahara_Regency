import type { Metadata, Viewport } from 'next';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#17283B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Sahara Regency Dakhla – Hôtel à Dakhla, Maroc',
  description:
    "Découvrez l'Hôtel Sahara Regency sur l'Avenue El Oualaa à Dakhla, Maroc. Chambres et suites, restaurant, terrasse, espace bien-être et demandes de séjour.",
  keywords: [
    'Sahara Regency Dakhla',
    'Hotel Dakhla Morocco',
    'Accommodation in Dakhla',
    'Hotel in Dakhla',
    'Hôtel Dakhla Maroc',
    'Hébergement Dakhla',
  ],
  openGraph: {
    type: 'website',
    siteName: 'Sahara Regency Dakhla',
    title: 'Sahara Regency Dakhla – Hôtel à Dakhla, Maroc',
    description:
      "Hospitalité marocaine contemporaine sur l'Avenue El Oualaa à Dakhla. Découvrez les chambres, services et envoyez votre demande de séjour.",
    locale: 'fr_MA',
    alternateLocale: ['en_GB', 'ar_MA'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sahara Regency Dakhla – Hôtel à Dakhla, Maroc',
    description:
      "Hospitalité marocaine contemporaine sur l'Avenue El Oualaa à Dakhla, Maroc.",
  },
};

const hotelJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: 'Hôtel Sahara Regency',
  alternateName: 'Sahara Regency Dakhla',
  description:
    "Hôtel situé sur l'Avenue El Oualaa à Dakhla, Maroc, disposant de 82 chambres et suites, restaurant, terrasse et espaces de réunion.",
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Avenue El Oualaa',
    addressLocality: 'Dakhla',
    postalCode: '73000',
    addressCountry: 'MA',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 23.7021,
    longitude: -15.9281,
  },
  telephone: '+212528931666',
  faxNumber: '+212528930006',
  numberOfRooms: 82,
  availableLanguage: ['French', 'English', 'Arabic'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
        />
      </head>
      <body className="bg-[#F8F6F1] text-[#252525] antialiased">
        {children}
      </body>
    </html>
  );
}
