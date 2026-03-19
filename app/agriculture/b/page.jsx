import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Services from "@/components/sections/Services"
import About from "@/components/sections/About"
import Products from "@/components/sections/Products"
import StatsStrip from "@/components/sections/StatsStrip"
import Testimonials from "@/components/sections/Testimonials"
import FAQ from "@/components/sections/FAQ"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { CapeFarmLogo } from "@/components/ui/BrandLogos"
import { Sprout, FlaskConical, Package } from "lucide-react"

const nav = [
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const products = [
  { name: "Rooibos Wellness Tea", price: "R189", category: "Herbal Tea", image: `https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80` },
  { name: "Raw Honey 500g", price: "R249", category: "Natural Sweetener", image: `https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&q=80` },
  { name: "Buchu Tincture", price: "R299", category: "Herbal Extract", image: `https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80` },
  { name: "Moringa Powder", price: "R229", category: "Superfoods", image: `https://images.unsplash.com/photo-1543362906-acfc16c67564?w=600&q=80` },
]

const services = [
  { icon: <Sprout className="h-7 w-7" />, title: "Contract Growing", description: "We partner with retailers to grow and supply certified natural products at scale." },
  { icon: <FlaskConical className="h-7 w-7" />, title: "Product Development", description: "Working with brands to develop new natural wellness formulations." },
  { icon: <Package className="h-7 w-7" />, title: "Private Label", description: "White-label production for wellness and health brands." },
]

const stats = [
  { value: "2003", label: "Est." },
  { value: "40+", label: "Product Lines" },
  { value: "Organic", label: "Certified" },
  { value: "12", label: "Retail Partners" },
]

const testimonials = [
  { quote: "CapeFarm's rooibos is the best we've ever stocked. Our customers always come back for more.", name: "Sandra Walsh", designation: "Health Store Owner", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "The private label programme was seamless. Excellent quality and very professional team.", name: "Dirk Brink", designation: "Wellness Brand Founder", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "Knowing where our products come from matters to us. CapeFarm is fully transparent and trustworthy.", name: "Erin O'Sullivan", designation: "Health Coach", src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
]

const faq = [
  { question: "Are your products organically certified?", answer: "Yes. Our farm holds organic certification from ECOCERT and all products are non-GMO." },
  { question: "Do you offer private label production?", answer: "Yes. We offer private label and white-label production for brands with minimum order quantities." },
  { question: "Where do you deliver?", answer: "We ship nationally to individuals and supply to retailers throughout Southern Africa." },
]

export default function AgricultureB() {
  return (
    <div data-skin="modern-clean" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <Navbar logoEl={<CapeFarmLogo />} businessName="CapeFarm Naturals" nav={nav} ctaText="Shop Products" ctaHref="#products" transparent={false} />
      <Hero
        headline="Nature Farmed. Wellness Delivered."
        subheadline="Certified organic plant-based wellness products grown on our family farm in the Western Cape."
        ctaText="Shop Now"
        ctaSecondaryText="Our Story"
        image={`https://images.unsplash.com/photo-1533616688419-b12f3e9a4a8e?w=1400&q=80`}
        variant="split"
      />
      <StatsStrip stats={stats} variant="accent" />
      <Products products={products} title="Our Products" />
      <Services services={services} title="Trade & Wholesale Services" subtitle="Partnering with retailers and wellness brands across South Africa." variant="cards" />
      <About
        title="From Our Farm to Your Table"
        body="CapeFarm Naturals has been cultivating medicinal and wellness plants on our family farm near Ceres since 2003. Every product is harvested by hand, minimally processed, and packaged to preserve maximum potency and flavour."
        image={`https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=80`}
        bullets={["ECOCERT organic certified", "No pesticides or artificial additives", "Hand-harvested in season", "Traceable from farm to pack"]}
        variant="image-left"
      />
      <Testimonials testimonials={testimonials} title="What Our Partners Say" />
      <FAQ faq={faq} />
      <CTA headline="Taste the Difference of Real Farming" subtext="Shop our range or enquire about wholesale and private label." primaryText="Shop Now" whatsapp="+27218765432" variant="accent" />
      <Footer logoEl={<CapeFarmLogo />} businessName="CapeFarm Naturals" phone="+27 21 876 5432" email="hello@capefarm.co.za" address="Ceres, Western Cape" whatsapp="+27218765432" nav={nav} />
    </div>
  )
}
