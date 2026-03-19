import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Products from "@/components/sections/Products"
import About from "@/components/sections/About"
import Testimonials from "@/components/sections/Testimonials"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { BlocLogo } from "@/components/ui/BrandLogos"

const nav = [
  { label: "Shop", href: "#shop" },
  { label: "New In", href: "#new" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

const products = [
  { name: "Graphic Hoodie", price: "R899", category: "Hoodies", image: `https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80` },
  { name: "Cargos", price: "R1,199", category: "Bottoms", image: `https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80` },
  { name: "Bucket Hat", price: "R399", category: "Accessories", image: `https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80` },
  { name: "Chunky Sneakers", price: "R1,499", category: "Footwear", image: `https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80` },
  { name: "Tie-Dye Tee", price: "R599", category: "Tops", image: `https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&q=80` },
  { name: "Chain Necklace", price: "R249", category: "Jewellery", image: `https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80` },
  { name: "Windbreaker", price: "R1,699", category: "Outerwear", image: `https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80` },
  { name: "Crossbody Bag", price: "R749", category: "Bags", image: `https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80` },
]

const testimonials = [
  { quote: "BLOC is everything. I refresh my wardrobe here every season without fail.", name: "Lerato Mohlala", designation: "Brand Manager", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "The quality is fire and the prices are actually fair. Respect.", name: "Sipho Langa", designation: "Content Creator", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "BLOC drops are always sold out in hours. I live for these collections.", name: "Bree Jacobs", designation: "Stylist", src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
]

export default function RetailA() {
  return (
    <div data-skin="bold-fashion" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 71 234 5678" hours="Mon–Sat: 9am–6pm" announcement="New drop every Friday · Free returns · Nationwide delivery" />
      <Navbar logoEl={<BlocLogo />} businessName="BLOC" nav={nav} ctaText="Shop Drop" ctaHref="#shop" transparent hasPreHeader />
      <Hero
        headline="This Season's Drop Is Live."
        subheadline="Street-ready pieces that move with the culture."
        ctaText="Shop Now"
        image={`https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=80`}
        variant="centered"
        hasPreHeader
      />
      <Products products={products} title="Latest Drop" />
      <About
        title="BLOC. Born from the Streets."
        body="BLOC is a South African streetwear label rooted in township culture and urban energy. Every piece is designed in Joburg, inspired by the people who move this city — and made to be worn everywhere life takes you."
        image={`https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80`}
        bullets={["SA-designed, locally produced", "Weekly drops — always fresh", "Sizes XS–3XL inclusive", "Same-day delivery in Jhb & CT"]}
        variant="image-left"
      />
      <Testimonials testimonials={testimonials} title="BLOC Fam" />
      <CTA headline="Drop Alerts. Get First Access." subtext="WhatsApp us to get on the list for every new drop." primaryText="Join Drop List" whatsapp="+27712345678" variant="dark" />
      <Footer logoEl={<BlocLogo />} businessName="BLOC" phone="+27 71 234 5678" email="drops@blocsouth.co.za" address="Johannesburg, South Africa" whatsapp="+27712345678" nav={nav} />
    </div>
  )
}
