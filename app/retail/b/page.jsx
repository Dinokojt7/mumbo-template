import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Products from "@/components/sections/Products"
import Services from "@/components/sections/Services"
import About from "@/components/sections/About"
import Testimonials from "@/components/sections/Testimonials"
import FAQ from "@/components/sections/FAQ"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { HeirloomLogo } from "@/components/ui/BrandLogos"
import { Gift, Home as HomeIcon, Package } from "lucide-react"

const nav = [
  { label: "Shop", href: "#shop" },
  { label: "In-Store", href: "#instore" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const products = [
  { name: "Linen Table Runner", price: "R349", category: "Tableware", image: `https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80` },
  { name: "Ceramic Candle Set", price: "R459", category: "Home Fragrance", image: `https://images.unsplash.com/photo-1603006905003-be475563bc59?w=600&q=80` },
  { name: "Woven Throw Blanket", price: "R789", category: "Soft Furnishings", image: `https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80` },
  { name: "Artisan Soap Collection", price: "R289", category: "Bath", image: `https://images.unsplash.com/photo-1607006344380-b6775a0824a7?w=600&q=80` },
]

const services = [
  { icon: <Gift className="h-7 w-7" />, title: "Gift Curation", description: "We curate personalised gift boxes for every occasion — delivered with care." },
  { icon: <HomeIcon className="h-7 w-7" />, title: "Interior Styling", description: "Our in-store stylists help you find pieces that transform your space." },
  { icon: <Package className="h-7 w-7" />, title: "Gift Wrapping", description: "Beautiful packaging for every purchase, on request." },
]

const testimonials = [
  { quote: "Heirloom is my first stop for gifts. Every item feels considered and special.", name: "Claire Patterson", designation: "Interior Designer", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "The curation is impeccable. I love that every product in this shop has a story.", name: "Michael Reid", designation: "Architect", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "Bought a wedding gift here and the couple told me it was their favourite. Says it all.", name: "Zanele Sithole", designation: "Event Planner", src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
]

const faq = [
  { question: "Do you ship nationwide?", answer: "Yes — we ship to all major South African cities. Delivery takes 2–5 working days." },
  { question: "Can you create custom gift boxes?", answer: "Absolutely. Reach out via WhatsApp and we'll put together something perfect for your budget and recipient." },
  { question: "Do you offer gift wrapping?", answer: "Yes, beautiful complimentary wrapping is available on all orders. Just let us know at checkout." },
]

export default function RetailB() {
  return (
    <div data-skin="serif-elegant" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <Navbar logoEl={<HeirloomLogo />} businessName="Heirloom & Co." nav={nav} ctaText="Shop Now" ctaHref="#shop" transparent={false} />
      <Hero
        headline="Objects With Stories. Spaces With Soul."
        subheadline="Curated homeware, gifts, and lifestyle products for those who believe in quality over quantity."
        ctaText="Shop the Collection"
        image={`https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1400&q=80`}
        variant="minimal"
      />
      <Products products={products} title="Curated Picks" />
      <Services services={services} title="How We Help" subtitle="More than a shop — a full styling and gifting experience." variant="cards" />
      <About
        title="A Shop Built Around Things That Last"
        body="Heirloom & Co. was opened by a couple who believed the world had enough fast everything. Our shop features locally made and carefully sourced products that are built to last, and designed to be cherished."
        image={`https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900&q=80`}
        bullets={["100+ local South African makers", "Sustainability-first sourcing", "Gift curation and wrapping service", "Online and in-store shopping"]}
        variant="image-right"
      />
      <Testimonials testimonials={testimonials} title="From Our Customers" />
      <FAQ faq={faq} />
      <CTA headline="Give Something Worth Keeping" subtext="Explore our curated range or let us build the perfect gift for you." primaryText="Explore Shop" whatsapp="+27211234567" variant="dark" />
      <Footer logoEl={<HeirloomLogo />} businessName="Heirloom & Co." phone="+27 21 123 4567" email="hello@heirloomco.za" address="Cape Town, South Africa" whatsapp="+27211234567" nav={nav} />
    </div>
  )
}
