export const metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-background pt-28">
      <div className="container-shell py-20 text-center">
        <p className="eyebrow mb-5 justify-center">404 Error</p>
        <h1 className="font-display text-5xl font-semibold uppercase tracking-tight text-white sm:text-6xl md:text-7xl">
          Page Not <span className="text-accent">Found</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          The page you are looking for may have been moved or doesn&apos;t exist. Let&apos;s get you back to your fitness journey.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="/" className="btn-primary">Go to Homepage</a>
          <a href="/contact" className="btn-outline">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
