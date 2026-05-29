import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Package, CalendarCheck, Truck } from 'lucide-react'

const tags = [
  { label: 'Carefully Packaged', Icon: Package,       bg: 'var(--choco)',    color: 'var(--champ-light)' },
  { label: 'On-Time Delivery',   Icon: CalendarCheck, bg: 'var(--wa-green)', color: 'white' },
  { label: 'All of Kerala',       Icon: Truck,         bg: 'var(--red)',      color: 'white' },
]

export default function Delivery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="delivery" className="py-20 px-5 text-center" style={{ background: 'var(--ivory-warm)' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 32, rotate: -1 }}
        animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
        transition={{ duration: 0.6, ease: 'circOut' as const }}
        className="max-w-[480px] mx-auto relative"
        style={{
          background: 'var(--ivory)',
          border: '2.5px solid var(--brutal-shadow)',
          boxShadow: '7px 7px 0 var(--brutal-shadow)',
          borderRadius: '20px',
          padding: '36px 28px',
          overflow: 'hidden',
        }}
      >
        {/* Champagne top stripe with shimmer */}
        <div
          className="absolute top-0 left-0 right-0 h-1.5 overflow-hidden"
          style={{ background: 'linear-gradient(90deg, var(--champ-muted), var(--champ), var(--champ-muted))' }}
        >
          <motion.div
            className="absolute inset-y-0"
            style={{ width: '35%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)' }}
            animate={{ x: ['-100%', '400%'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', repeatDelay: 4 }}
          />
        </div>

        {/* Sticker — product-focused, not location-focused */}
        <div className="flex justify-center mb-5">
          <motion.span
            initial={{ opacity: 0, scale: 0.6, rotate: -4 }}
            animate={inView ? { opacity: 1, scale: 1, rotate: -2 } : {}}
            transition={{ delay: 0.2, type: 'spring', stiffness: 260 }}
            whileHover={{ scale: 1.06, rotate: '0deg' }}
            className="inline-flex items-center gap-2 font-sans font-bold px-4 py-2 rounded-full uppercase cursor-default"
            style={{
              fontSize: '0.65rem',
              letterSpacing: '1.5px',
              background: 'var(--red)',
              color: 'white',
              border: '2px solid var(--brutal-shadow)',
              boxShadow: '2px 2px 0 var(--brutal-shadow)',
            }}
          >
            <Truck size={11} strokeWidth={2.5} />
            We Deliver
          </motion.span>
        </div>

        <h2
          className="font-display font-black leading-tight mb-4 relative z-10"
          style={{
            fontSize: 'clamp(1.6rem, 5vw, 2.2rem)',
            color: 'var(--text-dark)',
            letterSpacing: '-0.02em',
          }}
        >
          Your gift, <em className="italic" style={{ color: 'var(--red)' }}>right on time</em>
        </h2>

        <p
          className="font-sans font-normal leading-relaxed mb-7 relative z-10"
          style={{ fontSize: '0.87rem', color: 'var(--text-soft)' }}
        >
          Every gift is carefully packaged to arrive in perfect condition — delivered across Kerala on the exact date you need it.
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2.5 justify-center relative z-10">
          {tags.map((t, i) => (
            <motion.span
              key={t.label}
              initial={{ opacity: 0, scale: 0.6, rotate: -5 }}
              animate={inView ? { opacity: 1, scale: 1, rotate: i % 2 === 0 ? -2 : 2 } : {}}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 260 }}
              whileHover={{ scale: 1.05, rotate: '0deg' }}
              className="inline-flex items-center gap-1.5 font-sans font-bold rounded-full px-3.5 py-1.5 uppercase cursor-default"
              style={{
                fontSize: '0.65rem',
                letterSpacing: '1.2px',
                background: t.bg,
                color: t.color,
                border: '2px solid var(--brutal-shadow)',
                boxShadow: '2px 2px 0 var(--brutal-shadow)',
              }}
            >
              <t.Icon size={11} strokeWidth={2.5} />
              {t.label}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
