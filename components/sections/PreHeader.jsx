"use client"
import { motion } from "framer-motion"
import { Phone, Clock } from "lucide-react"

export default function PreHeader({ phone, hours, announcement, variant = 'dark' }) {
  const bg = variant === 'accent' ? 'var(--skin-accent)' : 'var(--skin-dark, var(--skin-bg-dark))'
  return (
    <motion.div
      initial={{ y: -40 }} animate={{ y: 0 }} transition={{ duration: 0.4 }}
      className="w-full flex items-center justify-between text-xs text-white gap-4 flex-wrap px-4"
      style={{
        background: bg,
        fontFamily: "'Poppins', sans-serif",
        position: 'sticky',
        top: 0,
        zIndex: 60,
        height: 36,
        minHeight: 36,
      }}
    >
      <span className="flex-1 text-center opacity-90 truncate">{announcement || 'Welcome — quality you can trust'}</span>
      <div className="flex items-center gap-4 shrink-0">
        {phone && (
          <a href={`tel:${phone}`} className="flex items-center gap-1 opacity-80 hover:opacity-100 transition-opacity">
            <Phone className="h-3 w-3" />{phone}
          </a>
        )}
        {hours && (
          <span className="items-center gap-1 opacity-80 hidden sm:flex"><Clock className="h-3 w-3" />{hours}</span>
        )}
      </div>
    </motion.div>
  )
}
