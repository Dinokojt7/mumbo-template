'use client'
import Link from "next/link"

// ─── Brand wordmark logos (inline SVG) ───────────────────────────────────────
const logos = {
  "Motapane Advisory": ({ color }) => (
    <svg viewBox="0 0 180 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <rect x="0" y="8" width="4" height="20" fill={color} />
      <rect x="8" y="0" width="4" height="36" fill={color} />
      <text x="20" y="25" fontFamily="Georgia, serif" fontSize="15" fontWeight="700" fill={color} letterSpacing="0.5">MOTAPANE</text>
      <text x="20" y="35" fontFamily="Georgia, serif" fontSize="8" fontWeight="400" fill={color} letterSpacing="2" opacity="0.6">ADVISORY</text>
    </svg>
  ),
  "Kora Solutions": ({ color }) => (
    <svg viewBox="0 0 160 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <circle cx="14" cy="18" r="12" stroke={color} strokeWidth="3" fill="none" />
      <circle cx="14" cy="18" r="4" fill={color} />
      <text x="32" y="23" fontFamily="'Inter', Arial, sans-serif" fontSize="15" fontWeight="700" fill={color} letterSpacing="-0.3">Kora</text>
      <text x="68" y="23" fontFamily="'Inter', Arial, sans-serif" fontSize="15" fontWeight="300" fill={color} letterSpacing="-0.3">Solutions</text>
    </svg>
  ),
  "KXXX Studio": ({ color }) => (
    <svg viewBox="0 0 160 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <text x="0" y="28" fontFamily="'Arial Black', Arial, sans-serif" fontSize="22" fontWeight="900" fill={color} letterSpacing="-1">KXXX</text>
      <text x="76" y="28" fontFamily="'Arial', sans-serif" fontSize="10" fontWeight="400" fill={color} letterSpacing="4">STUDIO</text>
    </svg>
  ),
  "Lumé Skin": ({ color }) => (
    <svg viewBox="0 0 140 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <ellipse cx="14" cy="18" rx="10" ry="14" stroke={color} strokeWidth="1.5" fill="none" />
      <text x="30" y="24" fontFamily="'Georgia', serif" fontSize="17" fontWeight="400" fill={color} letterSpacing="1">Lumé</text>
      <text x="30" y="34" fontFamily="'Georgia', serif" fontSize="8" fontWeight="300" fill={color} letterSpacing="4" opacity="0.65">SKIN</text>
    </svg>
  ),
  "Sparkle Pro": ({ color }) => (
    <svg viewBox="0 0 180 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <polygon points="14,2 16,12 26,14 16,16 14,26 12,16 2,14 12,12" fill={color} />
      <text x="34" y="24" fontFamily="'Inter', Arial, sans-serif" fontSize="15" fontWeight="700" fill={color} letterSpacing="0.2">Sparkle</text>
      <text x="34" y="34" fontFamily="'Inter', Arial, sans-serif" fontSize="9" fontWeight="400" fill={color} letterSpacing="3" opacity="0.7">CLEANING CO.</text>
    </svg>
  ),
  "Vantage Talent": ({ color }) => (
    <svg viewBox="0 0 180 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <polygon points="0,28 12,2 24,28" fill="none" stroke={color} strokeWidth="2" />
      <text x="30" y="24" fontFamily="'Georgia', serif" fontSize="15" fontWeight="700" fill={color} letterSpacing="0.5">Vantage</text>
      <text x="30" y="34" fontFamily="'Georgia', serif" fontSize="9" fontWeight="300" fill={color} letterSpacing="3" opacity="0.6">TALENT GROUP</text>
    </svg>
  ),
  "PeakForm Nutrition": ({ color }) => (
    <svg viewBox="0 0 200 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <polyline points="0,28 8,8 16,20 24,4 32,28" fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
      <text x="42" y="24" fontFamily="'Inter', Arial, sans-serif" fontSize="14" fontWeight="700" fill={color} letterSpacing="-0.3">PeakForm</text>
      <text x="42" y="34" fontFamily="'Inter', Arial, sans-serif" fontSize="8" fontWeight="400" fill={color} letterSpacing="2.5" opacity="0.65">NUTRITION</text>
    </svg>
  ),
  "Récolte Estate": ({ color }) => (
    <svg viewBox="0 0 180 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <path d="M8 28 Q14 2 20 28" fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx="14" cy="10" r="5" stroke={color} strokeWidth="1.5" fill="none" />
      <text x="30" y="24" fontFamily="'Georgia', serif" fontSize="16" fontWeight="400" fill={color} letterSpacing="0.5">Récolte</text>
      <text x="30" y="34" fontFamily="'Georgia', serif" fontSize="8" fontWeight="300" fill={color} letterSpacing="3" opacity="0.6">ESTATE</text>
    </svg>
  ),
  "BLOC": ({ color }) => (
    <svg viewBox="0 0 120 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 32, width: "auto" }}>
      <rect x="0" y="0" width="36" height="36" fill={color} />
      <text x="6" y="26" fontFamily="'Arial Black', Arial, sans-serif" fontSize="18" fontWeight="900" fill="#ffffff">BL</text>
      <text x="42" y="28" fontFamily="'Arial Black', Arial, sans-serif" fontSize="22" fontWeight="900" fill={color === "#ffffff" ? "#000000" : color}>OC</text>
    </svg>
  ),
  "Heirloom & Co.": ({ color }) => (
    <svg viewBox="0 0 180 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <rect x="0" y="14" width="18" height="1" fill={color} opacity="0.5" />
      <circle cx="22" cy="14" r="4" stroke={color} strokeWidth="1" fill="none" />
      <rect x="26" y="14" width="18" height="1" fill={color} opacity="0.5" />
      <text x="0" y="34" fontFamily="'Georgia', serif" fontSize="13" fontWeight="400" fill={color} letterSpacing="1">Heirloom &amp; Co.</text>
    </svg>
  ),
  "GreenRoots Agri": ({ color }) => (
    <svg viewBox="0 0 200 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <path d="M8 28 C8 28 8 8 20 8 C20 8 8 8 8 20" fill={color} opacity="0.9" />
      <path d="M8 28 C8 28 2 18 10 12" stroke={color} strokeWidth="1.5" fill="none" />
      <text x="28" y="24" fontFamily="'Georgia', serif" fontSize="15" fontWeight="700" fill={color} letterSpacing="0.3">GreenRoots</text>
      <text x="28" y="34" fontFamily="'Georgia', serif" fontSize="8" fontWeight="300" fill={color} letterSpacing="3" opacity="0.7">AGRICULTURE</text>
    </svg>
  ),
  "CapeFarm Naturals": ({ color }) => (
    <svg viewBox="0 0 200 36" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ height: 28, width: "auto" }}>
      <path d="M0 28 L10 6 L20 18 L30 6 L40 28" fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      <text x="48" y="23" fontFamily="'Inter', Arial, sans-serif" fontSize="14" fontWeight="600" fill={color} letterSpacing="0.3">CapeFarm</text>
      <text x="48" y="34" fontFamily="'Inter', Arial, sans-serif" fontSize="8" fontWeight="300" fill={color} letterSpacing="3" opacity="0.7">NATURALS</text>
    </svg>
  ),
}

