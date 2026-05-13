'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Clock, MapPin, CalendarDays, Shirt, Music, Utensils, Users } from 'lucide-react'

const cards = [
  {
    icon: CalendarDays,
    title: 'Date',
    content: 'Samedi 14 Février 2027',
    subtext: 'Saint Valentin',
  },
  {
    icon: Clock,
    title: 'Horaires',
    content: 'Cérémonie: 14h00',
    subtext: 'Réception: 17h00',
  },
  {
    icon: MapPin,
    title: 'Lieu',
    content: 'Kinshasa, RDC',
    subtext: 'Adresse complète à venir',
  },
  {
    icon: Shirt,
    title: 'Dress Code',
    content: 'Tenue de soirée élégante',
    subtext: 'Couleurs: Bordeaux, Noir, Ivoire',
  },
  {
    icon: Music,
    title: 'Cérémonie',
    content: 'Cérémonie religieuse',
    subtext: 'Suivie de la réception',
  },
  {
    icon: Utensils,
    title: 'Réception',
    content: 'Dîner de gala',
    subtext: 'Musique & danse',
  },
  {
    icon: Users,
    title: 'Protocole de Service',
    content: 'Présence requise en salle',
    subtext: 'Merci de respecter les consignes',
  },
]

export default function CeremonyInfo() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="info" className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-noir-profond to-noir-profond/95" />
      <motion.div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-rouge-vin/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], x: [-20, 20, -20] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-6xl mx-auto" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <span className="text-bordeaux text-sm tracking-[0.3em] uppercase">
            Les détails
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-creme-ivoire mt-4 tracking-wide">
            Informations
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-bordeaux to-transparent"
          />
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                rotateY: 5,
                boxShadow: '0 20px 40px rgba(123, 11, 27, 0.3)',
              }}
              className="glass p-8 rounded-2xl text-center group cursor-pointer perspective-1000"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-bordeaux/20 mb-6 group-hover:bg-bordeaux/30 transition-colors"
              >
                <card.icon className="w-7 h-7 text-bordeaux group-hover:text-rouge-vin transition-colors" />
              </motion.div>
              
              <h3 className="text-sm text-beige-rose/60 tracking-widest uppercase mb-2">
                {card.title}
              </h3>
              <p className="text-xl text-creme-ivoire font-light mb-2">
                {card.content}
              </p>
              <p className="text-sm text-beige-rose/70">
                {card.subtext}
              </p>

              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(123, 11, 27, 0.1) 0%, transparent 70%)',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 glass rounded-2xl p-8 text-center"
        >
          <MapPin className="w-12 h-12 text-bordeaux mx-auto mb-4" />
          <h3 className="text-2xl text-creme-ivoire mb-2 font-light">Localisation</h3>
          <p className="text-beige-rose/70 mb-6">L&apos;adresse exacte sera communiquée aux invités confirmés</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-bordeaux/20 text-creme-ivoire rounded-full text-sm tracking-wider hover:bg-bordeaux/30 transition-colors"
          >
            VOIR SUR GOOGLE MAPS
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
