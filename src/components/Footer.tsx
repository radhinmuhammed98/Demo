import { MessageCircle, MapPin, Truck } from 'lucide-react'
import { WA_GENERIC, BRAND } from '../config/brand'

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

export default function Footer() {
  return (
    <footer
      className="pt-14 pb-10 px-5 text-center"
      style={{
        background: 'var(--choco)',
        borderTop: '3px solid rgba(255,255,255,0.08)',
      }}
    >
      {/* Champagne top accent */}
      <div
        className="w-full h-px mb-10"
        style={{ background: 'linear-gradient(90deg, transparent, var(--champ), transparent)' }}
      />

      {/* Brand */}
      <div
        className="font-script mb-1"
        style={{ fontSize: '2.3rem', color: 'var(--red-light)', lineHeight: 1 }}
      >
        {BRAND.name}
      </div>
      <p
        className="font-sans uppercase text-center mb-7"
        style={{
          fontSize: '0.5rem',
          letterSpacing: '3.5px',
          color: 'var(--champ)',
          fontWeight: 700,
          opacity: 0.7,
        }}
      >
        Handmade Gifts · Kerala
      </p>

      {/* Links */}
      <div className="flex gap-3 justify-center mb-8">
        <a
          href={WA_GENERIC}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-sans text-xs font-bold text-white no-underline"
          style={{
            background: '#25D366',
            border: '2px solid rgba(255,255,255,0.2)',
            boxShadow: '3px 3px 0 rgba(255,255,255,0.15)',
            letterSpacing: '0.03em',
            transition: 'opacity 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        >
          <MessageCircle size={13} strokeWidth={2.5} />
          WhatsApp
        </a>
        <a
          href={BRAND.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-sans text-xs font-bold text-white no-underline"
          style={{
            background: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)',
            border: '2px solid rgba(255,255,255,0.2)',
            boxShadow: '3px 3px 0 rgba(255,255,255,0.12)',
            letterSpacing: '0.03em',
          }}
        >
          <InstagramIcon />
          Instagram
        </a>
      </div>

      <hr className="border-none mb-7" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }} />

      {/* Info */}
      <p
        className="font-sans font-light leading-loose"
        style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.28)' }}
      >
        <span className="inline-flex items-center justify-center gap-1.5 mb-1">
          <MapPin size={10} strokeWidth={1.5} />
          {BRAND.location}
        </span>
        <br />
        Handcrafted with care — one order at a time
      </p>
      <div
        className="inline-flex items-center gap-1.5 mt-3 px-4 py-1.5 rounded-full font-sans font-bold"
        style={{
          fontSize: '0.65rem',
          background: 'rgba(216,183,106,0.12)',
          color: 'var(--champ)',
          letterSpacing: '0.04em',
          border: '1px solid rgba(216,183,106,0.25)',
        }}
      >
        <Truck size={11} strokeWidth={2} />
        {BRAND.delivery}
      </div>
    </footer>
  )
}
