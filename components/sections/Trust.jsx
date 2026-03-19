"use client"
import { motion } from "framer-motion"
import { Shield, Clock, Star, Award, Users, Zap } from "lucide-react"

const icons = { shield: Shield, clock: Clock, star: Star, award: Award, users: Users, zap: Zap }

export default function Trust({ items, title }) {
  return (
    <section className="py-16" style={{ background: 'var(--skin-dark, var(--skin-bg-dark))', color: '#fff' }}>
      <div className="container">
        {title && <h2 className="text-2xl font-semibold text-center text-white mb-10" style={{ fontFamily: 'var(--skin-font-heading)' }}>{title}</h2>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => {
            const Icon = icons[item.icon] || Shield
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start">
                <div className="h-12 w-12 flex items-center justify-center shrink-0" style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--skin-radius-card)' }}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1" style={{ fontFamily: 'var(--skin-font-heading)' }}>{item.title}</h3>
                  <p className="text-sm text-white/70">{item.body}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
