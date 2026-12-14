import g1 from '../assets/gallery-1.jpg'
import g2 from '../assets/gallery-2.jpg'
import g3 from '../assets/gallery-3.jpg'
import g4 from '../assets/gallery-4.jpg'
import g5 from '../assets/gallery-5.jpg'
import g6 from '../assets/gallery-6.jpg'

const images = [
  { src: g1, alt: 'Garden lawn set up for a wedding' },
  { src: g2, alt: 'Decorated mandap' },
  { src: g3, alt: 'Reception dining setup' },
  { src: g4, alt: 'Venue lit up in the evening' },
  { src: g5, alt: 'Grand entrance decor' },
  { src: g6, alt: 'Floral decor detail' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-gold text-sm mb-3">
            Gallery
          </p>
          <h2 className="font-serif text-4xl text-maroon">
            Moments at The Royal Courtyard
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((img) => (
            <img
              key={img.alt}
              src={img.src}
              alt={img.alt}
              className="w-full h-48 md:h-72 object-cover rounded-lg hover:scale-105 transition-transform duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  )
}