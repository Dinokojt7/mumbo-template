import PreHeader from "@/components/sections/PreHeader"
import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Products from "@/components/sections/Products"
import About from "@/components/sections/About"
import StatsStrip from "@/components/sections/StatsStrip"
import Testimonials from "@/components/sections/Testimonials"
import Trust from "@/components/sections/Trust"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { PeakFormLogo } from "@/components/ui/BrandLogos"

const nav = [
  { label: "Products", href: "#products" },
  { label: "About", href: "#about" },
  { label: "Results", href: "#results" },
  { label: "Shop", href: "#shop" },
]

const products = [
  { name: "Whey Protein 1kg", price: "R699", category: "Protein", image: `https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&q=80` },
  { name: "Pre-Workout Formula", price: "R449", category: "Performance", image: `https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80` },
  { name: "Omega-3 Capsules", price: "R299", category: "Wellness", image: `https://images.unsplash.com/photo-1550572017-26b2b5ef5c63?w=600&q=80` },
  { name: "Mass Gainer 2kg", price: "R999", category: "Protein", image: `https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80` },
]

const stats = [
  { value: "25K+", label: "Active Users" },
  { value: "4.9★", label: "Reviews" },
  { value: "Zero", label: "Banned Substances" },
  { value: "SA", label: "Made Locally" },
]

const trust = [
  { icon: "shield", title: "Informed Sport Certified", body: "All products are batch-tested and certified free from banned substances." },
  { icon: "award", title: "SAHPRA Compliant", body: "Manufactured in SAHPRA-approved facilities to the highest standards." },
  { icon: "zap", title: "Real Ingredients", body: "No proprietary blends. Every label shows exactly what's inside." },
]

const testimonials = [
  { quote: "PeakForm supplements are the only ones I trust. Clean, effective, and honestly priced.", name: "Kagiso Sithole", designation: "Competitive Athlete", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "I've used their whey for 18 months. Results speak for themselves and I love that it's locally made.", name: "Yusuf Adams", designation: "Bodybuilder", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { quote: "Finally a supplement brand with no nonsense. Just quality products at fair prices.", name: "Tanya van Zyl", designation: "CrossFit Coach", src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
]

export default function ConsumerGoodsA() {
  return (
    <div data-skin="minimal-beauty" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <PreHeader phone="+27 61 234 5678" hours="Mon–Fri: 8am–5pm" announcement="Free shaker with orders over R800 · Use code SHAKE" variant="accent" />
      <Navbar logoEl={<PeakFormLogo />} businessName="PeakForm" nav={nav} ctaText="Shop Now" ctaHref="#shop" transparent={false} hasPreHeader />
      <Hero
        headline="Supplements You Can Actually Trust"
        subheadline="PeakForm makes clean, effective sports nutrition — locally produced, globally certified."
        ctaText="Shop Products"
        ctaSecondaryText="Our Story"
        image={`https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=1400&q=80`}
        variant="split"
        hasPreHeader
      />
      <StatsStrip stats={stats} variant="accent" />
      <Products products={products} title="Our Products" />
      <About
        title="Made in SA. Built for Performance."
        body="PeakForm was started by athletes who were tired of overpriced imports with questionable ingredients. Every product in our range is developed by nutritionists, manufactured locally, and tested by independent labs."
        image={`https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=80`}
        bullets={["Batch-tested and certified clean", "No artificial colours or sweeteners", "Developed by registered dietitians", "Ships nationwide within 2–3 days"]}
        variant="image-left"
      />
      <Testimonials testimonials={testimonials} title="Trusted by Athletes" />
      <Trust items={trust} title="Our Quality Promise" />
      <CTA headline="Fuel Your Best Performance" subtext="Browse our full range of clean, certified supplements." primaryText="Shop Now" whatsapp="+27612345678" variant="accent" />
      <Footer logoEl={<PeakFormLogo />} businessName="PeakForm Nutrition" phone="+27 61 234 5678" email="orders@peakform.co.za" address="Durban, South Africa" whatsapp="+27612345678" nav={nav} />
    </div>
  )
}
