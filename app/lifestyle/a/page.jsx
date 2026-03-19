import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Products from "@/components/sections/Products"
import About from "@/components/sections/About"
import StatsStrip from "@/components/sections/StatsStrip"
import Testimonials from "@/components/sections/Testimonials"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { KXXXLogo } from "@/components/ui/BrandLogos"

const nav = [
  { label: "Shop", href: "#shop" },
  { label: "Collections", href: "#collections" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const products = [
  { name: "Oversized Hoodie", price: "R1,199", category: "Hoodies", image: `https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80` },
  { name: "Cargo Pant", price: "R1,399", category: "Bottoms", image: `https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80` },
  { name: "Drop-Shoulder Tee", price: "R699", category: "Tops", image: `https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80` },
  { name: "Bucket Hat", price: "R499", category: "Accessories", image: `https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80` },
  { name: "Coach Jacket", price: "R1,799", category: "Outerwear", image: `https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80` },
  { name: "Track Set", price: "R1,599", category: "Sets", image: `https://images.unsplash.com/photo-1594938298603-c8148c4b4f7f?w=600&q=80` },
]

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "4.8★", label: "Average Rating" },
  { value: "Limited", label: "Drop Model" },
  { value: "JHB", label: "Made in Joburg" },
]

const testimonials = [
  { quote: "KXXX drops are the only thing that gets me out of bed at midnight. The Cargo Pant from the last drop? Insane quality for the price.", name: "Zinhle Mokoena", designation: "Stylist, Johannesburg", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "Finally a Joburg brand that gets the culture. The Coach Jacket is the most-worn piece in my wardrobe right now.", name: "Aisha Patel", designation: "Content Creator", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "KXXX understands what streetwear in SA actually looks like — not a copycat of overseas trends. Pure Joburg energy.", name: "Mike Tshume", designation: "Creative Director", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
]

export default function LifestyleA() {
  return (
    <div data-skin="bold-fashion" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 81 234 5678" hours="Mon–Fri: 9am–6pm" announcement="Free shipping on orders over R500 · New drop just landed" />
      <Navbar logoEl={<KXXXLogo />} businessName="KXXX Studio" nav={nav} ctaText="Shop Now" ctaHref="#shop" transparent hasPreHeader />
      <Hero
        headline="Wear the Culture. Own the Block."
        subheadline="KXXX Studio is a Johannesburg creative label dropping limited streetwear for those who move the culture forward — not chase it."
        ctaText="Shop the Drop"
        ctaSecondaryText="Our Story"
        image={`https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=80`}
        variant="centered"
        hasPreHeader
      />
      <StatsStrip stats={stats} variant="dark" />
      <Products products={products} title="Latest Drop" />
      <About
        title="Built for the Block. Designed for Everyone."
        body="KXXX Studio is a Johannesburg-born creative studio that operates at the intersection of streetwear, art direction, and community. Every piece is designed in-house, produced locally in limited runs, and dropped when it's ready — not when the calendar says so. We don't do restocks. We do culture."
        image={`https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80`}
        bullets={["100% locally designed in Johannesburg", "Limited-run drops — no restocks, ever", "Community-first creative events and collabs", "Sustainable local manufacturing partners"]}
        variant="image-right"
      />
      <Testimonials testimonials={testimonials} title="Worn & Loved" />
      <CTA headline="Next Drop. Coming Soon." subtext="WhatsApp us to get on the early-access list before drops go live." primaryText="Get Early Access" whatsapp="+27812345678" variant="dark" />
      <Footer logoEl={<KXXXLogo />} tagline="Streetwear, creative direction, and limited-run drops from Johannesburg." businessName="KXXX Studio" phone="+27 81 234 5678" email="hello@kxxxstudio.co.za" address="Johannesburg, South Africa" whatsapp="+27812345678" nav={nav} />
    </div>
  )
}
