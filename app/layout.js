import { Oswald, DM_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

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

export const metadata = {
  metadataBase: new URL('https://charan-fitness.vercel.app'),
  title: {
    default: 'Charan Fitness | Build Strength. Build Discipline.',
    template: '%s | Charan Fitness',
  },
  description:
    'Charan Fitness is a premium gym in Bengaluru offering strength training, weight loss, personal training, and world-class facilities. Build your strongest self with us.',
  keywords: [
    'gym',
    'fitness',
    'Charan Fitness',
    'strength training',
    'personal training',
    'weight loss',
    'Bengaluru gym',
    'membership',
  ],
  openGraph: {
    title: 'Charan Fitness | Build Strength. Build Discipline.',
    description:
      'A premium fitness destination built for results. Join Charan Fitness and build your strongest self.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Charan Fitness',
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
      </body>
    </html>
  );
}
