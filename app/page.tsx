'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import SplashScreen from '@/components/wedding/SplashScreen'
import HeroSection from '@/components/wedding/HeroSection'
import OurStory from '@/components/wedding/OurStory'
import CeremonyInfo from '@/components/wedding/CeremonyInfo'
import QRCodeSection from '@/components/wedding/QRCodeSection'
import RSVPForm from '@/components/wedding/RSVPForm'
import Gallery from '@/components/wedding/Gallery'
import Countdown from '@/components/wedding/Countdown'
import Footer from '@/components/wedding/Footer'

// Dynamic imports for heavy components
const FloatingPetals = dynamic(() => import('@/components/wedding/FloatingPetals'), { ssr: false })
const MusicPlayer = dynamic(() => import('@/components/wedding/MusicPlayer'), { ssr: false })
const CustomCursor = dynamic(() => import('@/components/wedding/CustomCursor'), { ssr: false })

export default function WeddingPage() {
  const [showContent, setShowContent] = useState(false)

  return (
    <main className="min-h-screen bg-noir-profond">
      {/* Splash Screen */}
      <SplashScreen onComplete={() => setShowContent(true)} />

      {/* Main Content */}
      {showContent && (
        <>
          {/* Custom Cursor */}
          <CustomCursor />

          {/* Floating Petals */}
          <FloatingPetals />

          {/* Music Player */}
          <MusicPlayer />

          {/* Navigation */}
          <nav className="fixed top-0 left-0 right-0 z-30 py-4 px-6">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <a href="#" className="text-creme-ivoire text-xl tracking-widest font-light">
                P & F
              </a>
              <div className="hidden md:flex items-center gap-8">
                {[
                  { href: '#story', label: 'Notre Histoire' },
                  { href: '#info', label: 'Informations' },
                  { href: '#gallery', label: 'Galerie' },
                  { href: '#rsvp', label: 'RSVP' },
                ].map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-beige-rose/80 text-sm tracking-wider hover:text-creme-ivoire transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          {/* Sections */}
          <HeroSection />
          <Countdown />
          <OurStory />
          <CeremonyInfo />
          <Gallery />
          <QRCodeSection />
          <RSVPForm />
          <Footer />
        </>
      )}
    </main>
  )
}
