import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WA_GENERIC } from '../config/brand'

export default function FinalCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="cta"
      className="relative py-28 px-5 text-center overflow-hidden"
      style={{ background: 'var(--choco)' }}
    >
      {/* Big decorative background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-black uppercase select-none"
          style={{
            fontSize: 'clamp(6rem, 22vw, 18rem)',
            color: 'rgba(255,255,255,0.03)',
            letterSpacing: '-0.05em',
            lineHeight: 1,
            whiteSpace: 'nowrap',
          }}
        >
          ORDER
        </span>
      </div>

      {/* Floating SVG decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute"
          style={{ top: '12%', left: '8%', opacity: 0.5 }}
          animate={{ y: [0, -12, 0], rotate: ['-5deg', '2deg', '-5deg'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="32" height="32" viewBox="0 0 28 28">
            <path d="M14 24 C14 24 3 16 3 9 C3 5.7 5.7 3 9 3 C11.2 3 13.2 4.2 14 6 C14.8 4.2 16.8 3 19 3 C22.3 3 25 5.7 25 9 C25 16 14 24 14 24Z" fill="#C8213A" stroke="#FFF1C7" strokeWidth="1.5"/>
          </svg>
        </motion.div>
        <motion.div
          className="absolute"
          style={{ top: '20%', right: '10%', opacity: 0.45 }}
          animate={{ y: [0, 10, 0], rotate: ['10deg', '16deg', '10deg'] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <svg width="42" height="18" viewBox="0 0 60 24">
            <path d="M0 12 Q15 0 30 12 Q45 24 60 12" fill="none" stroke="#D8B76A" strokeWidth="3.5" strokeLinecap="round"/>
          </svg>
        </motion.div>
        <motion.div
          className="absolute"
          style={{ bottom: '20%', left: '10%', opacity: 0.4 }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <svg width="30" height="22" viewBox="0 0 40 30">
            <ellipse cx="10" cy="15" rx="9" ry="6" fill="#D8B76A" transform="rotate(-15 10 15)" opacity="0.8"/>
            <ellipse cx="30" cy="15" rx="9" ry="6" fill="#D8B76A" transform="rotate(15 30 15)" opacity="0.8"/>
            <circle cx="20" cy="15" r="4.5" fill="#B88A3A"/>
          </svg>
        </motion.div>
        <motion.div
          className="absolute"
          style={{ bottom: '16%', right: '8%', opacity: 0.45 }}
          animate={{ y: [0, -9, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <svg width="28" height="28" viewBox="0 0 28 28">
            <path d="M14 24 C14 24 3 16 3 9 C3 5.7 5.7 3 9 3 C11.2 3 13.2 4.2 14 6 C14.8 4.2 16.8 3 19 3 C22.3 3 25 5.7 25 9 C25 16 14 24 14 24Z" fill="#D9899A" stroke="#FFF" strokeWidth="1"/>
          </svg>
        </motion.div>
      </div>

      <div ref={ref} className="relative z-10">
        {/* Sticker */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -8 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: -3 } : {}}
          transition={{ duration: 0.5, type: 'spring', stiffness: 260 }}
          className="sticker sticker-angled inline-block mb-6"
        >
          Get Started
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black leading-tight mb-5"
          style={{
            fontSize: 'clamp(2.2rem, 9vw, 4rem)',
            color: 'white',
            letterSpacing: '-0.02em',
          }}
        >
          Ready to{' '}
          <em className="italic" style={{ color: '#F03050' }}>make</em>
          <br />
          their day?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="font-sans font-normal max-w-[380px] mx-auto leading-relaxed mb-10"
          style={{ fontSize: '0.92rem', color: 'rgba(255,255,255,0.65)' }}
        >
          Share the occasion, date, and your idea —{' '}
          <span style={{ color: 'var(--champ)', fontWeight: 600 }}>we’ll help turn it into a gift worth remembering.</span>
        </motion.p>

        <motion.a
          href={WA_GENERIC}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3, type: 'spring', stiffness: 250 }}
          whileHover={{ y: -4, x: -2 }}
          whileTap={{ scale: 0.96, y: 2, x: 2 }}
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full font-sans font-bold text-base text-white no-underline"
          style={{
            background: 'linear-gradient(135deg, #25D366, #1DB954)',
            border: '2.5px solid rgba(255,255,255,0.5)',
            boxShadow: '5px 5px 0 rgba(255,255,255,0.2)',
            letterSpacing: '0.04em',
            transition: 'box-shadow 0.12s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '2px 2px 0 rgba(255,255,255,0.2)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = '5px 5px 0 rgba(255,255,255,0.2)')}
        >
          <MessageCircle size={20} strokeWidth={2.5} />
          Start Order on WhatsApp
        </motion.a>
      </div>
    </section>
  )
}
