"use client"
import { motion } from "framer-motion"

export default function StatsStrip({ stats, variant = 'dark' }) {
  const bg = variant === 'dark' ? 'var(--skin-dark, var(--skin-bg-dark))' : variant === 'accent' ? 'var(--skin-accent)' : 'var(--skin-surface, var(--skin-bg))'
  const textColor = variant === 'light' ? 'var(--skin-text)' : '#FFFFFF'
  const mutedColor = variant === 'light' ? 'var(--skin-text-muted)' : 'rgba(255,255,255,0.7)'

  return (
    <section style={{ background: bg }}>
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center px-4">
              <div className="text-4xl font-semibold mb-1" style={{ color: textColor, fontFamily: 'var(--skin-font-heading)' }}>{stat.value}</div>
              <div className="text-sm uppercase tracking-wider" style={{ color: mutedColor, letterSpacing: '0.08em' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
