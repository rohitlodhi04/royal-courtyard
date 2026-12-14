const reviews = [
  {
    name: 'Sample Client A',
    event: 'Wedding Reception',
    text: 'The garden looked magical in the evening. Everything was arranged beautifully and our guests loved it.',
  },
  {
    name: 'Sample Client B',
    event: 'Engagement Ceremony',
    text: 'Smooth planning and a very helpful team. The venue was clean, spacious and well maintained.',
  },
  {
    name: 'Sample Client C',
    event: 'Family Function',
    text: 'Great space for a large gathering. Parking and facilities made everything easy for us.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-gold text-sm mb-3">
            Testimonials
          </p>
          <h2 className="font-serif text-4xl text-maroon mb-3">
            What Couples Say
          </h2>
          <p className="text-sm text-gray-500">
            Sample reviews for this concept project. These are not real clients.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-ivory rounded-lg p-6 border border-gold/20">
              <p className="text-gold text-xl mb-3">★★★★★</p>
              <p className="text-gray-700 mb-6 leading-relaxed">"{r.text}"</p>
              <p className="font-semibold text-maroon">{r.name}</p>
              <p className="text-sm text-gray-500">{r.event}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}