"use client"
import { motion } from "framer-motion"
import { ArrowRight, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero({ headline, subheadline, ctaText, ctaSecondaryText, image, variant = 'fullbleed', hasPreHeader = false }) {
  // Navbar h-16 (64px) on mobile, h-20 (80px) on desktop
  // PreHeader is 36px sticky, Navbar fixed below it
  // Total offset: with preheader → 36+64=100px mobile, 36+80=116px desktop
  //               without        → 64px mobile, 80px desktop
  const topPad = hasPreHeader ? 'pt-28 lg:pt-36' : 'pt-20 lg:pt-28'

  if (variant === 'split') {
    return (
      <section className={`w-full min-h-screen flex items-center ${topPad} pb-16`} style={{ background: 'var(--skin-bg)' }}>
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <h1
              className="text-4xl sm:text-5xl xl:text-6xl font-semibold leading-[1.1] mb-6"
              style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}
            >{headline}</h1>
            <p className="text-lg mb-8 max-w-lg" style={{ color: 'var(--skin-text-muted)', fontFamily: "'Poppins', sans-serif" }}>{subheadline}</p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg">{ctaText} <ArrowRight className="h-4 w-4" /></Button>
              {ctaSecondaryText && <Button variant="outline" size="lg">{ctaSecondaryText}</Button>}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <img
              src={image} alt={headline}
              className="w-full h-[400px] md:h-[500px] object-cover"
              style={{ borderRadius: 'var(--skin-radius-card)' }}
            />
          </motion.div>
        </div>
      </section>
    )
  }

  if (variant === 'centered') {
    return (
      <section className={`relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden ${topPad} pb-16`}>
        <div className="absolute inset-0">
          <img src={image} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.7) 100%)' }} />
        </div>
        <div className="container relative z-10 px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-4xl sm:text-6xl xl:text-8xl font-semibold text-white leading-[1.05] mb-6"
            style={{ fontFamily: 'var(--skin-font-heading)' }}
          >{headline}</motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >{subheadline}</motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button size="lg" className="bg-white text-black hover:bg-white/90">{ctaText} <ArrowRight className="h-4 w-4" /></Button>
            {ctaSecondaryText && <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">{ctaSecondaryText}</Button>}
          </motion.div>
        </div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <ChevronDown className="h-6 w-6 text-white animate-bounce" />
        </motion.div>
      </section>
    )
  }

  if (variant === 'minimal') {
    return (
      <section className={`w-full ${topPad} pb-20`} style={{ background: 'var(--skin-surface, var(--skin-bg))' }}>
        <div className="container">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
              className="text-sm font-semibold uppercase tracking-widest mb-4"
              style={{ color: 'var(--skin-accent)', letterSpacing: '0.15em' }}
            >Est. 2020</motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
              className="text-4xl sm:text-5xl xl:text-7xl leading-[1.05] mb-6"
              style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)', fontWeight: 600 }}
            >{headline}</motion.h1>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg mb-8"
              style={{ color: 'var(--skin-text-muted)', fontFamily: "'Poppins', sans-serif" }}
            >{subheadline}</motion.p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg">{ctaText}</Button>
              {ctaSecondaryText && <Button variant="outline" size="lg">{ctaSecondaryText}</Button>}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-12">
            <img
              src={image} alt={headline}
              className="w-full h-64 md:h-96 object-cover"
              style={{ borderRadius: 'var(--skin-radius-card)' }}
            />
          </motion.div>
        </div>
      </section>
    )
  }

  // fullbleed (default)
  return (
    <section className="relative w-full min-h-screen flex items-end overflow-hidden">
      <div className="absolute inset-0">
        <img src={image} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.15) 100%)' }} />
      </div>
      <div className={`container relative z-10 pb-20 ${topPad}`}>
        <motion.h1
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
          className="text-4xl sm:text-5xl xl:text-7xl font-semibold text-white leading-[1.05] mb-6 max-w-3xl"
          style={{ fontFamily: 'var(--skin-font-heading)' }}
        >{headline}</motion.h1>
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
          className="text-lg sm:text-xl text-white/80 mb-10 max-w-xl"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >{subheadline}</motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <Button size="lg" className="bg-white hover:bg-white/90" style={{ color: 'var(--skin-dark, #111)' }}>
            {ctaText} <ArrowRight className="h-4 w-4" />
          </Button>
          {ctaSecondaryText && (
            <button
              className="h-14 px-8 text-base font-semibold text-white transition-all hover:bg-white/10"
              style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.5)', borderRadius: 'var(--skin-radius-btn)', fontFamily: "'Poppins', sans-serif" }}
            >
              {ctaSecondaryText}
            </button>
          )}
        </motion.div>
      </div>
    </section>
  )
}
