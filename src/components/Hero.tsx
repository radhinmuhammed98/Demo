import { useState, useEffect, useRef } from 'react'
import { motion, useMotionValue, useTransform, useSpring, useScroll } from 'framer-motion'
import { MessageCircle, Gift } from 'lucide-react'
import { WA_GENERIC } from '../config/brand'
import heroImg from '../assets/hero_hamper.png'

/* ── SVG Decorations ── */
function Ribbon3D({ style }: { style?: React.CSSProperties }) {
  return (
    <svg width="60" height="24" viewBox="0 0 60 24" style={style}>
      <path d="M0 12 Q15 0 30 12 Q45 24 60 12" fill="none" stroke="#D8B76A" strokeWidth="3.5" strokeLinecap="round"/>
      <path d="M0 12 Q15 4 30 12 Q45 20 60 12" fill="none" stroke="#FFF1C7" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
    </svg>
  )
}

function BowSVG({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 40 30">
      <ellipse cx="10" cy="15" rx="9" ry="6" fill="#D8B76A" transform="rotate(-15 10 15)"/>
      <ellipse cx="10" cy="15" rx="9" ry="6" fill="none" stroke="#1C0A02" strokeWidth="1.5" transform="rotate(-15 10 15)"/>
      <ellipse cx="30" cy="15" rx="9" ry="6" fill="#D8B76A" transform="rotate(15 30 15)"/>
      <ellipse cx="30" cy="15" rx="9" ry="6" fill="none" stroke="#1C0A02" strokeWidth="1.5" transform="rotate(15 30 15)"/>
      <circle cx="20" cy="15" r="4.5" fill="#B88A3A" stroke="#1C0A02" strokeWidth="1.5"/>
      <line x1="17" y1="18" x2="14" y2="28" stroke="#D8B76A" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="23" y1="18" x2="26" y2="28" stroke="#D8B76A" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  )
}

function HeartSVG({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28">
      <path d="M14 24 C14 24 3 16 3 9 C3 5.7 5.7 3 9 3 C11.2 3 13.2 4.2 14 6 C14.8 4.2 16.8 3 19 3 C22.3 3 25 5.7 25 9 C25 16 14 24 14 24Z" fill="#C8213A" stroke="#1C0A02" strokeWidth="1.5"/>
    </svg>
  )
}

function ChocBlock({ size = 36 }: { size?: number }) {
  const s = size
  return (
    <svg width={s} height={s * 0.7} viewBox="0 0 36 25">
      <rect x="0" y="6" width="36" height="19" rx="3" fill="#5C2A0E" stroke="#1C0A02" strokeWidth="1.5"/>
      <rect x="0" y="0" width="36" height="19" rx="3" fill="#8B4520"/>
      <rect x="0" y="0" width="36" height="19" rx="3" fill="none" stroke="#1C0A02" strokeWidth="1.5"/>
      <line x1="12" y1="0" x2="12" y2="19" stroke="#1C0A02" strokeWidth="1" opacity="0.5"/>
      <line x1="24" y1="0" x2="24" y2="19" stroke="#1C0A02" strokeWidth="1" opacity="0.5"/>
      <line x1="0" y1="9.5" x2="36" y2="9.5" stroke="#1C0A02" strokeWidth="1" opacity="0.5"/>
      <rect x="2" y="2" width="32" height="4" rx="1" fill="rgba(255,255,255,0.12)"/>
    </svg>
  )
}

/* Petal / floral shape */
function PetalSVG({ size = 20, color = '#F2C4CE' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20">
      <ellipse cx="10" cy="10" rx="4" ry="9" fill={color} opacity="0.75" transform="rotate(0 10 10)"/>
      <ellipse cx="10" cy="10" rx="4" ry="9" fill={color} opacity="0.6" transform="rotate(60 10 10)"/>
      <ellipse cx="10" cy="10" rx="4" ry="9" fill={color} opacity="0.6" transform="rotate(120 10 10)"/>
      <circle cx="10" cy="10" r="2.5" fill="#D8B76A" opacity="0.9"/>
    </svg>
  )
}

