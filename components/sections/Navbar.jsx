"use client"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Navbar({ logo, logoEl, businessName, nav, ctaText = 'Contact Us', ctaHref = '#contact', transparent = false, hasPreHeader = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navBg = transparent && !scrolled ? 'transparent' : 'var(--skin-bg)'
  const textColor = transparent && !scrolled ? '#FFFFFF' : 'var(--skin-text)'
  const topOffset = hasPreHeader ? 36 : 0

  return (
    <motion.header
      className={cn("fixed left-0 right-0 z-50 transition-all duration-300", scrolled && "shadow-sm")}
      style={{
        top: topOffset,
        background: navBg,
        borderBottom: !transparent || scrolled ? '1px solid var(--skin-border)' : 'none',
      }}
    >
      <div className="container flex items-center justify-between h-16 lg:h-20">
        <Link href="/" className="flex items-center gap-3 shrink-0" style={{ color: textColor }}>
          {logoEl
            ? (
              <span style={{ color: textColor, display: 'flex', alignItems: 'center', height: 44 }}>
                {logoEl}
              </span>
            )
            : (
              <span className="font-semibold text-xl" style={{ color: textColor, fontFamily: 'var(--skin-font-heading)' }}>
                {businessName}
              </span>
            )
          }
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map(item => (
            <Link
              key={item.href} href={item.href}
              className="text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: textColor, fontFamily: "'Poppins', sans-serif", letterSpacing: '0.02em' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <Button size="sm" asChild>
            <Link href={ctaHref}>{ctaText}</Link>
          </Button>
        </div>
        <button className="lg:hidden p-2" style={{ color: textColor }} onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'var(--skin-bg)' }}
          >
            <nav className="container pb-6 flex flex-col gap-4">
              {nav.map(item => (
                <Link
                  key={item.href} href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium py-2"
                  style={{ color: 'var(--skin-text)', borderBottom: '1px solid var(--skin-border)', fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-2 w-full">
                <Link href={ctaHref}>{ctaText}</Link>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
