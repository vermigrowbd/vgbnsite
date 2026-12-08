import Navbar from './components/Navbar'
import HeroSlider from './components/HeroSlider'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Products from './components/Products'
import Nutrients from './components/Nutrients'
import Features from './components/Features'
import Process from './components/Process'
import Applications from './components/Applications'
import Gallery from './components/Gallery'
import Inquiry from './components/Inquiry'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import FloatingBar from './components/FloatingBar'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSlider /><TrustBar /><About /><Products /><Nutrients /><Features /><Process />
        <Applications /><Gallery /><Inquiry /><FAQ />
      </main>
      <Footer />
      <FloatingBar />
    </>
  )
}
