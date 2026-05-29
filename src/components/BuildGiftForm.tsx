import { useRef, useState, type FormEvent } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send } from 'lucide-react'
import { waLink } from '../config/brand'

const occasions = [
  'Birthday', 'Anniversary', "Valentine's Day", 'Wedding',
  'Baby Shower', 'Graduation', 'Farewell', 'Just Because', 'Other',
]
const giftTypes = [
  'Anniversary Hamper', 'Chocolate Gift Box', 'Custom Surprise Box',
  'Engagement Hamper', 'Mini Budget Gift',
  'Personalized Name & Photo Gift', 'Surprise Me!',
]
const budgets = [
  'Under ₹300', '₹300 – ₹500', '₹500 – ₹800',
  '₹800 – ₹1200', '₹1200 – ₹2000', '₹2000+',
]

const inputBase =
  'w-full px-3.5 py-2.5 rounded-xl outline-none transition-all duration-200 font-sans'
const inputStyle: React.CSSProperties = {
  background: 'var(--ivory)',
  border: '2px solid var(--brutal-shadow)',
  boxShadow: '2px 2px 0 var(--brutal-shadow)',
  color: 'var(--text-dark)',
  fontFamily: 'Plus Jakarta Sans, sans-serif',
  fontSize: '0.84rem',
  fontWeight: 500,
}
const focusStyle: React.CSSProperties = {
  background: 'white',
  boxShadow: '3px 3px 0 var(--red)',
  borderColor: 'var(--red)',
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label
        className="block font-sans font-bold uppercase mb-1.5"
        style={{ fontSize: '0.62rem', letterSpacing: '1.8px', color: 'var(--text-mid)' }}
      >
        {label}{required && <span className="ml-0.5" style={{ color: 'var(--red)' }}>*</span>}
      </label>
      {children}
    </div>
  )
}

function Select({
  id, value, onChange, options, placeholder,
}: {
  id: string; value: string; onChange: (v: string) => void; options: string[]; placeholder: string
}) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      id={id}
      value={value}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={inputBase}
      style={{
        ...inputStyle,
        ...(focused ? focusStyle : {}),
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%235C2A0E' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 12px center',
        paddingRight: '36px',
      }}
    >
      <option value="">{placeholder}</option>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  )
}

function Input({
  id, value, onChange, type = 'text', placeholder, min,
}: {
  id: string; value: string; onChange: (v: string) => void
  type?: string; placeholder?: string; min?: string
}) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      id={id}
      type={type}
      value={value}
      placeholder={placeholder}
      min={min}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={inputBase}
      style={{ ...inputStyle, ...(focused ? focusStyle : {}) }}
    />
  )
}

