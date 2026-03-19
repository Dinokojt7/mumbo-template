"use client"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState, useCallback } from "react"
import { cn } from "@/lib/utils"

type Testimonial = { quote: string; name: string; designation: string; src: string }

export const AnimatedTestimonials = ({ testimonials, autoplay = true, className }: { testimonials: Testimonial[]; autoplay?: boolean; className?: string }) => {
  const [active, setActive] = useState(0)
  const [rotations] = useState(() => testimonials.map(() => Math.floor(Math.random() * 21) - 10))

  const handleNext = useCallback(() => setActive(prev => (prev + 1) % testimonials.length), [testimonials.length])
  const handlePrev = useCallback(() => setActive(prev => (prev - 1 + testimonials.length) % testimonials.length), [testimonials.length])

  useEffect(() => {
    if (!autoplay) return
    const interval = setInterval(handleNext, 5000)
    return () => clearInterval(interval)
  }, [autoplay, handleNext])

  return (
    <div className={cn("max-w-4xl mx-auto px-4 md:px-8 py-16", className)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="relative h-80 w-full">
          <AnimatePresence>
            {testimonials.map((t, index) => (
              <motion.div key={t.src} initial={{ opacity: 0, scale: 0.9, rotate: rotations[index] }}
                animate={{ opacity: index === active ? 1 : 0.7, scale: index === active ? 1 : 0.95, rotate: index === active ? 0 : rotations[index], zIndex: index === active ? 10 : testimonials.length - index, y: index === active ? [0, -40, 0] : 0 }}
                exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, ease: "easeInOut" }}
                className="absolute inset-0 origin-bottom">
                <img src={t.src} alt={t.name} className="h-full w-full object-cover object-center" style={{ borderRadius: 'var(--skin-radius-card)' }} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="flex flex-col justify-between py-4 min-h-[20rem]">
          <motion.div key={active} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} transition={{ duration: 0.2 }}>
            <h3 className="text-2xl font-semibold" style={{ fontFamily: 'var(--skin-font-heading)', color: 'var(--skin-text)' }}>{testimonials[active].name}</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--skin-text-muted)' }}>{testimonials[active].designation}</p>
            <motion.p className="mt-6 text-lg leading-relaxed" style={{ color: 'var(--skin-text-muted)' }}>
              &ldquo;{testimonials[active].quote.split(" ").map((word, i) => (
                <motion.span key={i} initial={{ filter: "blur(6px)", opacity: 0 }} animate={{ filter: "blur(0px)", opacity: 1 }} transition={{ duration: 0.15, delay: 0.015 * i }} className="inline-block">{word}&nbsp;</motion.span>
              ))}&rdquo;
            </motion.p>
          </motion.div>
          <div className="flex gap-3 mt-8">
            <button onClick={handlePrev} className="h-9 w-9 flex items-center justify-center transition-opacity hover:opacity-70" style={{ border: '1px solid var(--skin-border)', borderRadius: 'var(--skin-radius-btn)', background: 'var(--skin-bg-alt)' }}>
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={handleNext} className="h-9 w-9 flex items-center justify-center transition-opacity hover:opacity-70" style={{ border: '1px solid var(--skin-border)', borderRadius: 'var(--skin-radius-btn)', background: 'var(--skin-bg-alt)' }}>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
