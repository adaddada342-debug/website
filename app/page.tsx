const services = [
  {
    title: 'Signature Haircut',
    description:
      'A sharp, tailored cut with finishing detail for a clean look that lasts well beyond the chair.',
    detail: '45 min',
  },
  {
    title: 'Beard Sculpt',
    description:
      'Precision shaping, line work, and conditioning designed to sharpen your profile without overdoing it.',
    detail: '30 min',
  },
  {
    title: 'Hot Towel Shave',
    description:
      'A classic straight-razor experience with warm towels and soothing prep for a smooth, polished finish.',
    detail: '35 min',
  },
  {
    title: 'Full Groom',
    description:
      'The complete premium session combining haircut, beard work, and finishing touches for an event-ready result.',
    detail: '60 min',
  },
]

const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/11169557/pexels-photo-11169557.jpeg?cs=srgb&dl=pexels-mk7-bober-41368449-11169557.jpg&fm=jpg',
    alt: 'Barber giving a haircut in a modern barbershop',
  },
  {
    src: 'https://images.pexels.com/photos/2076930/pexels-photo-2076930.jpeg?cs=srgb&dl=pexels-thgusstavo-2076930.jpg&fm=jpg',
    alt: 'Straight razor detail at a barber chair',
  },
  {
    src: 'https://images.pexels.com/photos/10317439/pexels-photo-10317439.jpeg?cs=srgb&dl=pexels-ron-lach-10317439.jpg&fm=jpg',
    alt: 'Barber scissors and razor tools on a wooden surface',
  },
  {
    src: 'https://images.pexels.com/photos/4625626/pexels-photo-4625626.jpeg?cs=srgb&dl=pexels-shkrabaanthony-4625626.jpg&fm=jpg',
    alt: 'Close-up of a fade haircut in progress',
  },
  {
    src: 'https://images.pexels.com/photos/2809652/pexels-photo-2809652.jpeg?cs=srgb&dl=pexels-thgusstavo-2809652.jpg&fm=jpg',
    alt: 'Precision line design being cut into hair',
  },
  {
    src: 'https://images.pexels.com/photos/19664889/pexels-photo-19664889.jpeg?cs=srgb&dl=pexels-kawerodriguess-19664889.jpg&fm=jpg',
    alt: 'Client receiving a premium trim in a dark barber studio',
  },
]

const testimonials = [
  {
    quote:
      'Best cut I have had in years. Clean fade, sharp beard work, and the whole appointment felt premium from start to finish.',
    name: 'Marcus T.',
  },
  {
    quote:
      'I booked before an event and walked out looking polished in under an hour. Easy booking, no fuss, great result.',
    name: 'Daniel R.',
  },
  {
    quote:
      'Attention to detail is unreal. The finish, the atmosphere, and the consistency keep me coming back every month.',
    name: 'Andre W.',
  },
]

