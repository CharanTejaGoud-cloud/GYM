import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import GalleryGrid from '@/components/GalleryGrid';
import { galleryImages } from '@/lib/data';

export const metadata = {
  title: 'Gym Gallery & Training Facility Photos',
  description:
    'Explore the Charan Fitness gym gallery. See our premium training facility, strength equipment, workout spaces, and fitness atmosphere in Bengaluru.',
  alternates: {
    canonical: '/gallery',
  },
  openGraph: {
    title: 'Gym Gallery & Training Facility Photos | Charan Fitness',
    description:
      'Take a look inside Charan Fitness — premium gym equipment, training spaces, and a motivating fitness environment.',
    url: '/gallery',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Charan Fitness gym floor and training equipment',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gym Gallery & Training Facility Photos | Charan Fitness',
    description:
      'See inside the Charan Fitness gym and training facility in Bengaluru.',
    images: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

const extraImages = [
  {
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80',
    alt: 'Strength training zone with barbells and racks',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1200&q=80',
    alt: 'Athlete preparing for a deadlift',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1200&q=80',
    alt: 'Focused workout session inside the gym',
    span: 'md:col-span-2',
  },
];

const allImages = [...galleryImages, ...extraImages];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Inside Charan Fitness."
        description="A look at the space, the energy, and the equipment that make Charan Fitness the place to build your strongest self."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
      />

      <section className="section-padding bg-background">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Our Space"
            title="Where Hard Work Happens."
            description="From premium equipment to a high-energy training floor, every corner of Charan Fitness is built to inspire your best workout."
            align="center"
          />
          <FadeIn className="mt-14">
            <GalleryGrid images={allImages} />
          </FadeIn>
        </div>
      </section>
    </>
  );
}
