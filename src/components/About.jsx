import aboutImg from '../assets/about.jpg'

export default function About() {
  return (
    <section id="about" className="bg-ivory py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img
          src={aboutImg}
          alt="The Royal Courtyard venue"
          className="w-full h-96 object-cover rounded-lg shadow-lg"
        />

        <div>
          <p className="uppercase tracking-[0.3em] text-gold text-sm mb-3">
            About the Venue
          </p>
          <h2 className="font-serif text-4xl text-maroon mb-6">
            A Garden Made for Celebrations
          </h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            The Royal Courtyard is a premium garden venue designed for weddings,
            receptions and family functions. Open lawns, warm lighting and
            elegant decor create the perfect setting for your special day.
          </p>
          <p className="text-gray-700 mb-8 leading-relaxed">
            From intimate gatherings to grand celebrations, our team helps you
            plan every detail so you can enjoy every moment.
          </p>

          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-serif text-3xl text-maroon">500+</p>
              <p className="text-sm text-gray-600">Guest Capacity</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-maroon">2</p>
              <p className="text-sm text-gray-600">Event Lawns</p>
            </div>
            <div>
              <p className="font-serif text-3xl text-maroon">100+</p>
              <p className="text-sm text-gray-600">Parking Spaces</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}