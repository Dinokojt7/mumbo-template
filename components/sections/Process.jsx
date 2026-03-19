"use client"
import { motion } from "framer-motion"

export default function Process({ steps, title = "How It Works" }) {
  return (
    <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-bg)' }}>
      <div className="container">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-center mb-16"
          style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="absolute top-8 left-[16.67%] right-[16.67%] hidden md:block h-px" style={{ background: 'var(--skin-border)' }} />
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }} className="relative text-center">
              <div className="w-16 h-16 flex items-center justify-center text-2xl font-semibold mx-auto mb-6 relative z-10"
                style={{ background: 'var(--skin-accent)', color: '#FFFFFF', borderRadius: 'var(--skin-radius-card)', fontFamily: 'var(--skin-font-heading)' }}>
                {String(step.step).padStart(2, '0')}
              </div>
              <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{step.title}</h3>
              <p className="leading-relaxed" style={{ color: 'var(--skin-text-muted)' }}>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
