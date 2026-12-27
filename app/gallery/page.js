import PageHero from '@/components/PageHero';
import SectionHeading from '@/components/SectionHeading';
import FadeIn from '@/components/FadeIn';
import GalleryGrid from '@/components/GalleryGrid';
import { galleryImages } from '@/lib/data';

export const metadata = {
  title: 'Gallery',
  description:
    'Take a look inside Charan Fitness — our premium gym floor, equipment, and training atmosphere in Bengaluru.',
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
