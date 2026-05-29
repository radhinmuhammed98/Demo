import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WA_GENERIC, BRAND } from '../config/brand'

export default function Navbar() {
  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-5 py-2.5"
      style={{
        background: 'rgba(250,246,240,0.96)',
        backdropFilter: 'saturate(160%) blur(18px)',
        WebkitBackdropFilter: 'saturate(160%) blur(18px)',
        borderBottom: '2px solid var(--brutal-shadow)',
        boxShadow: '0 2px 0 var(--brutal-shadow)',
      }}
    >
      {/* Logo */}
      <a href="#" className="flex flex-col leading-none no-underline" style={{ gap: 1 }}>
        <span
          className="font-script leading-none"
          style={{ fontSize: '1.75rem', color: 'var(--red)', letterSpacing: '0.02em' }}
        >
          Craft Sherinz
        </span>
        <span
          className="font-sans uppercase"
          style={{ fontSize: '0.48rem', letterSpacing: '3px', color: 'var(--champ-muted)', fontWeight: 700 }}
        >
          Handmade Gifts · Kerala
        </span>
      </a>

      {/* CTA button */}
      <motion.a
        href={WA_GENERIC}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2, x: -1 }}
        whileTap={{ scale: 0.96, y: 2, x: 2 }}
        className="flex items-center gap-1.5 px-4 py-2 text-white font-sans text-xs font-bold no-underline whitespace-nowrap rounded-full"
        style={{
          background: 'var(--red)',
          border: '2px solid var(--brutal-shadow)',
          boxShadow: '3px 3px 0 var(--brutal-shadow)',
          letterSpacing: '0.04em',
          transition: 'box-shadow 0.12s ease',
        }}
        onMouseEnter={e => (e.currentTarget.style.boxShadow = '1px 1px 0 var(--brutal-shadow)')}
        onMouseLeave={e => (e.currentTarget.style.boxShadow = '3px 3px 0 var(--brutal-shadow)')}
        aria-label={`Order on WhatsApp — ${BRAND.name}`}
      >
        <MessageCircle size={13} strokeWidth={2.5} />
        Order Now
      </motion.a>
    </nav>
  )
}
