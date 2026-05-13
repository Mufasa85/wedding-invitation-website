'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Heart, Sparkles, Gem, Calendar } from 'lucide-react'

const timeline = [
  {
    icon: Heart,
    title: 'Notre Rencontre',
    date: 'Mars 2020',
    description: 'Nos chemins se sont croisés lors d&apos;une soirée entre amis. Un regard, un sourire, et tout a commencé...',
  },
  {
    icon: Sparkles,
    title: 'Premier Rendez-vous',
    date: 'Avril 2020',
    description: 'Un dîner aux chandelles qui s&apos;est transformé en une conversation de plusieurs heures. Nous savions déjà.',
  },
  {
    icon: Gem,
    title: 'La Demande',
    date: 'Décembre 2025',
    description: 'Sous un ciel étoilé, avec le cœur plein d&apos;amour, Peter a posé un genou à terre et a demandé sa main.',
  },
  {
    icon: Calendar,
    title: 'Le Grand Jour',
    date: '14 Février 2027',
    description: 'Le jour où nous unirons nos vies pour l&apos;éternité, entourés de ceux que nous aimons.',
  },
]

export default function OurStory() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="story" className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-creme-ivoire via-beige-rose/50 to-creme-ivoire" />
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-bordeaux/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-5xl mx-auto" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-bordeaux text-sm tracking-[0.3em] uppercase"
          >
            Comment tout a commencé
          </motion.span>
          <h2 className="text-4xl md:text-6xl font-light text-noir-profond mt-4 tracking-wide">
            Notre Histoire
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-bordeaux to-transparent"
          />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-bordeaux via-rouge-vin to-bordeaux origin-top hidden md:block"
          />

          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 * index + 0.5 }}
              className={`relative flex items-center mb-16 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } flex-col md:flex-row`}
            >
              {/* Content */}
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'} text-center md:text-inherit`}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-blanc-casse/80 border border-bordeaux/10 backdrop-blur-sm p-8 rounded-2xl group cursor-pointer shadow-lg"
                >
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-bordeaux/10 mb-4 ${index % 2 === 0 ? 'md:ml-auto' : ''}`}
                  >
                    <item.icon className="w-6 h-6 text-bordeaux" />
                  </motion.div>
                  <span className="text-sm text-gris-ardoise tracking-widest">{item.date}</span>
                  <h3 className="text-2xl text-noir-profond mt-2 mb-3 font-light">{item.title}</h3>
                  <p className="text-gris-ardoise leading-relaxed" dangerouslySetInnerHTML={{ __html: item.description }} />
                </motion.div>
              </div>

              {/* Center dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.3 * index + 0.8 }}
                className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-bordeaux hidden md:block"
                style={{ boxShadow: '0 0 20px rgba(123, 11, 27, 0.6)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
