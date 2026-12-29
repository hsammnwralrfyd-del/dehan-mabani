import Hero from '../components/Hero'
import IntroStrip from '../components/IntroStrip'
import Services from '../components/Services'
import Gallery from '../components/Gallery'
import About from '../components/About'
import Quote from '../components/Quote'
import Process from '../components/Process'
import Contact from '../components/Contact'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <IntroStrip />
      <Services />
      <Quote />
      <Gallery />
      <About />
      <Process />
      <Contact />
    </main>
  )
}