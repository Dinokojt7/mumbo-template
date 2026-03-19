"use client"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

export default function FAQ({ faq, title = "Frequently Asked Questions" }) {
  const [open, setOpen] = useState(null)
  return (
    <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-bg)' }}>
      <div className="container max-w-3xl">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-center mb-12"
          style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</motion.h2>
        <div className="space-y-0">
          {faq.map((item, i) => (
            <div key={i} style={{ borderBottom: '1px solid var(--skin-border)' }}>
              <button className="w-full flex items-center justify-between py-5 text-left gap-4 font-semibold" onClick={() => setOpen(open === i ? null : i)}
                style={{ color: 'var(--skin-text)', fontFamily: 'var(--skin-font-body)' }}>
                {item.question}
                {open === i ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pb-5 leading-relaxed" style={{ color: 'var(--skin-text-muted)' }}>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
