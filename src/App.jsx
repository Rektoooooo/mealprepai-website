import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import NutritionShowcase from './components/NutritionShowcase'
import Testimonials from './components/Testimonials'
import Download from './components/Download'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-surface-950 text-white antialiased">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <NutritionShowcase />
      <Testimonials />
      <Download />
      <Footer />
    </div>
  )
}
