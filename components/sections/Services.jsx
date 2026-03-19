"use client"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Services({ services, title = "What We Do", subtitle, variant = 'cards' }) {
  if (variant === 'featured') {
    return (
      <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-bg)' }}>
        <div className="container">
          <div className="mb-12">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4"
              style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</motion.h2>
            {subtitle && <p className="text-lg max-w-2xl" style={{ color: 'var(--skin-text-muted)' }}>{subtitle}</p>}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group cursor-pointer" style={{ border: '1px solid var(--skin-border)', borderRadius: 'var(--skin-radius-card)', overflow: 'hidden', background: 'var(--skin-bg)' }}>
                {s.image && <div className="h-48 overflow-hidden"><img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>}
                <div className="p-6">
                  <div className="text-2xl mb-3">{s.icon}</div>
                  <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--skin-text-muted)' }}>{s.description}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--skin-accent)' }}>Learn more <ArrowRight className="h-3 w-3" /></span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (variant === 'list') {
    return (
      <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-surface, var(--skin-bg))' }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="text-3xl md:text-4xl font-semibold mb-4 lg:sticky lg:top-28"
                style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</motion.h2>
            </div>
            <div className="lg:col-span-8">
              {services.map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="py-8 flex gap-6 items-start group cursor-pointer" style={{ borderBottom: '1px solid var(--skin-border)' }}>
                  <div className="text-3xl mt-1">{s.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{s.title}</h3>
                    <p className="leading-relaxed" style={{ color: 'var(--skin-text-muted)' }}>{s.description}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 mt-1 shrink-0 transition-transform group-hover:translate-x-1" style={{ color: 'var(--skin-accent)' }} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-bg)' }}>
      <div className="container">
        <div className="text-center mb-14">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-semibold mb-4"
            style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</motion.h2>
          {subtitle && <p className="text-lg max-w-2xl mx-auto" style={{ color: 'var(--skin-text-muted)' }}>{subtitle}</p>}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-8" style={{ background: 'var(--skin-surface, var(--skin-bg))', border: '1px solid var(--skin-border)', borderRadius: 'var(--skin-radius-card)' }}>
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{s.title}</h3>
              <p className="leading-relaxed" style={{ color: 'var(--skin-text-muted)' }}>{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