/* Floating decorations config */
const floaters = [
  { Component: Ribbon3D, style: { top: '8%', left: '-3%', rotate: '-20deg', opacity: 0.42 }, anim: { y: [0, -14, 0], rotate: ['-20deg', '-16deg', '-20deg'] }, dur: 7, del: 0 },
  { Component: Ribbon3D, style: { top: '14%', right: '-2%', rotate: '18deg', opacity: 0.38 }, anim: { y: [0, 11, 0], rotate: ['18deg', '22deg', '18deg'] }, dur: 8, del: 1 },
  { Component: BowSVG as any, style: { bottom: '28%', left: '4%', opacity: 0.48 }, anim: { y: [0, -9, 0], rotate: ['-4deg', '3deg', '-4deg'] }, dur: 6.5, del: 0.5 },
  { Component: HeartSVG as any, style: { top: '44%', right: '5%', opacity: 0.5 }, anim: { y: [0, -11, 0], scale: [1, 1.08, 1] }, dur: 5, del: 2 },
  { Component: ChocBlock as any, style: { bottom: '20%', right: '5%', opacity: 0.45 }, anim: { y: [0, 9, 0], rotate: ['3deg', '-3deg', '3deg'] }, dur: 7.5, del: 1.5 },
  { Component: HeartSVG as any, style: { top: '66%', left: '2%', opacity: 0.4 }, anim: { y: [0, -7, 0], rotate: ['-8deg', '-3deg', '-8deg'] }, dur: 8.5, del: 3 },
  { Component: PetalSVG as any, style: { top: '32%', left: '5%', opacity: 0.38 }, anim: { y: [0, -10, 0], rotate: ['0deg', '30deg', '0deg'] }, dur: 9, del: 1.2 },
  { Component: PetalSVG as any, style: { bottom: '38%', right: '3%', opacity: 0.35 }, anim: { y: [0, 8, 0], rotate: ['20deg', '-10deg', '20deg'] }, dur: 10, del: 2.5 },
]

/* Sticker badges */
const stickers = [
  { text: 'Made to Order', rotate: '-6deg', color: '#C8213A', textColor: 'white', delay: 0.8, top: '18%', left: '3%' },
  { text: 'Personal Touch', rotate: '4deg', color: '#2A1005', textColor: '#FFF1C7', delay: 1.0, top: '28%', right: '2%' },
  { text: 'Premium Finish', rotate: '-3deg', color: '#D8B76A', textColor: '#2A1005', delay: 1.2, bottom: '30%', left: '2%' },
  { text: 'On-Time Delivery', rotate: '5deg', color: '#C8213A', textColor: 'white', delay: 1.4, bottom: '22%', right: '1%' },
]

/* 3D tilt card hook */
function useTilt() {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8])
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleLeave = () => { x.set(0); y.set(0) }
  return { springX, springY, handleMouse, handleLeave }
}

