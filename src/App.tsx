import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import BuildGiftForm from './components/BuildGiftForm'
import HowItWorks from './components/HowItWorks'
import FeaturedCreations from './components/FeaturedCreations'
import WhyChooseUs from './components/WhyChooseUs'
import Delivery from './components/Delivery'
import PolicyNote from './components/PolicyNote'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import FloatingWA from './components/FloatingWA'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true)
  }, [])

  return (
    <>
      <Loader onComplete={handleLoaderComplete} />

      <motion.div
        initial={{ opacity: 0 }}
        animate={loaded ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Navbar />
        <main>
          <Hero />
          <Products />
          <BuildGiftForm />
          <HowItWorks />
          <FeaturedCreations />
          <WhyChooseUs />
          <Delivery />
          <PolicyNote />
          <FinalCTA />
        </main>
        <Footer />
        <FloatingWA />
      </motion.div>
    </>
  )
}
