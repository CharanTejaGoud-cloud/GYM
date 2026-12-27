export const siteConfig = {
  name: 'Charan Fitness',
  legalName: 'Charan Fitness',
  tagline: 'Build Strength. Build Discipline.',
  description:
    'Transform your fitness journey with Charan Fitness. Explore strength training, personal training, weight loss programs and fitness solutions.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://charan-fitness.vercel.app').replace(/\/$/, ''),
  locale: 'en_IN',
  // Verified contact details (provided by the business owner). Update these if details change.
  phone: '+91 63020 17977',
  phoneE164: '+916302017977',
  whatsappNumber: '916302017977',
  email: 'hello@charanfitness.com',
  // Address/hours are displayed as placeholders in the demo site. Confirm before using in production listings.
  address: {
    streetAddress: '2nd Floor, Sunrise Plaza, MG Road',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560001',
    addressCountry: 'IN',
  },
  // No verified geographic coordinates or ratings/reviews are included.
  sameAs: [],
};

export function absoluteUrl(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalized}`;
}
