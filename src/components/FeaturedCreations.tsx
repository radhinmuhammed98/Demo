import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { waProductLink } from '../config/brand'

import anniversaryImg from '../assets/anniversary_gift_box.png'
import chocoFlowerImg from '../assets/chocolate_flower_hamper.png'
import engagementImg from '../assets/engagement_hamper.png'
import memoryBoxImg from '../assets/memory_box.png'
import miniGiftImg from '../assets/mini_sweet_surprise.png'

interface Creation {
  img: string
  name: string
  tag: string
  waName: string
  tilt: string
}

const creations: Creation[] = [
  {
    img: anniversaryImg,
    name: 'Anniversary Gift Box',
    tag: 'Anniversary',
    waName: 'Anniversary Gift Box',
    tilt: '-2deg',
  },
  {
    img: chocoFlowerImg,
    name: 'Chocolate & Flower Hamper',
    tag: 'Chocolate',
    waName: 'Chocolate & Flower Hamper',
    tilt: '1.5deg',
  },
  {
    img: engagementImg,
    name: 'Engagement Surprise Hamper',
    tag: 'Engagement',
    waName: 'Engagement Surprise Hamper',
    tilt: '-1deg',
  },
  {
    img: memoryBoxImg,
    name: 'Personalized Memory Box',
    tag: 'Photo Gift',
    waName: 'Personalized Memory Box',
    tilt: '2deg',
  },
  {
    img: miniGiftImg,
    name: 'Mini Sweet Surprise',
    tag: 'Mini Gift',
    waName: 'Mini Sweet Surprise',
    tilt: '-1.5deg',
  },
  {
    img: anniversaryImg,
    name: 'Premium Red Gift Hamper',
    tag: 'Premium',
    waName: 'Premium Red Gift Hamper',
    tilt: '1deg',
  },
]

export default function FeaturedCreations() {
  const ref = useRef(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [activeDot, setActiveDot] = useState(0)

  // Drag to scroll
  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    let isDown = false, startX = 0, scrollLeft = 0
    const md = (e: MouseEvent) => { isDown = true; startX = e.pageX - el.offsetLeft; scrollLeft = el.scrollLeft }
    const ml = () => { isDown = false }
    const mu = () => { isDown = false }
    const mm = (e: MouseEvent) => {
      if (!isDown) return
      e.preventDefault()
      el.scrollLeft = scrollLeft - (e.pageX - el.offsetLeft - startX) * 1.4
    }
    el.addEventListener('mousedown', md)
    el.addEventListener('mouseleave', ml)
    el.addEventListener('mouseup', mu)
    el.addEventListener('mousemove', mm)
    return () => {
      el.removeEventListener('mousedown', md)
      el.removeEventListener('mouseleave', ml)
      el.removeEventListener('mouseup', mu)
      el.removeEventListener('mousemove', mm)
    }
  }, [])

  const handleScroll = () => {
    const el = scrollRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    const idx = Math.round((el.scrollLeft / max) * (creations.length - 1))
    setActiveDot(Math.min(Math.max(idx, 0), creations.length - 1))
  }

  return (
    <section
      id="featured"
      className="py-20 overflow-hidden"
      style={{ background: 'var(--ivory)' }}
    >
      {/* Header */}
      <div className="text-center mb-10 px-5" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: 4 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: 2 } : {}}
          transition={{ duration: 0.5, type: 'spring', stiffness: 260 }}
          className="sticker sticker-angled-pos inline-block mb-5"
        >
          Our Work
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black leading-tight mb-2"
          style={{
            fontSize: 'clamp(2rem, 7vw, 3.2rem)',
            color: 'var(--text-dark)',
            letterSpacing: '-0.02em',
          }}
        >
          Gifts we’ve <em className="italic" style={{ color: 'var(--red)' }}>loved</em> making
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="font-sans font-normal"
          style={{ fontSize: '0.9rem', color: 'var(--text-soft)' }}
        >
          Swipe to explore some of our most-loved handmade gifts
        </motion.p>
      </div>

      {/* Scroll track */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.3 }}
        ref={scrollRef}
        onScroll={handleScroll}
        className="no-scrollbar overflow-x-auto cursor-grab active:cursor-grabbing"
        style={{ padding: '12px 24px 32px' }}
      >
        <div className="flex gap-5" style={{ width: 'max-content' }}>
          {creations.map((c, i) => (
            <motion.div
              key={c.name + i}
              whileHover={{ y: -10, rotate: parseFloat(c.tilt) * 0.5 + 'deg' }}
              transition={{ type: 'spring', stiffness: 280, damping: 18 }}
              className="flex-shrink-0 cursor-pointer"
              style={{
                width: 210,
                transform: `rotate(${c.tilt})`,
              }}
            >
              {/* Card */}
              <div
                className="rounded-2xl overflow-hidden"
                style={{
                  background: 'white',
                  border: '2.5px solid var(--brutal-shadow)',
                  boxShadow: '5px 5px 0 var(--brutal-shadow)',
                }}
              >
                {/* Image area */}
                <div className="relative overflow-hidden" style={{ height: 220, background: 'var(--ivory-warm)' }}>
                  <img
                    src={c.img}
                    alt={c.name}
                    className="w-full h-full object-cover"
                    style={{ transition: 'transform 0.4s ease' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                    draggable={false}
                  />
                  {/* Champagne top strip with shimmer */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 overflow-hidden"
                    style={{ background: 'linear-gradient(90deg, var(--champ-muted), var(--champ), var(--champ-muted))' }}
                  >
                    <motion.div
                      className="h-full"
                      style={{ width: '40%', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)' }}
                      animate={{ x: ['-100%', '350%'] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: i * 0.6 + 2.5 }}
                    />
                  </div>
                </div>

                {/* Info */}
                <div className="p-3.5" style={{ borderTop: '2px solid var(--brutal-shadow)' }}>
                  <p
                    className="font-display font-black leading-snug mb-2"
                    style={{ fontSize: '0.88rem', color: 'var(--text-dark)', letterSpacing: '-0.01em' }}
                  >
                    {c.name}
                  </p>
                  <div className="flex items-center justify-between">
                    {/* Tag */}
                    <span
                      className="font-sans font-bold rounded-full px-2.5 py-0.5 uppercase"
                      style={{
                        fontSize: '0.58rem',
                        letterSpacing: '1.2px',
                        background: 'var(--red-pale)',
                        color: 'var(--red)',
                        border: '1.5px solid var(--red)',
                      }}
                    >
                      {c.tag}
                    </span>

                    {/* WhatsApp order */}
                    <a
                      href={waProductLink(c.waName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-sans font-bold no-underline"
                      style={{
                        fontSize: '0.66rem',
                        color: 'var(--wa-green)',
                        letterSpacing: '0.02em',
                      }}
                      onClick={e => e.stopPropagation()}
                    >
                      <MessageCircle size={11} strokeWidth={2.5} />
                      Order
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Indicator dots */}
      <div className="flex justify-center gap-1.5 mt-1">
        {creations.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === activeDot ? 22 : 6,
              height: 6,
              background: i === activeDot ? 'var(--red)' : 'var(--blush-deep)',
              opacity: i === activeDot ? 1 : 0.35,
              border: i === activeDot ? '1.5px solid var(--brutal-shadow)' : 'none',
            }}
          />
        ))}
      </div>
    </section>
  )
}
