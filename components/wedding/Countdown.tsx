'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export default function Countdown() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date('2027-02-14T14:00:00').getTime()

    const calculateTimeLeft = () => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(timer)
  }, [])

  const timeUnits = [
    { value: timeLeft.days, label: 'Jours' },
    { value: timeLeft.hours, label: 'Heures' },
    { value: timeLeft.minutes, label: 'Minutes' },
    { value: timeLeft.seconds, label: 'Secondes' },
  ]

  return (
    <section id="countdown" className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-beige-rose via-creme-ivoire to-beige-rose" />
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(123, 11, 27, 0.15) 0%, transparent 50%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <span className="text-bordeaux text-sm tracking-[0.3em] uppercase">
            Le compte à rebours
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-noir-profond mt-4 tracking-wide">
            Bientot le Grand Jour
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-bordeaux to-transparent"
          />
        </motion.div>

        {/* Countdown Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="relative group"
            >
              {/* Glow effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl"
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(123, 11, 27, 0.3)',
                    '0 0 40px rgba(123, 11, 27, 0.5)',
                    '0 0 20px rgba(123, 11, 27, 0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
              />
              
              <div className="bg-blanc-casse/90 border border-bordeaux/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 text-center relative overflow-hidden shadow-lg">
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-bordeaux/5 to-transparent"
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.25 }}
                />

                {/* Number */}
                <motion.div
                  key={unit.value}
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative z-10"
                >
                  <span className="text-5xl md:text-7xl font-light text-bordeaux tracking-wider">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                </motion.div>

                {/* Label */}
                <p className="text-sm md:text-base text-gris-ardoise tracking-widest uppercase mt-2 relative z-10">
                  {unit.label}
                </p>

                {/* Pulse effect on seconds */}
                {unit.label === 'Secondes' && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl border border-bordeaux/30"
                    animate={{
                      scale: [1, 1.02, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Date reminder */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="text-center mt-12 text-gris-ardoise tracking-widest"
        >
          14 FEVRIER 2027 - KINSHASA, RDC
        </motion.p>
      </div>
    </section>
  )
}
