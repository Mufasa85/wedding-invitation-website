'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useRef, useEffect } from 'react'
import { Play, Pause, Volume2, VolumeX, Music } from 'lucide-react'

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [visualizerBars] = useState(Array.from({ length: 8 }, () => Math.random()))
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Create a simple audio element with a romantic ambient track
    const audio = audioRef.current
    if (audio) {
      audio.loop = true
      audio.volume = 0.3
    }
  }, [])

  const togglePlay = () => {
    const audio = audioRef.current
    if (audio) {
      if (isPlaying) {
        audio.pause()
      } else {
        audio.play().catch(() => {
          // Autoplay was prevented
          console.log('Autoplay prevented')
        })
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (audio) {
      audio.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <>
      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src="https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
        preload="auto"
      />

      {/* Floating music player */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 0.8 }}
        className="fixed bottom-6 right-6 z-40"
      >
        <motion.div
          className="relative"
          onHoverStart={() => setIsExpanded(true)}
          onHoverEnd={() => setIsExpanded(false)}
        >
          {/* Expanded panel */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.8 }}
                className="absolute bottom-0 right-16 glass rounded-2xl p-4 flex items-center gap-4 whitespace-nowrap"
              >
                <div className="text-right">
                  <p className="text-sm text-creme-ivoire">Musique d&apos;ambiance</p>
                  <p className="text-xs text-beige-rose/60">Romantic Wedding</p>
                </div>

                {/* Visualizer */}
                <div className="flex items-end gap-0.5 h-8">
                  {visualizerBars.map((height, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-bordeaux rounded-full"
                      animate={{
                        height: isPlaying
                          ? [height * 10 + 5, height * 25 + 10, height * 10 + 5]
                          : 4,
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: isPlaying ? Infinity : 0,
                        delay: i * 0.1,
                      }}
                    />
                  ))}
                </div>

                {/* Mute button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleMute}
                  className="w-10 h-10 rounded-full bg-noir-profond/50 flex items-center justify-center text-creme-ivoire hover:bg-bordeaux/30 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main play button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            className="relative w-14 h-14 rounded-full flex items-center justify-center"
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{
                boxShadow: isPlaying
                  ? [
                      '0 0 20px rgba(123, 11, 27, 0.4)',
                      '0 0 40px rgba(123, 11, 27, 0.6)',
                      '0 0 20px rgba(123, 11, 27, 0.4)',
                    ]
                  : '0 0 20px rgba(123, 11, 27, 0.2)',
              }}
              transition={{ duration: 1, repeat: isPlaying ? Infinity : 0 }}
            />

            {/* Rotating ring when playing */}
            {isPlaying && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-bordeaux/50"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
            )}

            {/* Button background */}
            <div className="absolute inset-0 glass rounded-full" />

            {/* Icon */}
            <div className="relative z-10 text-creme-ivoire">
              {isPlaying ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6 ml-0.5" />
              )}
            </div>

            {/* Music note decoration */}
            {isPlaying && (
              <>
                <motion.div
                  className="absolute -top-2 -right-2"
                  animate={{ y: [-5, -15], opacity: [1, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Music className="w-3 h-3 text-bordeaux" />
                </motion.div>
                <motion.div
                  className="absolute -top-1 -left-2"
                  animate={{ y: [-5, -15], opacity: [1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  <Music className="w-3 h-3 text-rouge-vin" />
                </motion.div>
              </>
            )}
          </motion.button>
        </motion.div>
      </motion.div>
    </>
  )
}
