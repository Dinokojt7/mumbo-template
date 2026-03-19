"use client"
import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

export default function About({ title, body, image, bullets, variant = 'image-right' }) {
  const isRight = variant === 'image-right'
  if (variant === 'stacked') {
    return (
      <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-bg)' }}>
        <div className="container">
          <div className="mb-12">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-3xl md:text-5xl font-semibold mb-4 max-w-2xl"
              style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</motion.h2>
          </div>
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
            <img src={image} alt={title} className="w-full h-64 md:h-96 object-cover" style={{ borderRadius: 'var(--skin-radius-card)' }} />
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <p className="text-lg leading-relaxed" style={{ color: 'var(--skin-text-muted)' }}>{body}</p>
            <ul className="space-y-3">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--skin-accent)' }} />
                  <span style={{ color: 'var(--skin-text)' }}>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    )
  }
  return (
    <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-surface, var(--skin-bg))' }}>
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: isRight ? -40 : 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            className={isRight ? '' : 'lg:order-last'}>
            <img src={image} alt={title} className="w-full h-[450px] object-cover" style={{ borderRadius: 'var(--skin-radius-card)' }} />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: isRight ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
            <h2 className="text-3xl md:text-4xl font-semibold mb-6" style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</h2>
            <p className="text-lg leading-relaxed mb-8" style={{ color: 'var(--skin-text-muted)' }}>{body}</p>
            <ul className="space-y-3">
              {bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0" style={{ color: 'var(--skin-accent)' }} />
                  <span style={{ color: 'var(--skin-text)' }}>{b}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
