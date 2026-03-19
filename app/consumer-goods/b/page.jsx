import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Products from "@/components/sections/Products"
import About from "@/components/sections/About"
import StatsStrip from "@/components/sections/StatsStrip"
import Testimonials from "@/components/sections/Testimonials"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { RecolteLogo } from "@/components/ui/BrandLogos"

const nav = [
  { label: "Wines", href: "#wines" },
  { label: "Estate", href: "#estate" },
  { label: "About", href: "#about" },
  { label: "Visit", href: "#contact" },
]

const products = [
  { name: "Stellenbosch Cabernet", price: "R249", category: "Red Wine", image: `https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80` },
  { name: "Coastal Sauvignon Blanc", price: "R189", category: "White Wine", image: `https://images.unsplash.com/photo-1568213816046-0ee1c42bd559?w=600&q=80` },
  { name: "Cape Rosé", price: "R169", category: "Rosé", image: `https://images.unsplash.com/photo-1560148218-1a83060f7b32?w=600&q=80` },
  { name: "Reserve Shiraz", price: "R349", category: "Red Wine", image: `https://images.unsplash.com/photo-1506377872008-6645d9d29ef7?w=600&q=80` },
]

const stats = [
  { value: "1987", label: "Est." },
  { value: "Gold", label: "Decanter Award 2023" },
  { value: "40+", label: "Labels" },
  { value: "28", label: "Countries Shipped" },
]

const testimonials = [
  { quote: "The Récolte Reserve is the finest Cabernet I've had from South Africa. Absolutely world-class.", name: "Pierre Dubois", designation: "Sommelier, Paris", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "We've stocked Récolte wines for 5 years and our guests always ask for more. Consistently brilliant.", name: "Amanda Thorpe", designation: "Restaurant Owner, London", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "Visiting the estate was magical. The wines tell a story of the land.", name: "Kofi Mensah", designation: "Wine Enthusiast", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
]

export default function ConsumerGoodsB() {
  return (
    <div data-skin="editorial" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 21 876 5432" hours="Mon–Sat: 9am–5pm" announcement="Wine club members enjoy 20% off all orders · Join free today" />
      <Navbar logoEl={<RecolteLogo />} businessName="Récolte Estate" nav={nav} ctaText="Shop Wines" ctaHref="#wines" transparent hasPreHeader />
      <Hero
        headline="Wine Grown in the Shadow of the Mountains"
        subheadline="Récolte Estate wines carry the soul of the Western Cape in every bottle."
        ctaText="Explore Our Wines"
        ctaSecondaryText="Plan a Visit"
        image={`https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1400&q=80`}
        variant="fullbleed"
        hasPreHeader
      />
      <StatsStrip stats={stats} variant="dark" />
      <Products products={products} title="Our Wines" />
      <About
        title="Soil. Sun. Story."
        body="Récolte Estate has been producing award-winning wines in Stellenbosch since 1987. Our vineyards sit at 400m above sea level where cool mountain breezes and mineral-rich soils create the perfect conditions for wines of extraordinary character and depth."
        image={`https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80`}
        bullets={["Third-generation family estate", "100% estate-grown grapes", "Gold medal — Decanter World Wine Awards 2023", "Available in 28 countries"]}
        variant="image-right"
      />
      <Testimonials testimonials={testimonials} title="Voices from the Table" />
      <CTA headline="Join the Récolte Wine Club" subtext="Monthly deliveries. Members pricing. Exclusive releases." primaryText="Join the Club" whatsapp="+27218765432" variant="image" image={`https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1400&q=80`} />
      <Footer logoEl={<RecolteLogo />} businessName="Récolte Estate" phone="+27 21 876 5432" email="cellar@recolte.co.za" address="Stellenbosch, Western Cape" whatsapp="+27218765432" nav={nav} />
    </div>
  )
}
