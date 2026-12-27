import HomePageClient from '@/components/HomePageClient';
import { siteConfig } from '@/lib/site';

export const metadata = {
  title: {
    absolute: 'Charan Fitness | Gym, Personal Training & Fitness Center',
  },
  description: siteConfig.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Charan Fitness | Gym, Personal Training & Fitness Center',
    description: siteConfig.description,
    url: '/',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=80',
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
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
