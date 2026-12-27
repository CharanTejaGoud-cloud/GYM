import { siteConfig } from '@/lib/site';

export default function manifest() {
  return {
    name: 'Charan Fitness | Gym, Personal Training & Fitness Center',
    short_name: 'Charan Fitness',
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#090909',
    theme_color: '#090909',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
