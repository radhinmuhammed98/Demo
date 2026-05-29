import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

export default function PolicyNote() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="py-12 px-5" style={{ background: 'var(--ivory)' }}>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55 }}
        className="max-w-[480px] mx-auto flex gap-4 items-start"
        style={{
          background: 'var(--ivory)',
          border: '2.5px solid var(--brutal-shadow)',
          boxShadow: '4px 4px 0 var(--brutal-shadow)',
          borderRadius: '16px',
          padding: '20px 22px',
        }}
      >
        <div
          className="flex-shrink-0 mt-0.5 w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background: 'var(--champ-light)',
            border: '2px solid var(--brutal-shadow)',
            color: 'var(--champ-muted)',
          }}
        >
          <ShieldCheck size={20} strokeWidth={2} />
        </div>
        <div>
          <h3
            className="font-display font-black leading-tight mb-2"
            style={{ fontSize: '0.95rem', color: 'var(--text-dark)', letterSpacing: '-0.01em' }}
          >
            A note on custom orders
          </h3>
          <p
            className="font-sans font-normal leading-relaxed"
            style={{ fontSize: '0.8rem', color: 'var(--text-soft)', letterSpacing: '0.01em' }}
          >
            Every hamper is handmade and customized with care just for you. Confirmed custom orders may not be refundable once work has started — we'll always confirm all details with you before beginning.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
