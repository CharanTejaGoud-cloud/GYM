import { Oswald, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { siteConfig } from '@/lib/site';

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const ogImage = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=80';

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: 'Charan Fitness | Gym, Personal Training & Fitness Center',
    template: '%s | Charan Fitness',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'Charan Fitness',
    'gym',
    'fitness center',
    'personal training',
    'strength training',
    'weight loss programs',
    'muscle building',
    'functional fitness',
    'cardio training',
    'gym membership',
    'fitness transformation',
    'Bengaluru gym',
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Charan Fitness | Gym, Personal Training & Fitness Center',
    description: siteConfig.description,
    url: '/',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: 'website',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'Charan Fitness gym interior with premium training equipment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Charan Fitness | Gym, Personal Training & Fitness Center',
    description: siteConfig.description,
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  category: 'fitness',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#090909',
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  inLanguage: 'en-IN',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
  logo: ogImage,
  email: siteConfig.email,
  telephone: siteConfig.phoneE164,
  // sameAs intentionally omitted until verified social profile URLs are available.
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ExerciseGym'],
  name: siteConfig.name,
  url: siteConfig.url,
  image: ogImage,
  description: siteConfig.description,
  telephone: siteConfig.phoneE164,
  email: siteConfig.email,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.streetAddress,
    addressLocality: siteConfig.address.addressLocality,
    addressRegion: siteConfig.address.addressRegion,
    postalCode: siteConfig.address.postalCode,
    addressCountry: siteConfig.address.addressCountry,
  },
  // Opening hours, geo coordinates, ratings, and reviews are intentionally omitted until verified.
  areaServed: {
    '@type': 'City',
    name: 'Bengaluru',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${oswald.variable} ${dmSans.variable}`}>
      <body className="font-body bg-background text-white antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  );
}