export default function Hero() {
  const { springX, springY, handleMouse, handleLeave } = useTilt()
  const [mounted, setMounted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  useEffect(() => { setMounted(true) }, [])

  /* Subtle scroll-based parallax for decoration layer */
  const { scrollY } = useScroll()
  const decorY = useTransform(scrollY, [0, 400], [0, -40])
  const decorYSlow = useTransform(scrollY, [0, 400], [0, -20])

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  }
  const slideUp = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'circOut' as const } },
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-20 pb-24 overflow-hidden"
      style={{ background: 'var(--ivory)' }}
    >
      {/* Background glows */}
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(200,33,58,0.07) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(216,183,106,0.1) 0%, transparent 70%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Floating decorations — parallax layer (fast) */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ y: decorY }}
        aria-hidden="true"
      >
        {floaters.slice(0, 4).map((f, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={f.style as React.CSSProperties}
            animate={f.anim}
            transition={{ duration: f.dur, repeat: Infinity, ease: 'easeInOut', delay: f.del }}
          >
            <f.Component />
          </motion.div>
        ))}
      </motion.div>

      {/* Floating decorations — parallax layer (slow) */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ y: decorYSlow }}
        aria-hidden="true"
      >
        {floaters.slice(4).map((f, i) => (
          <motion.div
            key={i + 4}
            className="absolute"
            style={f.style as React.CSSProperties}
            animate={f.anim}
            transition={{ duration: f.dur, repeat: Infinity, ease: 'easeInOut', delay: f.del }}
          >
            <f.Component />
          </motion.div>
        ))}
      </motion.div>

      {/* Sticker badges — with hover wobble */}
      {mounted && stickers.map((s, i) => (
        <motion.div
          key={i}
          className="absolute z-20"
          style={{
            top: s.top, left: (s as any).left, right: (s as any).right,
            bottom: (s as any).bottom,
          } as React.CSSProperties}
          initial={{ opacity: 0, scale: 0.3, rotate: parseFloat(s.rotate) - 15 + 'deg' }}
          animate={{
            opacity: 1, scale: 1,
            rotate: s.rotate,
            transition: { delay: s.delay, type: 'spring', stiffness: 300, damping: 18 }
          }}
          whileHover={{ scale: 1.08, rotate: '0deg', transition: { duration: 0.2 } }}
        >
          <span
            className="font-sans text-[0.58rem] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full block whitespace-nowrap cursor-default select-none"
            style={{
              background: s.color,
              color: s.textColor,
              border: '2px solid var(--brutal-shadow)',
              boxShadow: '2px 2px 0 var(--brutal-shadow)',
              letterSpacing: '1.2px',
            }}
          >
            {s.text}
          </span>
        </motion.div>
      ))}

      {/* Main content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full"
      >
        {/* Script logo */}
        <motion.div variants={slideUp} className="mb-4">
          <span
            className="font-script block"
            style={{ fontSize: '1.4rem', color: 'var(--red)', letterSpacing: '0.02em' }}
          >
            Craft Sherinz
          </span>
        </motion.div>

        {/* BIG HEADLINE */}
        <motion.h1
          variants={slideUp}
          className="font-display font-black leading-[1.0] mb-6 text-center"
          style={{
            fontSize: 'clamp(2.6rem, 10vw, 5rem)',
            color: 'var(--text-dark)',
            letterSpacing: '-0.02em',
          }}
        >
          <em className="italic" style={{ color: 'var(--red)' }}>Handmade gifts</em>
          <br />
          <span className="relative inline-block">
            for moments that matter.
            <svg
              className="absolute -bottom-2 left-0 w-full"
              height="8" viewBox="0 0 100 8" preserveAspectRatio="none"
              style={{ overflow: 'visible' }}
            >
              <motion.path
                d="M0 6 Q25 2 50 6 Q75 10 100 6"
                fill="none" stroke="#C8213A" strokeWidth="3.5" strokeLinecap="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
              />
            </svg>
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={slideUp}
          className="font-sans font-normal max-w-[440px] leading-relaxed mb-8"
          style={{
            fontSize: 'clamp(0.88rem, 2.8vw, 1rem)',
            color: 'var(--text-soft)',
            letterSpacing: '0.01em',
          }}
        >
          Custom hampers, chocolate boxes, and keepsake gifts —{' '}
          <strong style={{ color: 'var(--text-mid)', fontWeight: 600 }}>arranged by hand and delivered with care across Kerala.</strong>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={slideUp} className="flex flex-wrap gap-3 justify-center mb-12">
          <motion.a
            href={WA_GENERIC}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3, x: -1 }}
            whileTap={{ scale: 0.96, y: 2, x: 2 }}
            className="relative inline-flex items-center gap-2.5 px-7 py-3.5 font-sans text-sm font-bold text-white no-underline rounded-full overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #25D366, #1DB954)',
              border: '2px solid var(--brutal-shadow)',
              boxShadow: '4px 4px 0 var(--brutal-shadow)',
              letterSpacing: '0.03em',
              transition: 'box-shadow 0.12s ease, transform 0.12s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '2px 2px 0 var(--brutal-shadow)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '4px 4px 0 var(--brutal-shadow)')}
          >
            <MessageCircle size={17} strokeWidth={2.5} />
            Order on WhatsApp
          </motion.a>

          <motion.a
            href="#build"
            whileHover={{ y: -3, x: -1 }}
            whileTap={{ scale: 0.96, y: 2, x: 2 }}
            className="relative inline-flex items-center gap-2 px-7 py-3.5 font-sans text-sm font-bold no-underline rounded-full"
            style={{
              background: 'var(--ivory)',
              color: 'var(--text-dark)',
              border: '2px solid var(--brutal-shadow)',
              boxShadow: '4px 4px 0 var(--brutal-shadow)',
              letterSpacing: '0.03em',
              transition: 'box-shadow 0.12s ease, transform 0.12s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '2px 2px 0 var(--brutal-shadow)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '4px 4px 0 var(--brutal-shadow)')}
          >
            <Gift size={16} strokeWidth={2.5} />
            Build My Gift
          </motion.a>
        </motion.div>

        {/* 3D Tilt Product Card */}
        <motion.div
          variants={slideUp}
          className="perspective-800 w-full max-w-[320px] mx-auto"
        >
          <motion.div
            style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouse}
            onMouseLeave={handleLeave}
            className="relative cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            {/* Card face */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                border: '2.5px solid var(--brutal-shadow)',
                boxShadow: '8px 8px 0 var(--brutal-shadow)',
                background: 'white',
              }}
            >
              {/* Sticker on card */}
              <div
                className="absolute top-3 left-3 z-10 font-sans text-[0.6rem] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                style={{
                  background: 'var(--red)',
                  color: 'white',
                  border: '1.5px solid var(--brutal-shadow)',
                  boxShadow: '2px 2px 0 var(--brutal-shadow)',
                  transform: 'rotate(-3deg)',
                  letterSpacing: '1px',
                }}
              >
                Handmade Finish
              </div>

              {/* Shimmer stripe on champagne accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1 z-10 overflow-hidden"
                style={{ background: 'linear-gradient(90deg, var(--champ-muted), var(--champ), var(--champ-muted))' }}
              >
                <motion.div
                  className="absolute inset-y-0"
                  style={{ width: '40%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)' }}
                  animate={{ x: ['-100%', '350%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
                />
              </div>

              <img
                src={heroImg}
                alt="Premium handmade gift hamper by Craft Sherinz"
                className="w-full"
                style={{ display: 'block', maxHeight: 260, objectFit: 'cover' }}
                draggable={false}
              />

              {/* Bottom label bar */}
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ background: 'var(--ivory)', borderTop: '2px solid var(--brutal-shadow)' }}
              >
                <div>
                  <p className="font-display font-black text-sm leading-none" style={{ color: 'var(--text-dark)' }}>
                    Handmade Hampers
                  </p>
                  <p className="font-sans text-[0.65rem] font-medium mt-0.5" style={{ color: 'var(--text-soft)' }}>
                    Custom Gifts · Kerala
                  </p>
                </div>
                <BowSVG size={32} />
              </div>
            </div>

            {/* 3D depth side */}
            <div
              className="absolute bottom-0 left-2 right-2 h-3 -z-10"
              style={{
                background: 'var(--choco)',
                borderRadius: '0 0 16px 16px',
                transform: 'translateY(6px)',
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 opacity-40"
        aria-hidden="true"
      >
        <span className="font-sans text-[0.55rem] font-bold tracking-[3px] uppercase" style={{ color: 'var(--text-muted)' }}>
          Scroll
        </span>
        <div
          className="w-4 h-4 animate-chevron"
          style={{
            borderRight: '2px solid var(--choco-light)',
            borderBottom: '2px solid var(--choco-light)',
            transform: 'rotate(45deg)',
          }}
        />
      </div>
    </section>
  )
}
