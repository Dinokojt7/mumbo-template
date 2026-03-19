import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Products from "@/components/sections/Products"
import Services from "@/components/sections/Services"
import About from "@/components/sections/About"
import Testimonials from "@/components/sections/Testimonials"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { LumeLogo } from "@/components/ui/BrandLogos"
import { Sun, Moon, Target } from "lucide-react"

const nav = [
  { label: "Shop", href: "#shop" },
  { label: "Rituals", href: "#treatments" },
  { label: "About", href: "#about" },
  { label: "Book", href: "#contact" },
]

const products = [
  { name: "Hydra-Glow Serum", price: "R649", category: "Serums", image: `https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80` },
  { name: "SPF 50+ Daily Shield", price: "R529", category: "Suncare", image: `https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80` },
  { name: "Repair Night Cream", price: "R749", category: "Moisturisers", image: `https://images.unsplash.com/photo-1571781565036-d3f759be73e4?w=600&q=80` },
  { name: "Brightening Toner", price: "R449", category: "Toners", image: `https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=600&q=80` },
  { name: "Eye Revival Gel", price: "R549", category: "Eye Care", image: `https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=600&q=80` },
  { name: "Barrier Balm", price: "R389", category: "Treatment", image: `https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80` },
]

const services = [
  { icon: <Sun className="h-7 w-7" />, title: "Morning Ritual", description: "Cleanser → Brightening Toner → Hydra-Glow Serum → SPF 50+ Daily Shield. Four steps that protect and prep your skin for whatever the day brings." },
  { icon: <Moon className="h-7 w-7" />, title: "Night Ritual", description: "Double cleanse → Repair Night Cream → Eye Revival Gel. While you sleep, active ingredients in our formulas rebuild your skin barrier from within." },
  { icon: <Target className="h-7 w-7" />, title: "Targeted Treatment", description: "Stack the Barrier Balm and Hydra-Glow Serum for intense hydration and repair when your skin needs more than a standard routine can deliver." },
]

const testimonials = [
  { quote: "My skin has never felt more balanced. The SPF Daily Shield doesn't pill under makeup — which as a Cape Town resident with our harsh summer sun, is non-negotiable.", name: "Fatima Hassan", designation: "Marketing Director, Cape Town", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "I've spent thousands on imported brands. The Hydra-Glow Serum does more for my skin than anything I've imported from abroad. It's formulated for our climate and it shows.", name: "Candice Botha", designation: "Beauty Blogger", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "The Repair Night Cream sorted my dry patches in under two weeks. No fragrance, no irritation — my dermatologist-level skin without the dermatologist price tag.", name: "Nandi Dube", designation: "Architect, Durban", src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
]

export default function LifestyleB() {
  return (
    <div data-skin="minimal-beauty" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 21 456 7890" hours="Mon–Sat: 9am–7pm" announcement="Free consultation with every first order this month · Nationwide delivery in 48 hours" variant="accent" />
      <Navbar logoEl={<LumeLogo />} businessName="Lumé Skin" nav={nav} ctaText="Shop Now" ctaHref="#shop" transparent={false} hasPreHeader />
      <Hero
        headline="Skin That Feels Like Itself Again"
        subheadline="Lumé is Cape Town-formulated skincare clinically tested for South African skin — no parabens, no sulphates, no guesswork."
        ctaText="Shop Products"
        ctaSecondaryText="Explore Rituals"
        image={`https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1400&q=80`}
        variant="split"
        hasPreHeader
      />
      <Products products={products} title="The Range" />
      <Services services={services} title="Build Your Ritual" subtitle="Every Lumé product is designed to work harder when layered within a ritual." variant="cards" />
      <About
        title="Formulated for South African Skin"
        body="Lumé was founded in Cape Town by a team that understood South African skin has different demands — high UV exposure, humidity swings between coasts and highveld, and a diverse range of skin tones underrepresented in global product testing. Every formula is developed with registered dermatologists, fragrance-free, and tested on real South Africans before it reaches the shelf."
        image={`https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80`}
        bullets={["Dermatologist-tested and approved formulas", "No parabens, sulphates, or synthetic fragrance", "Suitable for all South African skin tones and types", "Ships nationwide within 48 hours"]}
        variant="image-left"
      />
      <Testimonials testimonials={testimonials} title="Real Results, Real People" />
      <CTA headline="Your Skin Deserves Better." subtext="Start your Lumé ritual today — or book a free skin consultation with our team." primaryText="Shop the Range" whatsapp="+27214567890" variant="accent" />
      <Footer logoEl={<LumeLogo />} tagline="Clean, clinically-tested skincare designed for South African skin." businessName="Lumé Skin" phone="+27 21 456 7890" email="hello@lumeskin.co.za" address="Cape Town, South Africa" whatsapp="+27214567890" nav={nav} />
    </div>
  )
}