const templates = [
  {
    industry: "Corporate",
    label: "Motapane Advisory",
    path: "/corporate/a",
    accent: "#2D6A4F",
    skin: "Editorial",
    tagline: "Agri-finance & rural advisory",
    logoBg: "#F0F7F4",
  },
  {
    industry: "Corporate",
    label: "Kora Solutions",
    path: "/corporate/b",
    accent: "#0066FF",
    skin: "Modern Clean",
    tagline: "B2B strategy & consulting",
    logoBg: "#EFF4FF",
  },
  {
    industry: "Lifestyle",
    label: "KXXX Studio",
    path: "/lifestyle/a",
    accent: "#151515",
    skin: "Bold Fashion",
    tagline: "Streetwear & creative studio",
    logoBg: "#F0F0F0",
  },
  {
    industry: "Lifestyle",
    label: "Lumé Skin",
    path: "/lifestyle/b",
    accent: "#0EB1BB",
    skin: "Minimal Beauty",
    tagline: "Clean beauty & skincare",
    logoBg: "#EEF9FA",
  },
  {
    industry: "Services",
    label: "Sparkle Pro",
    path: "/services/a",
    accent: "#0066FF",
    skin: "Modern Clean",
    tagline: "Residential & commercial cleaning",
    logoBg: "#EFF4FF",
  },
  {
    industry: "Services",
    label: "Vantage Talent",
    path: "/services/b",
    accent: "#C9A96E",
    skin: "Serif Elegant",
    tagline: "Executive talent & recruitment",
    logoBg: "#FBF7F0",
  },
  {
    industry: "Consumer Goods",
    label: "PeakForm Nutrition",
    path: "/consumer-goods/a",
    accent: "#0EB1BB",
    skin: "Minimal Beauty",
    tagline: "Performance supplements",
    logoBg: "#EEF9FA",
  },
  {
    industry: "Consumer Goods",
    label: "Récolte Estate",
    path: "/consumer-goods/b",
    accent: "#2D6A4F",
    skin: "Editorial",
    tagline: "Artisan wine & estate produce",
    logoBg: "#F0F7F4",
  },
  {
    industry: "Retail",
    label: "BLOC",
    path: "/retail/a",
    accent: "#151515",
    skin: "Bold Fashion",
    tagline: "Urban streetwear retail",
    logoBg: "#F0F0F0",
  },
  {
    industry: "Retail",
    label: "Heirloom & Co.",
    path: "/retail/b",
    accent: "#C9A96E",
    skin: "Serif Elegant",
    tagline: "Antique & curated home goods",
    logoBg: "#FBF7F0",
  },
  {
    industry: "Agriculture",
    label: "GreenRoots Agri",
    path: "/agriculture/a",
    accent: "#2D6A4F",
    skin: "Editorial",
    tagline: "Sustainable farming & agri-export",
    logoBg: "#F0F7F4",
  },
  {
    industry: "Agriculture",
    label: "CapeFarm Naturals",
    path: "/agriculture/b",
    accent: "#0066FF",
    skin: "Modern Clean",
    tagline: "Organic produce & farm-to-table",
    logoBg: "#EFF4FF",
  },
]

