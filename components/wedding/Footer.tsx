'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Instagram, Facebook, Mail } from 'lucide-react'

export default function Footer() {
  const ref = useRef<HTMLFootElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Mail, href: 'mailto:contact@example.com', label: 'Email' },
  ]

  return (
    <footer ref={ref} className="py-20 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-creme-ivoire to-beige-rose" />
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-bordeaux/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Thank you message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <p className="text-bordeaux text-sm tracking-[0.3em] uppercase mb-4">
            Merci
          </p>
          <h2 className="text-3xl md:text-5xl font-light text-noir-profond tracking-wide mb-6">
            Pour votre presence
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-gris-ardoise text-lg max-w-lg mx-auto leading-relaxed"
          >
            Votre amour et votre soutien signifient tout pour nous.
            Nous avons hâte de partager ce moment magique avec vous.
          </motion.p>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 mb-12"
        >
          <p className="text-4xl md:text-5xl font-light text-noir-profond italic tracking-wide">
            Peter & Femme Noir
          </p>
          <motion.div
            className="flex items-center justify-center gap-2 mt-4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-5 h-5 text-bordeaux" fill="currentColor" />
            <span className="text-gris-ardoise text-sm tracking-widest">14.02.2027</span>
            <Heart className="w-5 h-5 text-bordeaux" fill="currentColor" />
          </motion.div>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ delay: 0.7, duration: 1 }}
          className="h-px w-48 mx-auto bg-gradient-to-r from-transparent via-bordeaux to-transparent mb-12"
        />

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-6 mb-12"
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              whileHover={{ scale: 1.2, y: -5 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 rounded-full bg-blanc-casse/80 border border-bordeaux/10 flex items-center justify-center text-gris-ardoise hover:text-bordeaux hover:bg-bordeaux/10 transition-colors"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </motion.a>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-gris-ardoise text-sm"
        >
          © 2027 Peter & Femme Noir. Made with{' '}
          <Heart className="w-3 h-3 inline text-bordeaux" fill="currentColor" />
        </motion.p>
      </div>
    </footer>
  )
}
