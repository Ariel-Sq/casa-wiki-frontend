import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { getCart } from '@/lib/cart';
import { CartProvider } from '@/components/cart-provider';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { CartDrawer } from '@/components/cart-drawer';
import { WhatsAppFab } from '@/components/whatsapp-fab';
import { JsonLd } from '@/components/json-ld';
import { Analytics } from '@vercel/analytics/next';
import { SITE_INDEXABLE, SITE_URL, WHATSAPP_PHONE } from '@/lib/env';
import {
  CONTACT_EMAIL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  TIKTOK_URL,
} from '@/lib/site';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Casa Wiki — Muebles de álamo macizo artesanales',
    template: '%s · Casa Wiki',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  robots: SITE_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false },
  keywords: [
    'muebles artesanales',
    'mobiliario de autor',
    'muebles de madera',
    'muebles de álamo',
    'casa wiki',
    'decoración',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: SITE_NAME,
    title: 'Casa Wiki — Muebles de álamo macizo artesanales',
    description:
      'Diseño consciente para hogares con alma. Muebles de álamo macizo, fabricación nacional y terminación en laca poliuretánica.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casa Wiki — Muebles de álamo macizo artesanales',
    description:
      'Diseño consciente para hogares con alma. Muebles de álamo macizo, fabricación nacional y terminación en laca poliuretánica.',
  },
};

function organizationSchema() {
  const base = SITE_URL.replace(/\/$/, '');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${base}/#organization`,
        name: SITE_NAME,
        alternateName: 'Casa Wiki',
        url: base,
        logo: `${base}/casa-wiki-logo-oficial.png`,
        image: `${base}/casa-wiki-logo-oficial.png`,
        description: SITE_DESCRIPTION,
        email: CONTACT_EMAIL,
        sameAs: [
          INSTAGRAM_URL,
          FACEBOOK_URL,
          TIKTOK_URL,
          `https://wa.me/${WHATSAPP_PHONE}`,
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer service',
          email: CONTACT_EMAIL,
          telephone: `+${WHATSAPP_PHONE}`,
          areaServed: 'AR',
          availableLanguage: ['es'],
        },
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'AR',
          addressRegion: 'Buenos Aires',
        },
        areaServed: 'AR',
        knowsAbout: [
          'muebles de álamo',
          'mobiliario artesanal',
          'fabricación nacional',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${base}/#website`,
        url: base,
        name: SITE_NAME,
        alternateName: 'Casa Wiki',
        description: SITE_DESCRIPTION,
        inLanguage: 'es-AR',
        publisher: { '@id': `${base}/#organization` },
      },
    ],
  };
}

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [session, cart] = await Promise.all([getServerSession(authOptions), getCart()]);

  return (
    <html lang="es" className={`${playfair.variable} ${jakarta.variable}`}>
      <body>
        <JsonLd data={organizationSchema()} />
        <CartProvider initialCart={cart}>
          <SiteHeader
            user={
              session?.user
                ? { name: session.user.name ?? '', email: session.user.email ?? '' }
                : null
            }
          />
          <main className="min-h-[60vh]">{children}</main>
          <SiteFooter />
          <CartDrawer />
          <WhatsAppFab />
          <Analytics />
        </CartProvider>
      </body>
    </html>
  );
}