export default function Page() {
  return (
    <main className="relative overflow-hidden pb-24 md:pb-0">
      <section
        className="relative isolate min-h-screen overflow-hidden border-b border-white/10"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(8, 7, 6, 0.94) 0%, rgba(8, 7, 6, 0.85) 34%, rgba(8, 7, 6, 0.52) 60%, rgba(8, 7, 6, 0.78) 100%), url('https://images.pexels.com/photos/11169557/pexels-photo-11169557.jpeg?cs=srgb&dl=pexels-mk7-bober-41368449-11169557.jpg&fm=jpg')",
          backgroundPosition: 'center center',
          backgroundSize: 'cover',
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,162,76,0.18),transparent_34%)]" />
        <div className="section-shell relative flex min-h-screen flex-col">
          <header className="flex items-center justify-between py-6 sm:py-8">
            <a href="#" className="text-sm font-semibold uppercase tracking-[0.38em] text-white/80">
              Northline Barbers
            </a>
            <a href="#booking" className="hidden rounded-full border border-[#d4a24c]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.28em] text-[#f2d489] transition hover:border-[#f2d489] hover:text-white md:inline-flex">
              Book Now
            </a>
          </header>

          <div className="flex flex-1 items-center py-14 sm:py-20">
            <div className="max-w-2xl">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.36em] text-white/80">
                Book Your Next Cut
              </p>
              <h1 className="font-display text-6xl leading-[0.92] text-white sm:text-7xl lg:text-[6.6rem]">
                Look Your
                <br />
                Best
              </h1>
              <p className="mt-6 max-w-xl text-base leading-8 text-white/72 sm:text-lg">
                Premium barbering for men who want a cleaner cut, sharper beard, and a booking experience that feels effortless.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#booking" className="gold-button">
                  Book Now
                </a>
                <a href="#services" className="inline-flex items-center rounded-full border border-white/18 px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-white/84 transition hover:border-white/35 hover:bg-white/6">
                  View Services
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60">
                <span>Premium grooming since 2005</span>
                <span>Same-week appointments</span>
                <span>Trusted by 1,200+ clients</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="relative py-20 sm:py-24">
        <div className="section-shell">
          <div className="mb-12 flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#d4a24c]">Our Services</p>
            <h2 className="font-display text-4xl text-white sm:text-5xl">Precision grooming without the clutter.</h2>
            <p className="text-base leading-8 text-white/68">
              Every service is designed to get you in, sharpen your look, and make booking your next visit an easy decision.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="surface-panel flex h-full flex-col rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-[0_22px_55px_rgba(0,0,0,0.42)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#d4a24c]/85">{service.detail}</p>
                <h3 className="mt-5 text-2xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-white/65">{service.description}</p>
                <a href="#booking" className="mt-8 inline-flex w-fit rounded-full border border-[#d4a24c]/35 px-5 py-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#f2d489] transition hover:border-[#f2d489] hover:bg-[#d4a24c]/10 hover:text-white">
                  Book Now
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="relative py-20 sm:py-24">
        <div className="section-shell">
          <div className="mb-12 flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#d4a24c]">Gallery</p>
            <h2 className="font-display text-4xl text-white sm:text-5xl">Work that speaks before you say a word.</h2>
            <p className="text-base leading-8 text-white/68">
              Clean fades, sharp beard lines, and a barbershop atmosphere built around detail, consistency, and confidence.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
              <figure
                key={image.src}
                className={`group relative overflow-hidden rounded-[1.6rem] border border-white/8 bg-[#14110f] ${
                  index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
              >
                <div className={`overflow-hidden ${index === 0 ? 'aspect-[1.7/1]' : 'aspect-[1/1.08]'}`}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_34%,rgba(6,5,4,0.78)_100%)] opacity-80" />
              </figure>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a href="#booking" className="gold-button">
              Book Now
            </a>
          </div>
        </div>
      </section>

      <section id="testimonials" className="relative py-20 sm:py-24">
        <div className="section-shell">
          <div className="mb-12 flex max-w-2xl flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#d4a24c]">Testimonials</p>
            <h2 className="font-display text-4xl text-white sm:text-5xl">Trusted for quality, remembered for the finish.</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.name} className="surface-panel rounded-[1.75rem] p-7">
                <p className="text-3xl leading-none text-[#d4a24c]">"</p>
                <p className="mt-4 text-base leading-8 text-white/72">{testimonial.quote}</p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-white">{testimonial.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="relative pb-24 pt-8 sm:pb-28">
        <div className="section-shell">
          <div className="overflow-hidden rounded-[2rem] border border-[#d4a24c]/18 bg-[linear-gradient(135deg,rgba(212,162,76,0.16),rgba(16,12,9,0.96)_42%,rgba(16,12,9,0.98)_100%)] px-6 py-12 shadow-[0_35px_80px_rgba(0,0,0,0.45)] sm:px-10 sm:py-14 lg:flex lg:items-center lg:justify-between lg:px-14">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.32em] text-[#f2d489]">Ready When You Are</p>
              <h2 className="mt-4 font-display text-4xl text-white sm:text-5xl">Ready to look your best?</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/70">
                Lock in your next appointment and walk in knowing the cut, beard, and finish are already handled.
              </p>
            </div>
            <div className="mt-8 lg:mt-0">
              <a href="#booking" className="gold-button">
                Book Now
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="fixed inset-x-4 bottom-4 z-40 md:hidden">
        <a
          href="#booking"
          className="gold-button flex w-full items-center justify-center rounded-2xl py-4 text-center shadow-[0_18px_45px_rgba(0,0,0,0.48)]"
        >
          Book Now
        </a>
      </div>
    </main>
  )
}
