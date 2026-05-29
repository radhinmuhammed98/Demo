import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

function IconCheck() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="9.5" />
      <path d="M7 11l3 3 5-5" />
    </svg>
  )
}
function IconStar() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 2 13.9 8.26 21 9.27 16 14.14 17.18 21.02 11 17.77 4.82 21.02 6 14.14 1 9.27 8.09 8.26 11 2"/>
    </svg>
  )
}
function IconHeart() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L11 6.67l-2.06-2.06a5.5 5.5 0 0 0-7.78 7.78l2.06 2.06L11 22.23l7.78-7.78 2.06-2.06a5.5 5.5 0 0 0 0-7.78z"/>
    </svg>
  )
}
function IconCalendar() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="18" height="18" rx="2" ry="2"/>
      <line x1="16" y1="1" x2="16" y2="5"/>
      <line x1="8" y1="1" x2="8" y2="5"/>
      <line x1="2" y1="9" x2="20" y2="9"/>
    </svg>
  )
}

const reasons = [
  {
    Icon: IconStar,
    title: 'Affordable & Premium',
    desc: 'High-quality, handmade gifts at fair prices — crafted to look premium without an unreasonable price tag.',
    accentColor: '#C8213A',
    bg: 'var(--red-pale)',
    tagText: 'Best Value',
  },
  {
    Icon: IconHeart,
    title: 'Genuine Handmade Finish',
    desc: 'Every ribbon, note, and detail is chosen to feel personal — individually assembled with real care.',
    accentColor: '#2A1005',
    bg: 'var(--ivory-deep)',
    tagText: 'Handmade',
  },
  {
    Icon: IconCheck,
    title: 'Photo-Worthy Presentation',
    desc: 'Gifts that feel personal before they’re even opened — small details that evoke big feelings.',
    accentColor: '#B88A3A',
    bg: 'var(--champ-light)',
    tagText: 'Premium Look',
  },
  {
    Icon: IconCalendar,
    title: 'On-Date Delivery',
    desc: 'Made for the day they’ll remember. Thoughtfully arranged and beautifully delivered on your exact date.',
    accentColor: '#C8213A',
    bg: 'var(--red-pale)',
    tagText: 'Punctual',
  },
]

export default function WhyChooseUs() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="why"
      className="py-20 px-5"
      style={{ background: 'var(--ivory)' }}
    >
      <div className="text-center mb-12" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: 5 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: 2 } : {}}
          transition={{ duration: 0.5, type: 'spring', stiffness: 260 }}
          className="sticker sticker-angled-pos inline-block mb-5"
        >
          Our Promise
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black leading-tight"
          style={{
            fontSize: 'clamp(2rem, 7vw, 3.2rem)',
            color: 'var(--text-dark)',
            letterSpacing: '-0.02em',
          }}
        >
          Why every <em className="italic" style={{ color: 'var(--red)' }}>detail</em> matters
        </motion.h2>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-[580px] mx-auto">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 28, rotate: i % 2 === 0 ? -1 : 1 }}
            animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 + i * 0.1 }}
            whileHover={{ y: -5, rotate: i % 2 === 0 ? -0.8 : 0.8 }}
            className="rounded-2xl p-4 relative"
            style={{
              background: 'var(--ivory)',
              border: '2.5px solid var(--brutal-shadow)',
              boxShadow: '4px 4px 0 var(--brutal-shadow)',
              cursor: 'default',
              transition: 'box-shadow 0.12s ease, transform 0.12s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '2px 2px 0 var(--brutal-shadow)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = '4px 4px 0 var(--brutal-shadow)')}
          >
            {/* Rotated sticker tag */}
            <div
              className="absolute -top-2.5 right-3 font-sans font-bold rounded-full px-2.5 py-0.5 uppercase"
              style={{
                fontSize: '0.5rem',
                letterSpacing: '1.2px',
                background: r.accentColor,
                color: r.accentColor === '#B88A3A' ? '#2A1005' : 'white',
                border: '1.5px solid var(--brutal-shadow)',
                boxShadow: '1px 1px 0 var(--brutal-shadow)',
                transform: 'rotate(3deg)',
              }}
            >
              {r.tagText}
            </div>

            {/* Icon */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
              style={{
                background: r.bg,
                border: '2px solid var(--brutal-shadow)',
                color: r.accentColor,
              }}
            >
              <r.Icon />
            </div>

            <h3
              className="font-display font-black leading-snug mb-1.5"
              style={{ fontSize: '0.9rem', color: 'var(--text-dark)', letterSpacing: '-0.01em' }}
            >
              {r.title}
            </h3>
            <p
              className="font-sans font-normal leading-relaxed"
              style={{ fontSize: '0.74rem', color: 'var(--text-soft)' }}
            >
              {r.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
