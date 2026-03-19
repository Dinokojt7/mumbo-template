"use client"
import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export default function Footer({ businessName, logoEl, tagline, phone, email, address, whatsapp, nav, variant = 'dark' }) {
  const bg = variant === 'light' ? 'var(--skin-surface, #f5f5f5)' : 'var(--skin-dark, var(--skin-bg-dark))'
  const textColor = variant === 'light' ? 'var(--skin-text)' : '#ffffff'
  const mutedColor = variant === 'light' ? 'var(--skin-text-muted)' : 'rgba(255,255,255,0.6)'
  const borderColor = variant === 'light' ? 'var(--skin-border)' : 'rgba(255,255,255,0.1)'
  const iconFilter = variant === 'light' ? 'brightness(0)' : 'brightness(0) invert(1)'
  const year = new Date().getFullYear()

  return (
    <footer style={{ background: bg, color: textColor, fontFamily: "'Poppins', sans-serif" }}>
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            {logoEl
              ? <div className="mb-3" style={{ color: textColor }}>{logoEl}</div>
              : <h3 className="text-xl font-semibold mb-3" style={{ fontFamily: 'var(--skin-font-heading)', color: textColor }}>{businessName}</h3>
            }
            <p className="text-sm leading-relaxed mb-6 max-w-xs" style={{ color: mutedColor }}>
              {tagline || 'Quality products and services you can trust. Reach out to us today.'}
            </p>
            <div className="space-y-2">
              {phone && (
                <a href={`tel:${phone}`} className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity" style={{ color: mutedColor }}>
                  <Phone className="h-4 w-4 shrink-0" /> {phone}
                </a>
              )}
              {email && (
                <a href={`mailto:${email}`} className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity" style={{ color: mutedColor }}>
                  <Mail className="h-4 w-4 shrink-0" /> {email}
                </a>
              )}
              {address && (
                <p className="flex items-center gap-2 text-sm" style={{ color: mutedColor }}>
                  <MapPin className="h-4 w-4 shrink-0" /> {address}
                </p>
              )}
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm hover:opacity-80 transition-opacity"
                  style={{ color: 'var(--skin-accent)' }}
                >
                  <img src="/icons/whatsapp.svg" width={16} height={16} alt="WhatsApp" style={{ filter: 'invert(31%) sepia(98%) saturate(476%) hue-rotate(100deg) brightness(97%) contrast(95%)', flexShrink: 0 }} />
                  WhatsApp Us
                </a>
              )}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: textColor, letterSpacing: '0.1em' }}>Navigation</h4>
            <ul className="space-y-2">
              {(nav || []).map((item, i) => (
                <li key={i}>
                  <Link href={item.href} className="text-sm hover:opacity-80 transition-opacity" style={{ color: mutedColor }}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: textColor, letterSpacing: '0.1em' }}>Get In Touch</h4>
            <p className="text-sm mb-4" style={{ color: mutedColor }}>Ready to work with us? We&apos;d love to hear from you.</p>
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                style={{ background: 'var(--skin-accent)', borderRadius: 'var(--skin-radius-btn)' }}
              >
                <img src="/icons/whatsapp.svg" width={16} height={16} alt="WhatsApp" style={{ filter: iconFilter, flexShrink: 0 }} />
                Chat on WhatsApp
              </a>
            )}
          </div>
        </div>
        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: `1px solid ${borderColor}` }}>
          <p className="text-xs" style={{ color: mutedColor }}>&copy; {year} {businessName}. All rights reserved.</p>
          <p className="text-xs" style={{ color: mutedColor }}>
            Powered by{' '}
            <a href="https://mumboleads.com" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--skin-accent)' }}>
              Mumbo Leads
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
