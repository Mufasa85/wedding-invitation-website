'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface SplashScreenProps {
  onComplete: () => void
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [showSplash, setShowSplash] = useState(true)
  const [textIndex, setTextIndex] = useState(0)

  const monogram = "P & F"
  const date = "14 • 02 • 2027"

  useEffect(() => {
    const textTimer = setInterval(() => {
      setTextIndex(prev => prev + 1)
    }, 100)

    const splashTimer = setTimeout(() => {
      setShowSplash(false)
      setTimeout(onComplete, 1000)
    }, 4000)

    return () => {
      clearInterval(textTimer)
      clearTimeout(splashTimer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {showSplash && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-noir-profond overflow-hidden"
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Animated particles background */}
          <div className="absolute inset-0">
            {[...Array(50)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-bordeaux/50"
                initial={{
                  x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                  y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                  opacity: 0,
                }}
                animate={{
                  y: [null, -100],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>

          {/* Glowing orbs */}
          <motion.div
            className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-bordeaux/20 to-transparent blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          {/* Content */}
          <div className="relative z-10 text-center">
            {/* Monogram */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, filter: 'blur(20px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-48 h-48 border border-bordeaux/30 rounded-full" />
              </motion.div>
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              >
                <div className="w-40 h-40 border border-rouge-vin/20 rounded-full" />
              </motion.div>
              
              <h1 className="text-7xl md:text-9xl font-light tracking-widest text-creme-ivoire glow-text">
                {monogram.split('').map((char, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: textIndex > i ? 1 : 0, y: textIndex > i ? 0 : 20 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    {char}
                  </motion.span>
                ))}
              </h1>
            </motion.div>

            {/* Date */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="mt-8 text-xl md:text-2xl tracking-[0.5em] text-beige-rose/80 font-light"
            >
              {date}
            </motion.p>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 2, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 h-px w-32 mx-auto bg-gradient-to-r from-transparent via-bordeaux to-transparent"
            />

            {/* Loading indicator */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ delay: 2.5, duration: 1, repeat: Infinity }}
              className="mt-8 text-sm tracking-widest text-gris-ardoise uppercase"
            >
              Chargement...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
