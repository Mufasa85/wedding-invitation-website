'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { Send, Check, Heart, Users, MessageSquare, AlertCircle } from 'lucide-react'

interface FormData {
  name: string
  email: string
  attending: 'yes' | 'no' | ''
  guests: string
  message: string
  allergies: string
}

export default function RSVPForm() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    attending: '',
    guests: '0',
    message: '',
    allergies: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section id="rsvp" className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-noir-profond to-noir-profond/95" />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-bordeaux/5 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 20, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-2xl mx-auto" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <span className="text-bordeaux text-sm tracking-[0.3em] uppercase">
            Confirmez votre présence
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-creme-ivoire mt-4 tracking-wide">
            RSVP
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-bordeaux to-transparent"
          />
        </motion.div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-8 md:p-12 space-y-8"
            >
              {/* Name */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm text-beige-rose/60 tracking-widest uppercase mb-3">
                  Votre Nom Complet
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-noir-profond/50 border border-bordeaux/30 rounded-xl px-6 py-4 text-creme-ivoire placeholder-gris-ardoise focus:border-bordeaux focus:ring-1 focus:ring-bordeaux transition-all outline-none"
                  placeholder="Jean Dupont"
                />
              </motion.div>

              {/* Email */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.5 }}
              >
                <label className="block text-sm text-beige-rose/60 tracking-widest uppercase mb-3">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-noir-profond/50 border border-bordeaux/30 rounded-xl px-6 py-4 text-creme-ivoire placeholder-gris-ardoise focus:border-bordeaux focus:ring-1 focus:ring-bordeaux transition-all outline-none"
                  placeholder="jean@example.com"
                />
              </motion.div>

              {/* Attendance */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.6 }}
              >
                <label className="block text-sm text-beige-rose/60 tracking-widest uppercase mb-3">
                  Serez-vous présent(e)?
                </label>
                <div className="flex gap-4">
                  <motion.label
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl cursor-pointer transition-all ${
                      formData.attending === 'yes'
                        ? 'bg-bordeaux text-creme-ivoire'
                        : 'bg-noir-profond/50 border border-bordeaux/30 text-beige-rose hover:border-bordeaux'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      checked={formData.attending === 'yes'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <Heart className="w-5 h-5" />
                    <span>Oui, avec joie!</span>
                  </motion.label>
                  <motion.label
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl cursor-pointer transition-all ${
                      formData.attending === 'no'
                        ? 'bg-gris-ardoise text-creme-ivoire'
                        : 'bg-noir-profond/50 border border-bordeaux/30 text-beige-rose hover:border-bordeaux'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      checked={formData.attending === 'no'}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span>Malheureusement non</span>
                  </motion.label>
                </div>
              </motion.div>

              {/* Guests */}
              {formData.attending === 'yes' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <label className="flex items-center gap-2 text-sm text-beige-rose/60 tracking-widest uppercase mb-3">
                    <Users className="w-4 h-4" />
                    Nombre d&apos;accompagnants
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full bg-noir-profond/50 border border-bordeaux/30 rounded-xl px-6 py-4 text-creme-ivoire focus:border-bordeaux focus:ring-1 focus:ring-bordeaux transition-all outline-none"
                  >
                    <option value="0">Je viens seul(e)</option>
                    <option value="1">+1 accompagnant</option>
                    <option value="2">+2 accompagnants</option>
                    <option value="3">+3 accompagnants</option>
                  </select>
                </motion.div>
              )}

              {/* Allergies */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.7 }}
              >
                <label className="flex items-center gap-2 text-sm text-beige-rose/60 tracking-widest uppercase mb-3">
                  <AlertCircle className="w-4 h-4" />
                  Allergies alimentaires
                </label>
                <input
                  type="text"
                  name="allergies"
                  value={formData.allergies}
                  onChange={handleChange}
                  className="w-full bg-noir-profond/50 border border-bordeaux/30 rounded-xl px-6 py-4 text-creme-ivoire placeholder-gris-ardoise focus:border-bordeaux focus:ring-1 focus:ring-bordeaux transition-all outline-none"
                  placeholder="Aucune / Gluten, fruits de mer..."
                />
              </motion.div>

              {/* Message */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.8 }}
              >
                <label className="flex items-center gap-2 text-sm text-beige-rose/60 tracking-widest uppercase mb-3">
                  <MessageSquare className="w-4 h-4" />
                  Un petit mot pour les mariés
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-noir-profond/50 border border-bordeaux/30 rounded-xl px-6 py-4 text-creme-ivoire placeholder-gris-ardoise focus:border-bordeaux focus:ring-1 focus:ring-bordeaux transition-all outline-none resize-none"
                  placeholder="Félicitations! J'ai hâte de célébrer avec vous..."
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-bordeaux text-creme-ivoire rounded-xl font-medium tracking-wider flex items-center justify-center gap-3 hover:bg-rouge-vin transition-colors group relative overflow-hidden"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-rouge-vin to-bordeaux"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center gap-3">
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  ENVOYER MA RÉPONSE
                </span>
              </motion.button>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass rounded-3xl p-12 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="w-24 h-24 mx-auto mb-8 bg-bordeaux rounded-full flex items-center justify-center"
              >
                <motion.div
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <Check className="w-12 h-12 text-creme-ivoire" />
                </motion.div>
              </motion.div>
              <h3 className="text-3xl text-creme-ivoire mb-4 font-light">Merci!</h3>
              <p className="text-beige-rose/80 text-lg">
                Votre réponse a été enregistrée avec succès.
                <br />
                Nous avons hâte de vous voir!
              </p>
              <motion.div
                className="mt-8"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart className="w-8 h-8 text-bordeaux mx-auto" fill="currentColor" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
