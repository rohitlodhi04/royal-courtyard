import heroImg from '../assets/hero.jpg'
export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center">
      <img
        src={heroImg}
        alt="Wedding venue garden decorated for a celebration"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 text-center text-ivory px-6 max-w-3xl">
        <p className="uppercase tracking-[0.3em] text-gold text-sm mb-4">
          Weddings &amp; Celebrations
        </p>
        <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-6">
          Where Your Forever Begins
        </h1>
        <p className="text-lg md:text-xl mb-10 text-ivory/90">
          A graceful garden venue for weddings, receptions and
          unforgettable family celebrations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="bg-gold text-maroon font-semibold px-8 py-3 rounded hover:bg-ivory transition-colors"
          >
            Book a Venue Visit
          </a>
          <a
            href="#packages"
            className="border border-ivory px-8 py-3 rounded hover:bg-ivory hover:text-maroon transition-colors"
          >
            View Packages
          </a>
        </div>
      </div>
    </section>
  )
}