const skinDot = {
  "Editorial":       "#2D6A4F",
  "Modern Clean":    "#0066FF",
  "Bold Fashion":    "#151515",
  "Minimal Beauty":  "#0EB1BB",
  "Serif Elegant":   "#C9A96E",
}

const industries = ["All", "Corporate", "Lifestyle", "Services", "Consumer Goods", "Retail", "Agriculture"]

export default function HomePage() {
  return (
    <div style={{ minHeight: "100vh", background: "#F7F8FA", fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* Top nav bar */}
      <header style={{ background: "#ffffff", borderBottom: "1px solid #E5E7EB", padding: "0 1.25rem", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg viewBox="0 0 28 28" style={{ width: 28, height: 28, flexShrink: 0 }}>
            <rect width="28" height="28" rx="6" fill="#4CAF50" />
            <rect x="7" y="18" width="4" height="4" rx="2" fill="white" />
            <rect x="17" y="18" width="4" height="4" rx="2" fill="white" />
            <rect x="10" y="7" width="8" height="8" rx="2" fill="white" opacity="0.9" />
            <rect x="6" y="12" width="16" height="7" rx="3" fill="none" stroke="white" strokeWidth="1.5" />
          </svg>
          <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "#0F172A", letterSpacing: "-0.01em" }}>mumbo <span style={{ fontWeight: 400, color: "#4CAF50" }}>LEADS</span></span>
          <span style={{ color: "#CBD5E1", margin: "0 4px", display: "none" }}>·</span>
        </div>
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          <span style={{ fontSize: "0.72rem", color: "#94A3B8", letterSpacing: "0.05em", textTransform: "uppercase", display: "none" }} className="sm:block">12 templates</span>
          <span style={{ fontSize: "0.72rem", color: "#94A3B8", letterSpacing: "0.05em", textTransform: "uppercase", display: "none" }} className="sm:block">5 skins</span>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4CAF50", boxShadow: "0 0 6px #4CAF5088" }} title="Live" />
          <span style={{ fontSize: "0.72rem", color: "#4CAF50", fontWeight: 600 }}>LIVE</span>
        </div>
      </header>

      <main style={{ maxWidth: 1320, margin: "0 auto", padding: "2.5rem 1.25rem 5rem" }}>

        {/* Hero block */}
        <div style={{ marginBottom: "3.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.25rem" }}>
            <span style={{ display: "inline-block", height: 2, width: 32, background: "#4CAF50" }} />
            <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "#4CAF50" }}>Internal Preview</span>
          </div>
          <h1 style={{ fontSize: "clamp(1.8rem,5vw,3.2rem)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.03em", color: "#0F172A", marginBottom: "1.25rem" }}>
            12 Templates.<br />
            <span style={{ color: "#94A3B8", fontWeight: 400 }}>6 Industries. 5 Skins.</span>
          </h1>
          <p style={{ fontSize: "0.95rem", color: "#64748B", maxWidth: 480, lineHeight: 1.7 }}>
            Personalised demos built from real brand colors. Skin-aware, composable, ready to deploy for any client in under an hour.
          </p>
        </div>

        {/* Stats row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: "1px", background: "#E5E7EB", borderRadius: 12, overflow: "hidden", marginBottom: "2.5rem", maxWidth: 600 }}>
          {[["12", "Templates"], ["6", "Industries"], ["5", "Skin Systems"], ["13", "Sections"]].map(([val, label]) => (
            <div key={label} style={{ background: "#ffffff", padding: "1.25rem 1.5rem", textAlign: "center" }}>
              <div style={{ fontSize: "1.75rem", fontWeight: 800, color: "#0F172A", lineHeight: 1 }}>{val}</div>
              <div style={{ fontSize: "0.7rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase", color: "#94A3B8", marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>

        {/* Skin legend */}
        <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", marginBottom: "2.75rem", alignItems: "center" }}>
          <span style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#94A3B8" }}>Skins:</span>
          {Object.entries(skinDot).map(([skin, col]) => (
            <div key={skin} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: col, border: col === "#151515" ? "1.5px solid #CBD5E1" : "none" }} />
              <span style={{ fontSize: "0.78rem", color: "#475569", fontWeight: 500 }}>{skin}</span>
            </div>
          ))}
        </div>

        {/* Template grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))", gap: "1.25rem" }}>
          {templates.map((t, i) => {
            const Logo = logos[t.label]
            const logoColor = t.accent === "#151515" ? "#0F172A" : t.accent
            return (
              <Link key={i} href={t.path} style={{ textDecoration: "none", display: "block" }}>
                <div
                  style={{ background: "#ffffff", borderRadius: 12, border: "1px solid #E5E7EB", overflow: "hidden", cursor: "pointer", transition: "box-shadow 0.18s, transform 0.18s", display: "flex", flexDirection: "column" }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = "0 8px 32px rgba(0,0,0,0.10)"; e.currentTarget.style.transform = "translateY(-2px)" }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)" }}
                >
                  {/* Accent top bar */}
                  <div style={{ height: 3, background: t.accent === "#151515" ? "#0F172A" : t.accent }} />

                  {/* Logo area */}
                  <div style={{ background: t.logoBg, padding: "1.75rem 1.5rem 1.5rem", minHeight: 80, display: "flex", alignItems: "center" }}>
                    {Logo ? <Logo color={logoColor} /> : (
                      <span style={{ fontSize: "1.1rem", fontWeight: 700, color: logoColor }}>{t.label}</span>
                    )}
                  </div>

                  {/* Card body */}
                  <div style={{ padding: "1.25rem 1.5rem 1.5rem", flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                      <span style={{ fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "#94A3B8" }}>{t.industry}</span>
                      <span style={{
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: t.accent === "#151515" ? "#475569" : t.accent,
                        background: t.accent === "#151515" ? "#F1F5F9" : `${t.accent}18`,
                        padding: "0.2rem 0.55rem",
                        borderRadius: 4,
                      }}>{t.skin}</span>
                    </div>

                    <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "#0F172A", marginBottom: "0.35rem" }}>{t.label}</div>
                    <div style={{ fontSize: "0.82rem", color: "#64748B", lineHeight: 1.5, marginBottom: "1.25rem" }}>{t.tagline}</div>

                    {/* Footer row */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "1rem", borderTop: "1px solid #F1F5F9" }}>
                      <span style={{ fontSize: "0.72rem", color: "#CBD5E1", fontFamily: "monospace" }}>{t.path}</span>
                      <span style={{ fontSize: "0.72rem", fontWeight: 600, color: t.accent === "#151515" ? "#475569" : t.accent, letterSpacing: "0.05em" }}>Preview →</span>
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>

        {/* Footer note */}
        <div style={{ marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid #E5E7EB", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ fontSize: "0.78rem", color: "#94A3B8" }}>
            Internal use only · Mumbo Leads template system
          </p>
          <p style={{ fontSize: "0.78rem", color: "#CBD5E1", fontFamily: "monospace" }}>
            npm run dev · localhost:3000
          </p>
        </div>
      </main>
    </div>
  )
}
