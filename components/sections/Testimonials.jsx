"use client"
import { motion } from "framer-motion"

export default function Testimonials({ testimonials, title = "What Our Clients Say" }) {
  return (
    <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-surface, var(--skin-bg))' }}>
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-center mb-12"
          style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}
        >{title}</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col p-8 gap-5"
              style={{
                background: 'var(--skin-bg)',
                border: '1px solid var(--skin-border)',
                borderRadius: 'var(--skin-radius-card)',
              }}
            >
              <span
                className="text-5xl leading-none select-none"
                style={{ color: 'var(--skin-accent)', fontFamily: 'Georgia, serif', lineHeight: 1 }}
              >&ldquo;</span>
              <p className="text-base leading-relaxed flex-1" style={{ color: 'var(--skin-text-muted)', fontFamily: 'var(--skin-font-body)' }}>
                {t.quote}
              </p>
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid var(--skin-border)' }}>
                <img
                  src={t.src} alt={t.name}
                  className="w-10 h-10 object-cover shrink-0"
                  style={{ borderRadius: '50%' }}
                />
                <div>
                  <p className="font-semibold text-sm" style={{ color: 'var(--skin-text)', fontFamily: 'var(--skin-font-heading)' }}>{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--skin-text-muted)' }}>{t.designation}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
