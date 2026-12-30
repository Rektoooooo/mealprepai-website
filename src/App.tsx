import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import KeyFacts from './components/KeyFacts'
import Features from './components/Features'
import FeatureHighlight from './components/FeatureHighlight'
import WhyChoose from './components/WhyChoose'
import FAQ from './components/FAQ'
import Download from './components/Download'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import TermsOfUse from './components/TermsOfUse'
import Support from './components/Support'

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    // "/#faq" from another page goes to that section, everything else to the top
    const section = hash ? document.getElementById(hash.slice(1)) : null
    if (section) section.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo(0, 0)
    // Only when the page changes: the browser itself scrolls to sections of the same page
  }, [pathname])
  return null
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Navbar />
      <Hero />
      <KeyFacts />
      <Features />
      <FeatureHighlight />
      <WhyChoose />
      <FAQ />
      <Download />
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfUse />} />
        <Route path="/support" element={<Support />} />
      </Routes>
    </>
  )
}
