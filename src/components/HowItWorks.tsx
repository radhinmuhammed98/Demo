import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Share the occasion',
    desc: 'Let us know what you\'re celebrating — anniversary, engagement, birthday, or any other special moment.',
  },
  {
    num: '02',
    title: 'Choose your style & budget',
    desc: 'We offer handmade gifts across a range of budgets. Tell us your preference and we\'ll guide you to the right option.',
  },
  {
    num: '03',
    title: 'Add your personal details',
    desc: 'Share a name, photo, or message and we\'ll incorporate it into your gift — everything is handled by us.',
  },
  {
    num: '04',
    title: 'We craft & deliver on your date',
    desc: 'Your hamper is carefully assembled and delivered to your location on the exact date you need it.',
  },
]

export default function HowItWorks() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="how" className="py-20 px-5" style={{ background: 'var(--ivory-warm)' }}>
      {/* Header */}
      <div className="text-center mb-14" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -4 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: -2 } : {}}
          transition={{ duration: 0.5, type: 'spring', stiffness: 260 }}
          className="sticker sticker-angled inline-block mb-5"
        >
          How It Works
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
          From your <em className="italic" style={{ color: 'var(--red)' }}>idea</em> to their smile
        </motion.h2>
      </div>

      {/* Steps */}
      <div className="max-w-[500px] mx-auto">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
            className="flex gap-5 pb-8 relative"
          >
            {/* Connector line — brutal dashed */}
            {i < steps.length - 1 && (
              <div
                className="absolute left-[21px] top-14 w-0.5"
                style={{
                  bottom: 0,
                  borderLeft: '2px dashed rgba(58,26,10,0.2)',
                }}
              />
            )}

            {/* Number badge */}
            <div
              className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center font-display font-black text-base text-white"
              style={{
                background: 'var(--red)',
                border: '2px solid var(--brutal-shadow)',
                boxShadow: '3px 3px 0 var(--brutal-shadow)',
                letterSpacing: '-0.02em',
              }}
            >
              {step.num}
            </div>

            <div className="pt-1.5">
              <h3
                className="font-display font-black leading-tight mb-1.5"
                style={{ fontSize: '1rem', color: 'var(--text-dark)', letterSpacing: '-0.01em' }}
              >
                {step.title}
              </h3>
              <p
                className="font-sans font-normal leading-relaxed"
                style={{ fontSize: '0.83rem', color: 'var(--text-soft)', letterSpacing: '0.01em' }}
              >
                {step.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
