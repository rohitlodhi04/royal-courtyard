import { useState } from 'react'

const FORM_URL = 'https://formspree.io/f/xoewwjlr'   // <-- apna URL yahan
const WHATSAPP_NUMBER = '91XXXXXXXXXX'                    // <-- country code ke saath, + ke bina
const WHATSAPP_TEXT = 'Hello, I would like to enquire about a wedding at The Royal Courtyard.'

const inputClass =
  'w-full border border-gray-300 rounded px-4 py-3 focus:outline-none focus:border-gold'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const form = e.target

    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-ivory py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.3em] text-gold text-sm mb-3">
            Contact
          </p>
          <h2 className="font-serif text-4xl text-maroon">
            Plan Your Celebration With Us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="hidden" name="_subject" value="New enquiry - The Royal Courtyard" />
            <input type="text" name="_gotcha" className="hidden" tabIndex="-1" autoComplete="off" />

            <input className={inputClass} type="text" name="name" placeholder="Your name" required />
            <input className={inputClass} type="tel" name="phone" placeholder="Phone number" required />
            <input className={inputClass} type="email" name="email" placeholder="Email (optional)" />
            <div className="grid grid-cols-2 gap-4">
              <input className={inputClass} type="date" name="event_date" />
              <input className={inputClass} type="number" name="guests" placeholder="Guests" min="1" />
            </div>
            <textarea className={inputClass} name="message" rows="4" placeholder="Tell us about your event" />

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full bg-maroon text-ivory font-semibold py-3 rounded hover:bg-gold hover:text-maroon transition-colors disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send Enquiry'}
            </button>

            {status === 'success' && (
              <p className="text-green-700">Thank you! We will contact you shortly.</p>
            )}
            {status === 'error' && (
              <p className="text-red-700">Something went wrong. Please try again or use WhatsApp.</p>
            )}
          </form>

          {/* Info + map */}
          <div className="space-y-6">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
              target="_blank"
              rel="noreferrer"
              className="block text-center bg-green-600 text-white font-semibold py-3 rounded hover:bg-green-700 transition-colors"
            >
              Chat on WhatsApp
            </a>

            <div className="text-gray-700 space-y-1">
              <p className="font-semibold text-maroon">The Royal Courtyard</p>
              <p>Sample address, Bharatpur, Rajasthan</p>
              <p className="text-sm text-gray-500">(Concept project, sample details)</p>
            </div>

            <iframe
              title="Venue location"
              src="https://www.google.com/maps?q=Bharatpur,Rajasthan&output=embed"
              className="w-full h-64 rounded-lg border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}