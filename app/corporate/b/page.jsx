import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import StatsStrip from "@/components/sections/StatsStrip"
import Services from "@/components/sections/Services"
import About from "@/components/sections/About"
import Process from "@/components/sections/Process"
import Testimonials from "@/components/sections/Testimonials"
import FAQ from "@/components/sections/FAQ"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { KoraLogo } from "@/components/ui/BrandLogos"
import { TrendingUp, RefreshCcw, Settings2, BarChart2 } from "lucide-react"

const nav = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const services = [
  { icon: <TrendingUp className="h-7 w-7" />, title: "Growth Strategy", description: "We help founder-led businesses move from plateaus to scale — identifying the revenue levers, channel strategies, and market moves that actually work in the SA context." },
  { icon: <RefreshCcw className="h-7 w-7" />, title: "Digital Transformation", description: "From legacy systems to modern ops infrastructure — we map your processes, identify automation opportunities, and manage implementation without disrupting your team." },
  { icon: <Settings2 className="h-7 w-7" />, title: "Ops Efficiency", description: "We audit how your business runs day-to-day and rebuild the systems, reporting structures, and team workflows that remove friction and increase output." },
  { icon: <BarChart2 className="h-7 w-7" />, title: "Business Valuation", description: "Accurate, defensible valuations for M&A transactions, investor fundraising, BEE restructuring, and shareholder buyouts." },
]

const stats = [
  { value: "80+", label: "Companies Transformed" },
  { value: "3×", label: "Avg Revenue Growth" },
  { value: "12", label: "Industries Served" },
  { value: "R4B+", label: "Client Revenue Managed" },
]

const steps = [
  { step: 1, title: "Discovery Sprint", description: "We embed in your business for 5 days — interviewing your team, auditing your numbers, and mapping the real constraints." },
  { step: 2, title: "Strategy Delivery", description: "You receive a 90-day growth plan with prioritised initiatives, resource requirements, and measurable targets." },
  { step: 3, title: "Implementation Partnership", description: "We work alongside your team to execute — not just advise. Monthly reviews keep momentum and course-correct fast." },
]

const testimonials = [
  { quote: "Kora built us a growth roadmap that tripled our pipeline in under a year. They understand the Sandton business environment better than anyone.", name: "Themba Nkosi", designation: "MD, Nkosi Retail Group", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "Their ops audit identified R2.3 million in annual wastage we had no idea existed. The ROI was immediate.", name: "Priya Singh", designation: "CEO, Singh Tech Solutions", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "Kora doesn't just hand you a deck and leave. They roll up their sleeves and stay until the work is done. That's rare.", name: "Luca van der Berg", designation: "CFO, VDB Holdings", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
]

const faq = [
  { question: "Who is Kora Solutions best suited for?", answer: "We work best with founder-led and owner-managed businesses turning over R10M–R500M annually that are ready to scale but have hit a ceiling in systems, strategy, or people." },
  { question: "How long does a typical engagement last?", answer: "Most strategy engagements run 3–6 months. Longer implementation partnerships are structured on a retainer basis with clear deliverables and exit points." },
  { question: "Do you work with businesses outside Gauteng?", answer: "Yes. We serve clients across all major SA metros and can work remotely or on-site depending on the scope of the project." },
]

export default function CorporateB() {
  return (
    <div data-skin="modern-clean" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <Navbar logoEl={<KoraLogo />} businessName="Kora Solutions" nav={nav} ctaText="Free Consultation" ctaHref="#contact" transparent={false} />
      <Hero
        headline="We Build the Systems That Scale Your Business"
        subheadline="Kora Solutions is a B2B strategy consultancy based in Sandton — helping South African growth businesses turn ambition into operational reality."
        ctaText="Start Today"
        ctaSecondaryText="Our Services"
        image={`https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80`}
        variant="split"
      />
      <StatsStrip stats={stats} variant="accent" />
      <Services services={services} title="What We Offer" subtitle="End-to-end business transformation services for South African growth companies." variant="cards" />
      <Process steps={steps} title="How We Engage" />
      <About
        title="Strategy That's Built to Execute"
        body="Kora Solutions was founded in Sandton by operators who had led businesses through growth, decline, and turnaround. We don't deal in theory — every framework we apply has been tested against real South African market conditions, from load-shedding contingencies to currency volatility and BEE compliance requirements."
        image={`https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=900&q=80`}
        bullets={["Specialists in scaling founder-led South African businesses", "Deep expertise across retail, logistics, tech, and professional services", "Embedded implementation support — not just slide decks", "Sandton HQ with presence in Cape Town and Durban"]}
        variant="image-left"
      />
      <Testimonials testimonials={testimonials} />
      <FAQ faq={faq} />
      <CTA headline="Let's Build What's Next" subtext="Book a free 45-minute strategy call and leave with at least one actionable insight." primaryText="Book Free Call" whatsapp="+27731234567" variant="accent" />
      <Footer logoEl={<KoraLogo />} tagline="Strategy, systems, and scale — built for South African growth businesses." businessName="Kora Solutions" phone="+27 73 123 4567" email="hello@korasolutions.co.za" address="Sandton, Johannesburg" whatsapp="+27731234567" nav={nav} />
    </div>
  )
}