function Textarea({
  id, value, onChange, placeholder,
}: {
  id: string; value: string; onChange: (v: string) => void; placeholder: string
}) {
  const [focused, setFocused] = useState(false)
  return (
    <textarea
      id={id}
      value={value}
      placeholder={placeholder}
      onChange={e => onChange(e.target.value)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      rows={3}
      className={`${inputBase} resize-y`}
      style={{ ...inputStyle, ...(focused ? focusStyle : {}), minHeight: '80px' }}
    />
  )
}

export default function BuildGiftForm() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const today = new Date().toISOString().split('T')[0]

  const [form, setForm] = useState({
    occasion: '', giftType: '', budget: '',
    deliveryDate: '', nameMsg: '', deliveryPlace: '', notes: '',
  })
  const set = (key: keyof typeof form) => (val: string) => setForm(f => ({ ...f, [key]: val }))

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const v = (val: string) => val || '—'
    const msg = [
      `🎀 *New Gift Order — Craft Sherinz*`,
      ``,
      `🎉 *Occasion:* ${v(form.occasion)}`,
      `🎁 *Gift Type:* ${v(form.giftType)}`,
      `💸 *Budget:* ${v(form.budget)}`,
      `📅 *Delivery Date:* ${v(form.deliveryDate)}`,
      `📝 *Name / Message:* ${v(form.nameMsg)}`,
      `📍 *Delivery Place:* ${v(form.deliveryPlace)}`,
      `📋 *Extra Notes:* ${v(form.notes)}`,
      ``,
      `Looking forward to it! 💕`,
    ].join('\n')
    window.open(waLink(msg), '_blank')
  }

  return (
    <section
      id="build"
      className="py-20 px-5"
      style={{ background: 'var(--ivory-warm)' }}
    >
      {/* Header */}
      <div className="text-center mb-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -6 }}
          animate={inView ? { opacity: 1, scale: 1, rotate: -2 } : {}}
          transition={{ duration: 0.5, type: 'spring', stiffness: 260 }}
          className="sticker sticker-angled inline-block mb-5"
        >
          Custom Order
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
          Build a gift <em className="italic" style={{ color: 'var(--red)' }}>around their moment</em>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="font-sans font-normal max-w-xs mx-auto leading-relaxed"
          style={{ fontSize: '0.9rem', color: 'var(--text-soft)' }}
        >
          Fill in your details and we’ll get your order started on WhatsApp
        </motion.p>
      </div>

      {/* Form card — order ticket style */}
      <motion.form
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.65, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        onSubmit={handleSubmit}
        className="relative max-w-[540px] mx-auto"
        style={{
          background: 'var(--ivory)',
          border: '2.5px solid var(--brutal-shadow)',
          boxShadow: '8px 8px 0 var(--brutal-shadow)',
          borderRadius: '20px',
          padding: '32px 28px 28px',
          overflow: 'hidden',
        }}
        noValidate
      >
        {/* Champagne accent top stripe */}
        <div
          className="absolute top-0 left-0 right-0 h-1.5"
          style={{ background: 'linear-gradient(90deg, var(--champ-muted), var(--champ), var(--champ-muted))' }}
        />

        {/* Order ticket top: sticker heading */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="font-sans text-[0.62rem] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
            style={{
              background: 'var(--choco)',
              color: 'var(--champ-light)',
              border: '1.5px solid var(--brutal-shadow)',
              boxShadow: '2px 2px 0 var(--brutal-shadow)',
              transform: 'rotate(-2deg)',
              letterSpacing: '1.5px',
            }}
          >
            Order Form
          </div>
          <div
            className="font-sans text-[0.58rem] font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            #CS{Math.floor(Math.random() * 900 + 100)}
          </div>
        </div>

        {/* Dashed divider like a receipt */}
        <div
          className="mb-5"
          style={{ borderTop: '2px dashed rgba(58,26,10,0.15)' }}
        />

        <div className="grid grid-cols-2 gap-3.5 mb-4">
          <Field label="Occasion" required>
            <Select id="occasion" value={form.occasion} onChange={set('occasion')} options={occasions} placeholder="Select…" />
          </Field>
          <Field label="Gift Type" required>
            <Select id="giftType" value={form.giftType} onChange={set('giftType')} options={giftTypes} placeholder="Select…" />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3.5 mb-4">
          <Field label="Budget">
            <Select id="budget" value={form.budget} onChange={set('budget')} options={budgets} placeholder="Select…" />
          </Field>
          <Field label="Delivery Date" required>
            <Input id="deliveryDate" type="date" value={form.deliveryDate} onChange={set('deliveryDate')} min={today} />
          </Field>
        </div>

        <div className="mb-4">
          <Field label="Name / Message to Include">
            <Input id="nameMsg" value={form.nameMsg} onChange={set('nameMsg')} placeholder="e.g. Happy Anniversary Nadia!" />
          </Field>
        </div>

        <div className="mb-4">
          <Field label="Delivery Place" required>
            <Input id="deliveryPlace" value={form.deliveryPlace} onChange={set('deliveryPlace')} placeholder="e.g. Kozhikode, Perinthalmanna…" />
          </Field>
        </div>

        <div className="mb-6">
          <Field label="Extra Notes">
            <Textarea
              id="notes"
              value={form.notes}
              onChange={set('notes')}
              placeholder="Special requests, colour preferences, photo details, allergies…"
            />
          </Field>
        </div>

        {/* Dashed divider */}
        <div
          className="mb-5"
          style={{ borderTop: '2px dashed rgba(58,26,10,0.15)' }}
        />

        {/* Submit */}
        <motion.button
          type="submit"
          whileHover={{ y: -3, x: -1 }}
          whileTap={{ scale: 0.96, y: 2, x: 2 }}
          className="w-full flex items-center justify-center gap-2.5 py-4 rounded-full font-sans font-bold text-sm text-white"
          style={{
            background: 'linear-gradient(135deg, #25D366, #1DB954)',
            border: '2px solid var(--brutal-shadow)',
            boxShadow: '4px 4px 0 var(--brutal-shadow)',
            letterSpacing: '0.04em',
            transition: 'box-shadow 0.12s ease',
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = '2px 2px 0 var(--brutal-shadow)')}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = '4px 4px 0 var(--brutal-shadow)')}
        >
          <Send size={16} strokeWidth={2.5} />
          Send Order via WhatsApp
        </motion.button>

        <p
          className="text-center font-sans font-normal mt-4 leading-relaxed"
          style={{ fontSize: '0.72rem', color: 'var(--text-soft)' }}
        >
          We'll confirm your order details on WhatsApp within 2 hours.
        </p>
      </motion.form>
    </section>
  )
}
