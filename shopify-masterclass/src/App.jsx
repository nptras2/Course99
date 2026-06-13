import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import UrgencyBar from './components/UrgencyBar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Benefits from './components/Benefits'
import ThemeShowcase from './components/ThemeShowcase'
import ClientAcquisition from './components/ClientAcquisition'
import ToolsMastery from './components/ToolsMastery'
import Pricing from './components/Pricing'
import PaymentProcess from './components/PaymentProcess'
import Footer from './components/Footer'

function App() {
  return (
    <main className="min-h-screen bg-brand-bg font-sans selection:bg-brand-primary selection:text-brand-darkest">
      <UrgencyBar />
      <Hero />
      <Marquee />
      <Benefits />
      <ThemeShowcase />
      <ToolsMastery />
      <PaymentProcess />
      <ClientAcquisition />
      <Pricing />
      <Footer />
      <Analytics />
    </main>
  )
}

export default App
