import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Services from './components/Services'
import Process from './components/Process'
import Stats from './components/Stats'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <Hero />
      <Services />
      <Process />
      <Stats />
      <CTA />
      <Footer />
    </div>
  )
}

export default App
