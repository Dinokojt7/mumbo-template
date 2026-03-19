import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import StatsStrip from "@/components/sections/StatsStrip"
import Services from "@/components/sections/Services"
import About from "@/components/sections/About"
import Process from "@/components/sections/Process"
import Testimonials from "@/components/sections/Testimonials"
import Trust from "@/components/sections/Trust"
import FAQ from "@/components/sections/FAQ"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { MotapaneLogo } from "@/components/ui/BrandLogos"
import { Scale, ClipboardList, Sprout } from "lucide-react"

const nav = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
]

const services = [
  { icon: <Scale className="h-7 w-7" />, title: "Corporate Law", description: "From shareholder agreements and board restructuring to JSE compliance and BEE transactions — we handle the legal architecture that underpins your business.", image: `https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80` },
  { icon: <ClipboardList className="h-7 w-7" />, title: "Compliance Advisory", description: "Staying ahead of the Companies Act, POPIA, and sector-specific regulation is a full-time job. We make it our job so your team can focus on growth.", image: `https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80` },
  { icon: <Sprout className="h-7 w-7" />, title: "Agri-Finance & Land Rights", description: "We advise on agricultural land transactions, SPLUMA applications, rural development financing, and land claim matters across all nine provinces.", image: `https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=600&q=80` },
]

const stats = [
  { value: "200+", label: "Clients Served" },
  { value: "15yr", label: "In Practice" },
  { value: "98%", label: "Success Rate" },
  { value: "6", label: "Offices Nationwide" },
]

const steps = [
  { step: 1, title: "Initial Consultation", description: "We assess your legal position and commercial objectives in a focused session with a senior attorney." },
  { step: 2, title: "Strategy & Mandate", description: "We provide a written legal strategy with clear scope, fees, and milestones before any work begins." },
  { step: 3, title: "Execution & Ongoing Counsel", description: "Our team executes the mandate and remains available for day-to-day legal queries as your business evolves." },
]

const testimonials = [
  { quote: "Motapane Advisory guided us through a landmark agri-land acquisition in Limpopo. Their knowledge of both corporate and land law made all the difference.", name: "Sipho Dlamini", designation: "CEO, Dlamini Agri Holdings", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "Their compliance team restructured our entire POPIA framework in six weeks. Thorough, fast, and commercially minded — not just legally correct.", name: "Nomsa Khumalo", designation: "CFO, Khumalo Enterprises", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "We've used Motapane for every major transaction since 2015. Their understanding of South African corporate law is unmatched by any firm we've encountered.", name: "David Mokoena", designation: "Director, Mokoena Group", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
]

const trust = [
  { icon: "shield", title: "Confidentiality Guaranteed", body: "All client matters are protected under strict attorney-client privilege with no exceptions." },
  { icon: "award", title: "Law Society Recognised", body: "Recognised by the Law Society of South Africa for excellence in corporate and commercial law." },
  { icon: "clock", title: "24-Hour Response Commitment", body: "We respond to all client queries within 24 hours — and to urgent matters within the hour." },
]

const faq = [
  { question: "What sectors do you specialise in?", answer: "We specialise in corporate law, agri-finance, mining rights, property development, and FMCG — with deep SA regulatory knowledge across all these sectors." },
  { question: "Do you offer fixed-fee arrangements?", answer: "Yes. We structure both hourly billing and fixed-fee retainers depending on the nature and scope of the mandate." },
  { question: "Do you handle cross-border transactions?", answer: "Yes. We advise on cross-border M&A, SADC market entry, and foreign direct investment transactions with our network of affiliated firms across Africa." },
  { question: "How quickly can you respond to urgent legal matters?", answer: "Our litigation and dispute teams can mobilise within hours for urgent applications. Contact our emergency line directly." },
]

export default function CorporateA() {
  return (
    <div data-skin="editorial" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 11 234 5678" hours="Mon–Fri: 8am–5pm" announcement="Trusted corporate legal advisors since 2009 · Book your consultation today" />
      <Navbar logoEl={<MotapaneLogo />} businessName="Motapane Advisory" nav={nav} ctaText="Book Consultation" ctaHref="#contact" transparent={false} hasPreHeader />
      <Hero
        headline="Corporate Legal Counsel That Moves at the Speed of Business"
        subheadline="Motapane Advisory delivers commercially sharp legal strategy for South Africa's most ambitious companies — from Sandton boardrooms to Limpopo farmland."
        ctaText="Book a Consultation"
        ctaSecondaryText="View Services"
        image={`https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&q=80`}
        variant="fullbleed"
        hasPreHeader
      />
      <StatsStrip stats={stats} variant="dark" />
      <Services services={services} title="Our Practice Areas" subtitle="Specialist legal services built around the realities of doing business in South Africa." variant="featured" />
      <About
        title="Decades of Experience. Focused on Results."
        body="Founded in Johannesburg in 2009, Motapane Advisory has grown into one of South Africa's most trusted corporate law firms. Our work spans JSE-listed corporates, private equity transactions, agricultural land rights, and B-BBEE restructurings — giving us a depth of SA-specific commercial experience that generalist firms simply cannot match."
        image={`https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=900&q=80`}
        bullets={["Admitted attorneys with 15+ years of SA corporate law experience", "Dedicated agri-finance and land rights division", "Offices in Johannesburg, Cape Town, Durban, Pretoria, Bloemfontein & Polokwane", "Trusted by 200+ listed and unlisted entities"]}
        variant="image-right"
      />
      <Process steps={steps} title="How We Work With You" />
      <Testimonials testimonials={testimonials} title="What Our Clients Say" />
      <Trust items={trust} title="Why Choose Motapane Advisory" />
      <FAQ faq={faq} title="Frequently Asked Questions" />
      <CTA headline="Ready to Protect Your Business?" subtext="Let's build a legal strategy that keeps your business ahead of risk and ready for opportunity." primaryText="Get Started" whatsapp="+27112345678" variant="dark" />
      <Footer logoEl={<MotapaneLogo />} tagline="South Africa's trusted advisors for corporate law, compliance, and agri-finance." businessName="Motapane Advisory" phone="+27 11 234 5678" email="info@motapane.co.za" address="Sandton, Johannesburg" whatsapp="+27112345678" nav={nav} />
    </div>
  )
}
