import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import StatsStrip from "@/components/sections/StatsStrip"
import Services from "@/components/sections/Services"
import About from "@/components/sections/About"
import Process from "@/components/sections/Process"
import Testimonials from "@/components/sections/Testimonials"
import Trust from "@/components/sections/Trust"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { GreenRootsLogo } from "@/components/ui/BrandLogos"
import { Sprout, Droplets, Leaf, LayoutGrid } from "lucide-react"

const nav = [
  { label: "Home", href: "#" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const services = [
  { icon: <Sprout className="h-7 w-7" />, title: "Crop Consulting", description: "Expert agronomic advice to maximise yields and soil health on your farm." },
  { icon: <Droplets className="h-7 w-7" />, title: "Irrigation Planning", description: "Water-efficient irrigation system design and installation across all scales." },
  { icon: <Leaf className="h-7 w-7" />, title: "Organic Certification", description: "Guiding farms through the organic certification process from start to finish." },
  { icon: <LayoutGrid className="h-7 w-7" />, title: "Farm Management", description: "Full farm management services including labour, logistics, and compliance." },
]

const stats = [
  { value: "120+", label: "Farms Managed" },
  { value: "15yr", label: "Experience" },
  { value: "85%", label: "Yield Improvement" },
  { value: "SA", label: "Proudly Local" },
]

const steps = [
  { step: 1, title: "Farm Assessment", description: "We conduct a full soil, water, and crop assessment on your land." },
  { step: 2, title: "Tailored Plan", description: "Our agronomists develop a management plan specific to your farm and goals." },
  { step: 3, title: "Ongoing Support", description: "We walk with you through every season with hands-on field support." },
]

const trust = [
  { icon: "award", title: "Certified Agronomists", body: "Our team includes registered professional agronomists with CAgri certification." },
  { icon: "shield", title: "Proven Track Record", body: "We've helped over 120 farms improve yields sustainably over 15 years." },
  { icon: "users", title: "Community Commitment", body: "We believe in uplifting rural communities alongside farm productivity." },
]

const testimonials = [
  { quote: "GreenRoots transformed our maize yield in one season. Their soil advice was spot on.", name: "Johan Mostert", designation: "Farmer, Limpopo", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "The irrigation system they designed saved us 35% on water. It paid back in two years.", name: "Naledi Motsepe", designation: "Farm Owner, North West", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "Professional, honest, and genuinely invested in our success. Recommend without hesitation.", name: "Cobus Venter", designation: "Citrus Farmer, Mpumalanga", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
]

export default function AgricultureA() {
  return (
    <div data-skin="editorial" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 51 234 5678" hours="Mon–Fri: 7am–5pm" announcement="Spring season advisory bookings now open · Limited slots" />
      <Navbar logoEl={<GreenRootsLogo />} businessName="GreenRoots Agri" nav={nav} ctaText="Get Advice" ctaHref="#contact" transparent={false} hasPreHeader />
      <Hero
        headline="Growing Better Farms. Building Better Futures."
        subheadline="Specialist agronomy and farm management services across South Africa."
        ctaText="Book a Farm Assessment"
        ctaSecondaryText="Our Services"
        image={`https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1400&q=80`}
        variant="fullbleed"
        hasPreHeader
      />
      <StatsStrip stats={stats} variant="dark" />
      <Services services={services} title="Agricultural Services" subtitle="Everything your farm needs to thrive — from soil to harvest." variant="featured" />
      <Process steps={steps} title="Our Farm Partnership Process" />
      <About
        title="Rooted in the Land. Committed to the Farmer."
        body="GreenRoots Agri was founded by agronomists who grew up on South African farms and understand the realities of farming here. We combine scientific expertise with practical, on-the-ground knowledge to help farmers grow more — with less."
        image={`https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=900&q=80`}
        bullets={["Registered professional agronomists", "Soil and water testing lab on-site", "Works with smallholders and large commercial farms", "Fluent in Afrikaans, Zulu, Sesotho"]}
        variant="image-right"
      />
      <Testimonials testimonials={testimonials} title="Farmer Voices" />
      <Trust items={trust} title="Why Farmers Choose GreenRoots" />
      <CTA headline="Ready to Grow More This Season?" subtext="Book your farm assessment and let's build a plan together." primaryText="Book Assessment" whatsapp="+27512345678" variant="dark" />
      <Footer logoEl={<GreenRootsLogo />} businessName="GreenRoots Agri" phone="+27 51 234 5678" email="info@greenrootsagri.co.za" address="Bloemfontein, Free State" whatsapp="+27512345678" nav={nav} />
    </div>
  )
}
