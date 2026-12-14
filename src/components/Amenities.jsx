const amenities = [
  { icon: '🌿', title: 'Open Garden Lawns', text: 'Spacious lawns for ceremonies and receptions.' },
  { icon: '🅿️', title: 'Ample Parking', text: 'Secure parking for guests and vendors.' },
  { icon: '🛏️', title: 'Bridal Suite', text: 'A private, comfortable room for the couple.' },
  { icon: '🍽️', title: 'Catering Kitchen', text: 'Fully equipped kitchen for your caterer.' },
  { icon: '❄️', title: 'Air-conditioned Hall', text: 'Indoor hall as a backup for any weather.' },
  { icon: '⚡', title: 'Power Backup', text: 'Uninterrupted power for the whole event.' },
]

export default function Amenities() {
  return (
    <section id="amenities" className="bg-ivory py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-gold text-sm mb-3">
            Facilities
          </p>
          <h2 className="font-serif text-4xl text-maroon">
            Everything Your Event Needs
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {amenities.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-lg p-6 shadow-sm border border-gold/20"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-serif text-xl text-maroon mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}