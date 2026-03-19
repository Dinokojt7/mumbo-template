"use client"
import { motion } from "framer-motion"
import { Phone, Clock } from "lucide-react"

export default function PreHeader({ phone, hours, announcement, variant = 'dark' }) {
  const bg = variant === 'accent' ? 'var(--skin-accent)' : 'var(--skin-dark, var(--skin-bg-dark))'
  return (
    <motion.div initial={{ y: -40 }} animate={{ y: 0 }} transition={{ duration: 0.4 }}
      className="w-full py-2 px-4 flex items-center justify-between text-xs text-white gap-4 flex-wrap"
      style={{ background: bg, fontFamily: 'var(--skin-font-body)' }}>
      <span className="flex-1 text-center opacity-90">{announcement || 'Welcome — quality you can trust'}</span>
      <div className="flex items-center gap-4 shrink-0">
        <span className="flex items-center gap-1 opacity-80"><Phone className="h-3 w-3" />{phone}</span>
        <span className="items-center gap-1 opacity-80 hidden sm:flex"><Clock className="h-3 w-3" />{hours}</span>
      </div>
    </motion.div>
  )
}
