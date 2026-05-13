'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Scan, Share2, Check } from 'lucide-react'

export default function QRCodeSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : ''
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Invitation au mariage de Peter & Femme Noir',
          text: 'Vous êtes invité(e) à notre mariage le 14 Février 2027',
          url,
        })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      console.log('Share cancelled')
    }
  }

  return (
    <section id="qrcode" className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-noir-profond/95 to-noir-profond" />
      
      <div className="relative z-10 max-w-2xl mx-auto" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <span className="text-bordeaux text-sm tracking-[0.3em] uppercase">
            Accès rapide
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-creme-ivoire mt-4 tracking-wide">
            QR Code
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-bordeaux to-transparent"
          />
        </motion.div>

        {/* QR Code Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
          animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        >
          {/* Animated border */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            style={{
              background: 'linear-gradient(90deg, #7B0B1B, #8C1A2B, #7B0B1B)',
              backgroundSize: '200% 100%',
            }}
            animate={{
              backgroundPosition: ['0% 0%', '200% 0%'],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />
          <div className="absolute inset-[2px] bg-noir-profond rounded-3xl" />

          <div className="relative z-10">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Scan className="w-10 h-10 text-bordeaux" />
            </motion.div>

            <p className="text-beige-rose/80 mb-8 text-lg">
              Scannez pour confirmer votre présence
            </p>

            {/* QR Code with glow */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative inline-block"
            >
              <motion.div
                className="absolute inset-0 rounded-2xl"
                animate={{
                  boxShadow: [
                    '0 0 30px rgba(123, 11, 27, 0.3)',
                    '0 0 50px rgba(123, 11, 27, 0.5)',
                    '0 0 30px rgba(123, 11, 27, 0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="bg-creme-ivoire p-6 rounded-2xl relative">
                <QRCodeSVG
                  value={typeof window !== 'undefined' ? `${window.location.origin}#rsvp` : 'https://wedding.example.com#rsvp'}
                  size={200}
                  level="H"
                  fgColor="#7B0B1B"
                  bgColor="#F2E8E0"
                  imageSettings={{
                    src: '',
                    height: 0,
                    width: 0,
                    excavate: false,
                  }}
                />
                
                {/* Scan line animation */}
                <motion.div
                  className="absolute left-6 right-6 h-0.5 bg-bordeaux/50"
                  animate={{ top: ['10%', '90%', '10%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </motion.div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#rsvp"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-bordeaux text-creme-ivoire rounded-full tracking-wider hover:bg-rouge-vin transition-colors"
              >
                CONFIRMER MA PRÉSENCE
              </motion.a>
              <motion.button
                onClick={handleShare}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-3 bg-transparent border border-bordeaux text-creme-ivoire rounded-full tracking-wider hover:bg-bordeaux/10 transition-colors flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    COPIÉ!
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    PARTAGER
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
