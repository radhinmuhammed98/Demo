import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { waProductLink } from '../config/brand'

interface Product {
  icon: string
  name: string
  desc: string
  tag: string
  tagColor: string
  tagText: string
  waName: string
}

const products: Product[] = [
  {
    icon: '♡',
    name: 'Anniversary Hampers',
    desc: 'Romantic curated hampers with chocolates, florals & personal touches for your milestone moments.',
    tag: 'Bestseller',
    tagColor: '#C8213A',
    tagText: 'white',
    waName: 'Anniversary Hamper',
  },
  {
    icon: '◈',
    name: 'Chocolate Gift Boxes',
    desc: 'Artisan chocolates in premium white gift boxes — a timeless choice that works for every occasion.',
    tag: 'Customer Pick',
    tagColor: '#2A1005',
    tagText: '#FFF1C7',
    waName: 'Chocolate Gift Box',
  },
  {
    icon: '✦',
    name: 'Custom Surprise Boxes',
    desc: 'Build your own — pick your items and we\u2019ll assemble a thoughtfully curated, one-of-a-kind gift.',
    tag: 'Popular',
    tagColor: '#D8B76A',
    tagText: '#2A1005',
    waName: 'Custom Surprise Box',
  },
  {
    icon: '❋',
    name: 'Engagement Hampers',
    desc: 'Elegantly curated hampers to mark the start of a beautiful journey — premium, personal, and beautifully wrapped.',
    tag: 'Special',
    tagColor: '#C8213A',
    tagText: 'white',
    waName: 'Engagement Hamper',
  },
  {
    icon: '◇',
    name: 'Mini Budget Gifts',
    desc: 'Carefully arranged mini gifts that feel thoughtful and well-presented — at a price that works for you.',
    tag: 'Budget Friendly',
    tagColor: '#2A1005',
    tagText: '#FFF1C7',
    waName: 'Mini Budget Gift',
  },
  {
    icon: '✿',
    name: 'Personalized Name & Photo Gifts',
    desc: 'Custom name keepsakes, photo prints, and memory boxes — gifts made to be kept and remembered.',
    tag: 'Unique',
    tagColor: '#D8B76A',
    tagText: '#2A1005',
    waName: 'Personalized Name & Photo Gift',
  },
]

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36, rotate: index % 2 === 0 ? -1 : 1 }}
      animate={inView ? { opacity: 1, y: 0, rotate: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, rotate: index % 2 === 0 ? -0.8 : 0.8 }}
      className="relative flex flex-col"
      style={{
        background: 'var(--ivory)',
        border: '2.5px solid var(--brutal-shadow)',
        boxShadow: '5px 5px 0 var(--brutal-shadow)',
        borderRadius: '16px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'box-shadow 0.12s ease, transform 0.12s ease',
      }}
      onMouseEnter={e => (e.currentTarget.style.boxShadow = '3px 3px 0 var(--brutal-shadow)')}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = '5px 5px 0 var(--brutal-shadow)')}
    >
      {/* Sticker tag — top right, rotated */}
      <div
        className="absolute top-3 right-2 z-10 font-sans text-[0.56rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
        style={{
          background: product.tagColor,
          color: product.tagText,
          border: '1.5px solid var(--brutal-shadow)',
          boxShadow: '1.5px 1.5px 0 var(--brutal-shadow)',
          transform: 'rotate(3deg)',
          letterSpacing: '1px',
          transition: 'transform 0.2s ease, box-shadow 0.15s ease',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'rotate(0deg) scale(1.06)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'rotate(3deg) scale(1)' }}
      >
        {product.tag}
      </div>

      {/* Champagne top stripe with shimmer */}
      <div
        className="h-1 overflow-hidden"
        style={{
          background: 'linear-gradient(90deg, var(--champ-muted), var(--champ), var(--champ-muted))',
        }}
      >
        <motion.div
          className="h-full"
          style={{ width: '40%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)' }}
          animate={{ x: ['-100%', '350%'] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: index * 0.8 + 3 }}
        />
      </div>

      {/* Icon area */}
      <div
        className="px-5 pt-5 pb-3"
        style={{ background: `linear-gradient(135deg, white 0%, var(--ivory-warm) 100%)` }}
      >
        <div
          className="text-3xl font-display leading-none mb-1"
          style={{ color: 'var(--red)', fontFamily: 'Georgia, serif' }}
        >
          {product.icon}
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-4 flex flex-col flex-1">
        <h3
          className="font-display font-black leading-tight mb-2"
          style={{ fontSize: '0.92rem', color: 'var(--text-dark)', letterSpacing: '-0.01em' }}
        >
          {product.name}
        </h3>
        <p
          className="font-sans font-normal leading-relaxed mb-4 flex-1"
          style={{ fontSize: '0.74rem', color: 'var(--text-soft)', letterSpacing: '0.01em' }}
        >
          {product.desc}
        </p>

        {/* CTA link */}
        <a
          href={waProductLink(product.waName)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-sans text-[0.72rem] font-bold no-underline self-start group"
          style={{
            color: 'var(--red)',
            borderBottom: '1.5px solid var(--red)',
            paddingBottom: '1px',
            letterSpacing: '0.02em',
          }}
        >
          Enquire Now
          <ArrowRight size={12} strokeWidth={2.5} style={{ transition: 'transform 0.18s ease' }} className="group-hover:translate-x-1" />
        </a>
      </div>
    </motion.div>
  )
}

export default function Products() {
  const headRef = useRef(null)
  const inView = useInView(headRef, { once: true, margin: '-60px' })

  return (
    <section
      id="products"
      className="py-20 px-5"
      style={{ background: 'var(--ivory-warm)' }}
    >
      {/* Header */}
      <div className="text-center mb-12" ref={headRef}>
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: -2 } : {}}
          transition={{ duration: 0.5, type: 'spring', stiffness: 260 }}
          className="sticker sticker-angled inline-block mb-5"
        >
          Gift Collections
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black leading-tight mb-3"
          style={{
            fontSize: 'clamp(2rem, 7vw, 3.2rem)',
            color: 'var(--text-dark)',
            letterSpacing: '-0.02em',
          }}
        >
          Choose the <em className="italic" style={{ color: 'var(--red)' }}>shape</em> of your surprise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="font-sans font-normal max-w-sm mx-auto leading-relaxed"
          style={{ fontSize: '0.9rem', color: 'var(--text-soft)' }}
        >
          Every piece is assembled by hand, with real care and attention to detail.
        </motion.p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-5 max-w-[720px] mx-auto">
        {products.map((p, i) => (
          <ProductCard key={p.name} product={p} index={i} />
        ))}
      </div>
    </section>
  )
}
