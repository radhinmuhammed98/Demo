import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND } from '../config/brand'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
      setTimeout(onComplete, 700)
    }, 2800)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{ background: 'var(--ivory)' }}
        >
          {/* White gift box — brutal style */}
          <div className="relative w-40 h-44 mb-8">
            {/* Box body */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-b-xl"
              style={{
                width: 96,
                height: 80,
                background: 'white',
                border: '2.5px solid var(--brutal-shadow)',
                boxShadow: '5px 5px 0 var(--brutal-shadow)',
              }}
            >
              {/* Champagne vertical ribbon */}
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2"
                style={{ width: 14, background: 'linear-gradient(180deg, var(--champ), var(--champ-muted))' }}
              />
              {/* Champagne horizontal ribbon */}
              <div
                className="absolute inset-x-0 top-1/2 -translate-y-1/2"
                style={{ height: 14, background: 'linear-gradient(90deg, var(--champ), var(--champ-muted))' }}
              />
            </motion.div>

            {/* Lid with opening animation */}
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 rounded-xl"
              style={{
                top: 28,
                width: 112,
                height: 42,
                background: 'white',
                border: '2.5px solid var(--brutal-shadow)',
                transformOrigin: 'top center',
              }}
              animate={{
                y: [0, 0, -32, -32, 0, 0],
                rotateX: [0, 0, -20, -20, 0, 0],
              }}
              transition={{
                duration: 2.6,
                times: [0, 0.15, 0.42, 0.65, 0.82, 1],
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Lid champagne ribbon */}
              <div
                className="absolute inset-y-0 left-1/2 -translate-x-1/2"
                style={{ width: 14, background: 'linear-gradient(180deg, var(--champ), var(--champ-muted))' }}
              />
              {/* Bow */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-9">
                <div
                  className="absolute top-2 left-0 w-5 h-5"
                  style={{
                    background: 'var(--champ)',
                    borderRadius: '50% 50% 0 50%',
                    transform: 'rotate(45deg)',
                    border: '1.5px solid var(--brutal-shadow)',
                    boxShadow: '1px 1px 0 var(--brutal-shadow)',
                  }}
                />
                <div
                  className="absolute top-2 right-0 w-5 h-5"
                  style={{
                    background: 'var(--champ)',
                    borderRadius: '50% 50% 50% 0',
                    transform: 'rotate(-45deg)',
                    border: '1.5px solid var(--brutal-shadow)',
                    boxShadow: '1px 1px 0 var(--brutal-shadow)',
                  }}
                />
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                  style={{ background: 'var(--champ-muted)', border: '1.5px solid var(--brutal-shadow)' }}
                />
              </div>
            </motion.div>

            {/* Sparkle dots — champagne */}
            {[
              { top: '20%', left: '10%', delay: 0.5, size: 6 },
              { top: '10%', left: '60%', delay: 0.8, size: 4 },
              { top: '65%', left: '5%', delay: 1.1, size: 5 },
              { top: '18%', right: '8%', delay: 1.3, size: 6 },
              { bottom: '20%', right: '12%', delay: 1.5, size: 4 },
            ].map((s, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: s.size, height: s.size,
                  background: 'var(--champ)',
                  border: '1px solid var(--champ-muted)',
                  top: s.top, left: (s as any).left,
                  right: (s as any).right,
                  bottom: (s as any).bottom,
                }}
                animate={{ opacity: [0, 0, 1, 0.5, 0], scale: [0, 0, 1.5, 1, 0] }}
                transition={{
                  duration: 2.6,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          {/* Brand name */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-script leading-none mb-1"
            style={{ fontSize: '3rem', color: 'var(--red)' }}
          >
            {BRAND.name}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="font-sans uppercase text-center mb-6"
            style={{ fontSize: '0.54rem', letterSpacing: '3.5px', color: 'var(--champ-muted)', fontWeight: 700 }}
          >
            Handmade Gifts · Kerala
          </motion.p>

          {/* Loading dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75 }}
            className="flex gap-2"
          >
            {[
              { bg: 'var(--red)', delay: 0 },
              { bg: 'var(--champ)', delay: 0.18 },
              { bg: 'var(--choco-mid)', delay: 0.36 },
            ].map((d, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{
                  background: d.bg,
                  border: '1px solid var(--brutal-shadow)',
                }}
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 0.9, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
