"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTA({ headline, subtext, primaryText, whatsapp, variant = 'dark', image }) {
  const bg = variant === 'accent' ? 'var(--skin-accent)' : 'var(--skin-dark, var(--skin-bg-dark))'
  return (
    <section className="relative py-24 overflow-hidden" style={{ background: variant === 'image' ? undefined : bg }}>
      {variant === 'image' && image && (
        <div className="absolute inset-0">
          <img src={image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)' }} />
        </div>
      )}
      <div className="container relative z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-4xl md:text-5xl font-semibold text-white mb-4"
          style={{ fontFamily: 'var(--skin-font-heading)' }}
        >{headline}</motion.h2>
        <motion.p
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="text-xl text-white/80 mb-10 max-w-2xl mx-auto"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >{subtext}</motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <Button size="lg" className="bg-white hover:bg-white/90" style={{ color: 'var(--skin-dark, #111)', fontFamily: "'Poppins', sans-serif" }}>
            {primaryText} <ArrowRight className="h-4 w-4" />
          </Button>
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 h-14 px-8 text-base font-semibold text-white transition-all hover:bg-white/10"
              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.4)', borderRadius: 'var(--skin-radius-btn)', fontFamily: "'Poppins', sans-serif" }}
            >
              <img src="/icons/whatsapp.svg" width={18} height={18} alt="WhatsApp" style={{ filter: 'brightness(0) invert(1)', flexShrink: 0 }} />
              WhatsApp Us
            </a>
          )}
        </motion.div>
      </div>
    </section>
  )
}
