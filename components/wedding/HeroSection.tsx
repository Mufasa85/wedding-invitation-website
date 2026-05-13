'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2])

  const groomName = "Peter"
  const brideName = "Femme Noir"
  const quote = "Deux cœurs. Une promesse. Une éternité."

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 z-0"
      >
        {/* Mobile: Couple photo background */}
        <div className="absolute inset-0 md:hidden">
          <Image
            src="/images/couple-hero.png"
            alt="Peter & Femme Noir"
            fill
            className="object-cover object-top"
            priority
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-noir-profond/60 via-noir-profond/40 to-noir-profond/70" />
        </div>

        {/* Desktop: Beige gradient background */}
        <div className="absolute inset-0 hidden md:block bg-gradient-to-b from-beige-rose via-creme-ivoire/95 to-beige-rose" />
        <div className="absolute inset-0 hidden md:block bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-bordeaux/10 via-transparent to-transparent" />
        
        {/* Animated light effect - desktop only */}
        <motion.div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full hidden md:block"
          style={{
            background: 'radial-gradient(circle, rgba(123,11,27,0.08) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Floating particles - desktop only */}
      <div className="absolute inset-0 z-5 hidden md:block">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-bordeaux/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-20 text-center px-4">
        {/* Couple Photos - hidden on mobile since background shows the couple */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden md:flex items-center justify-center gap-6 md:gap-12 mb-10"
        >
          {/* Groom Photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            <div className="relative w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-bordeaux/30 shadow-xl">
              <Image
                src="/images/groom.jpg"
                alt="Peter - Le Marié"
                fill
                className="object-cover"
                priority
              />
            </div>
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-bordeaux/20"
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Heart Separator */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="text-bordeaux"
          >
            <svg className="w-8 h-8 md:w-12 md:h-12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </motion.div>

          {/* Bride Photo */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            <div className="relative w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-full overflow-hidden border-4 border-bordeaux/30 shadow-xl">
              <Image
                src="/images/bride.jpg"
                alt="Femme Noir - La Mariée"
                fill
                className="object-cover"
                priority
              />
            </div>
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-bordeaux/20"
              animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            />
          </motion.div>
        </motion.div>

        {/* Names with elegant dash separator */}
        <motion.h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wider text-creme-ivoire md:text-noir-profond mb-6 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
          {/* Groom name */}
          <span className="flex">
            {groomName.split('').map((char, i) => (
              <motion.span
                key={`groom-${i}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ textShadow: '0 0 60px rgba(123, 11, 27, 0.5)' }}
              >
                {char}
              </motion.span>
            ))}
          </span>

          {/* Elegant dash separator */}
          <motion.span
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden md:block w-16 h-px bg-gradient-to-r from-transparent via-bordeaux to-transparent"
          />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="md:hidden text-bordeaux text-3xl"
          >
            &
          </motion.span>

          {/* Bride name */}
          <span className="flex">
            {brideName.split('').map((char, i) => (
              <motion.span
                key={`bride-${i}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: (groomName.length * 0.08) + 0.3 + (i * 0.08),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{ textShadow: '0 0 60px rgba(123, 11, 27, 0.5)' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-xl md:text-2xl text-beige-rose md:text-gris-ardoise font-light italic tracking-wide mb-8"
        >
          &ldquo;{quote}&rdquo;
        </motion.p>

        {/* Date */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="inline-block"
        >
          <div className="bg-noir-profond/30 md:bg-bordeaux/10 border border-creme-ivoire/30 md:border-bordeaux/20 px-8 py-4 rounded-full backdrop-blur-sm">
            <p className="text-lg md:text-xl tracking-[0.3em] text-creme-ivoire md:text-bordeaux font-light">
              14 FEVRIER 2027
            </p>
          </div>
        </motion.div>

        {/* RSVP Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="mt-12"
        >
          <motion.a
            href="#rsvp"
            className="relative inline-flex items-center gap-2 px-10 py-4 bg-bordeaux text-creme-ivoire rounded-full font-medium tracking-wider overflow-hidden group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-rouge-vin to-bordeaux"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10">CONFIRMER MA PRÉSENCE</span>
            <motion.span
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(123, 11, 27, 0.4)',
                  '0 0 40px rgba(123, 11, 27, 0.6)',
                  '0 0 20px rgba(123, 11, 27, 0.4)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center text-creme-ivoire md:text-gris-ardoise"
        >
          <span className="text-xs tracking-widest mb-2">DECOUVRIR</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  )
}
