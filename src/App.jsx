import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Amenities from './components/Amenities'
import Packages from './components/Packages'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Testimonials from './components/Testimonials'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Amenities />
        <Gallery />
        <Packages />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}