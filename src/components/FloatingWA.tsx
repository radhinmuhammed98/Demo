import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { WA_GENERIC } from '../config/brand'

export default function FloatingWA() {
  return (
    <motion.a
      href={WA_GENERIC}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 3.2, type: 'spring', stiffness: 220, damping: 14 }}
      whileHover={{ scale: 1.14 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-5 right-4 z-[999] w-14 h-14 rounded-full flex items-center justify-center text-white no-underline"
      style={{
        background: '#25D366',
        boxShadow: '0 6px 28px rgba(37,211,102,0.55)',
      }}
    >
      {/* Pulsing ring */}
      <span
        className="absolute inset-0 rounded-full animate-wa-ring"
        style={{ border: '3px solid rgba(37,211,102,0.38)' }}
      />
      <MessageCircle size={28} strokeWidth={2} />
    </motion.a>
  )
}
