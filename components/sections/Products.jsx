"use client"
import { motion } from "framer-motion"
import { ShoppingCart, Eye } from "lucide-react"

export default function Products({ products, title = "Our Products" }) {
  return (
    <section className="py-[var(--skin-section-py,5rem)]" style={{ background: 'var(--skin-bg)' }}>
      <div className="container">
        <div className="flex items-end justify-between mb-12">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-3xl md:text-4xl font-semibold"
            style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{title}</motion.h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group cursor-pointer" style={{ overflow: 'hidden', borderRadius: 'var(--skin-radius-card)' }}>
              <div className="relative aspect-square overflow-hidden" style={{ background: 'var(--skin-surface, #f5f5f5)' }}>
                <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'rgba(0,0,0,0.3)' }}>
                  <button className="h-10 w-10 flex items-center justify-center bg-white" style={{ borderRadius: 'var(--skin-radius-btn)' }}><Eye className="h-4 w-4" /></button>
                  <button className="h-10 w-10 flex items-center justify-center bg-white" style={{ borderRadius: 'var(--skin-radius-btn)' }}><ShoppingCart className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="py-3">
                <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--skin-text-muted)', letterSpacing: '0.08em' }}>{p.category}</p>
                <h4 className="font-semibold text-sm mb-1" style={{ color: 'var(--skin-text)', fontFamily: 'var(--skin-font-heading)' }}>{p.name}</h4>
                <p className="font-semibold" style={{ color: 'var(--skin-accent)' }}>{p.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
