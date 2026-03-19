import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import StatsStrip from "@/components/sections/StatsStrip"
import Services from "@/components/sections/Services"
import Process from "@/components/sections/Process"
import About from "@/components/sections/About"
import Testimonials from "@/components/sections/Testimonials"
import Trust from "@/components/sections/Trust"
import FAQ from "@/components/sections/FAQ"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { SparkleLogo } from "@/components/ui/BrandLogos"
import { Building2, Home, Sparkles, AppWindow, Layers, HardHat } from "lucide-react"

const nav = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const services = [
  { icon: <Building2 className="h-7 w-7" />, title: "Commercial Cleaning", description: "Daily, weekly, or monthly cleaning solutions for offices and commercial spaces." },
  { icon: <Home className="h-7 w-7" />, title: "Residential Cleaning", description: "Professional home cleaning services — once-off or recurring." },
  { icon: <Sparkles className="h-7 w-7" />, title: "Deep Cleaning", description: "Intensive top-to-bottom cleans for move-ins, move-outs, or seasonal refreshes." },
  { icon: <AppWindow className="h-7 w-7" />, title: "Window & Exterior", description: "Crystal-clear window washing and exterior surface cleaning." },
  { icon: <Layers className="h-7 w-7" />, title: "Upholstery & Carpet", description: "Steam cleaning for carpets, rugs, and upholstery." },
  { icon: <HardHat className="h-7 w-7" />, title: "Post-Construction", description: "Thorough cleaning after renovations or building work." },
]

const stats = [
  { value: "1,200+", label: "Happy Clients" },
  { value: "8yr", label: "In Business" },
  { value: "4.9★", label: "Average Rating" },
  { value: "100%", label: "Satisfaction" },
]

const steps = [
  { step: 1, title: "Get a Quote", description: "Tell us what you need and we'll send a competitive quote within 2 hours." },
  { step: 2, title: "Schedule a Clean", description: "Pick a date and time that works for you — we work around your schedule." },
  { step: 3, title: "Sit Back & Relax", description: "Our trained team handles everything. You just enjoy a spotless space." },
]

const trust = [
  { icon: "shield", title: "Fully Insured", body: "All our staff and equipment are fully insured for your peace of mind." },
  { icon: "star", title: "Vetted & Trained", body: "Every cleaner is background-checked, trained, and uniformed." },
  { icon: "clock", title: "Always On Time", body: "We respect your schedule and guarantee punctual arrivals." },
]

const testimonials = [
  { quote: "Sparkle Pro transformed our office. We went from embarrassed to proud in one visit.", name: "Karen Smit", designation: "Office Manager, FinServ SA", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "I've had them coming every week for 3 years. Never missed a booking, always impeccable.", name: "James Fourie", designation: "Homeowner, Pretoria", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "The post-construction clean was flawless. Worth every rand.", name: "Thandi Khoza", designation: "Property Developer", src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
]

const faq = [
  { question: "Do I need to provide cleaning products?", answer: "No — we bring all our own professional-grade products and equipment." },
  { question: "Are your staff background-checked?", answer: "Yes. Every team member undergoes a police clearance check before joining our team." },
  { question: "Do you offer recurring contracts?", answer: "Yes. We offer weekly, bi-weekly, and monthly contracts with discounted rates." },
]

export default function ServicesA() {
  return (
    <div data-skin="modern-clean" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 11 987 6543" hours="Mon–Sat: 7am–6pm" announcement="Get 20% off your first clean — use code FIRST20" />
      <Navbar logoEl={<SparkleLogo />} businessName="Sparkle Pro" nav={nav} ctaText="Get a Quote" ctaHref="#contact" transparent hasPreHeader />
      <Hero
        headline="A Cleaner Space. A Clearer Mind."
        subheadline="Professional cleaning services for homes and businesses across Johannesburg."
        ctaText="Get a Free Quote"
        ctaSecondaryText="Our Services"
        image={`https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1400&q=80`}
        variant="centered"
        hasPreHeader
      />
      <StatsStrip stats={stats} variant="dark" />
      <Services services={services} title="Our Cleaning Services" subtitle="Everything you need for a spotless environment — indoors and out." variant="cards" />
      <Process steps={steps} title="How It Works" />
      <About
        title="We Take Cleaning Seriously."
        body="Sparkle Pro was founded by a team of cleaning professionals who believed South Africans deserved better. Not just clean — consistently, reliably, professionally clean. We invest in training, equipment, and people so your space always looks its best."
        image={`https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=80`}
        bullets={["ISO-grade cleaning products", "Eco-friendly options available", "Fully insured and bonded", "No lock-in contracts"]}
        variant="image-left"
      />
      <Testimonials testimonials={testimonials} />
      <Trust items={trust} title="Your Trust is Our Foundation" />
      <FAQ faq={faq} />
      <CTA headline="Ready for a Spotless Space?" subtext="Get your free, no-obligation quote in under 2 hours." primaryText="Get My Quote" whatsapp="+27119876543" variant="accent" />
      <Footer logoEl={<SparkleLogo />} businessName="Sparkle Pro Cleaning" phone="+27 11 987 6543" email="info@sparklepro.co.za" address="Johannesburg, South Africa" whatsapp="+27119876543" nav={nav} />
    </div>
  )
}
