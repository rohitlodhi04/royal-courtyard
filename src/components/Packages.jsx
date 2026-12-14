const packages = [
  {
    name: 'Silver',
    price: '₹1,50,000',
    guests: 'Up to 200 guests',
    features: ['Garden lawn for 1 day', 'Basic stage decoration', 'Parking', 'Power backup'],
    featured: false,
  },
  {
    name: 'Gold',
    price: '₹2,75,000',
    guests: 'Up to 350 guests',
    features: ['Garden lawn + hall', 'Premium mandap and decor', 'Bridal suite', 'Lighting and sound setup', 'Parking and power backup'],
    featured: true,
  },
  {
    name: 'Platinum',
    price: '₹4,50,000',
    guests: 'Up to 500 guests',
    features: ['Full venue for 2 days', 'Designer decor and entrance', 'Bridal and groom suites', 'Event coordinator', 'Parking and power backup'],
    featured: false,
  },
]

export default function Packages() {
  return (
    <section id="packages" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-gold text-sm mb-3">
            Packages
          </p>
          <h2 className="font-serif text-4xl text-maroon mb-3">
            Choose Your Celebration
          </h2>
          <p className="text-sm text-gray-500">
            Sample pricing for this concept project. Final packages are
            customised for each client.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`rounded-lg p-8 flex flex-col ${
                pkg.featured
                  ? 'bg-maroon text-ivory shadow-xl md:scale-105'
                  : 'bg-ivory text-gray-800 border border-gold/30'
              }`}
            >
              <h3 className="font-serif text-2xl mb-1">{pkg.name}</h3>
              <p className={pkg.featured ? 'text-gold' : 'text-maroon'}>
                {pkg.guests}
              </p>
              <p className="font-serif text-4xl my-6">{pkg.price}</p>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <span className="text-gold">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`text-center py-3 rounded font-semibold transition-colors ${
                  pkg.featured
                    ? 'bg-gold text-maroon hover:bg-ivory'
                    : 'bg-maroon text-ivory hover:bg-gold hover:text-maroon'
                }`}
              >
                Enquire Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}