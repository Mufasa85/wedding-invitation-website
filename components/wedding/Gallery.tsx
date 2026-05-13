'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'

const images = [
  { id: 1, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', alt: 'Couple romantique' },
  { id: 2, src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800', alt: 'Anneaux de mariage' },
  { id: 3, src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800', alt: 'Bouquet de roses' },
  { id: 4, src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800', alt: 'Cérémonie' },
  { id: 5, src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800', alt: 'Couple élégant' },
  { id: 6, src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=800', alt: 'Décoration' },
]

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null)

  return (
    <section id="gallery" className="py-32 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-noir-profond/95 to-noir-profond" />

      <div className="relative z-10 max-w-6xl mx-auto" ref={ref}>
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <span className="text-bordeaux text-sm tracking-[0.3em] uppercase">
            Nos moments
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-creme-ivoire mt-4 tracking-wide">
            Galerie
          </h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.5, duration: 1 }}
            className="h-px w-24 mx-auto mt-6 bg-gradient-to-r from-transparent via-bordeaux to-transparent"
          />
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-2xl"
              onClick={() => setSelectedImage(image)}
            >
              <div className="relative aspect-[3/4] md:aspect-auto">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                
                {/* Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gradient-to-t from-noir-profond/80 via-transparent to-transparent flex items-end justify-center pb-6"
                >
                  <motion.div
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                    className="flex items-center gap-2 text-creme-ivoire"
                  >
                    <ZoomIn className="w-5 h-5" />
                    <span className="text-sm tracking-wider">VOIR</span>
                  </motion.div>
                </motion.div>

                {/* Border glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-bordeaux/0 group-hover:border-bordeaux/50 transition-colors pointer-events-none"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-noir-profond/95 backdrop-blur-lg p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-bordeaux/20 flex items-center justify-center text-creme-ivoire hover:bg-bordeaux/40 transition-colors"
            >
              <X className="w-6 h-6" />
            </motion.button>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-4xl w-full max-h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full object-contain rounded-2xl"
              />
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center mt-4 text-beige-rose/80"
              >
                {selectedImage.alt}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
