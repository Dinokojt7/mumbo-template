import Navbar from "@/components/sections/Navbar"
import Hero from "@/components/sections/Hero"
import Services from "@/components/sections/Services"
import About from "@/components/sections/About"
import Process from "@/components/sections/Process"
import Testimonials from "@/components/sections/Testimonials"
import FAQ from "@/components/sections/FAQ"
import CTA from "@/components/sections/CTA"
import Footer from "@/components/sections/Footer"
import { VantageLogo } from "@/components/ui/BrandLogos"
import { UserSearch, Briefcase, Timer, Globe } from "lucide-react"

const nav = [
  { label: "Home", href: "#" },
  { label: "For Candidates", href: "#candidates" },
  { label: "For Employers", href: "#employers" },
  { label: "Contact", href: "#contact" },
]

const services = [
  { icon: <UserSearch className="h-7 w-7" />, title: "Executive Search", description: "Identifying and attracting C-suite and senior leadership talent across industries." },
  { icon: <Briefcase className="h-7 w-7" />, title: "Permanent Placement", description: "End-to-end permanent recruitment for mid to senior-level positions." },
  { icon: <Timer className="h-7 w-7" />, title: "Contract Staffing", description: "Flexible contract and temporary staffing solutions for project-based needs." },
  { icon: <Globe className="h-7 w-7" />, title: "International Placements", description: "Connecting South African talent with global opportunities and vice versa." },
]

const steps = [
  { step: 1, title: "Brief Us", description: "Tell us about the role, culture, and ideal candidate profile." },
  { step: 2, title: "We Source & Screen", description: "Our consultants search our network and screen candidates rigorously." },
  { step: 3, title: "You Choose", description: "Receive a shortlist of top candidates ready for interviews." },
]

const testimonials = [
  { quote: "Vantage found us a CFO in 3 weeks. We had been trying for months on our own. Remarkable.", name: "Robert Kinnear", designation: "CEO, Kinnear Industries", src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { quote: "My consultant understood what I was looking for in a role and found it. I'm two years in and loving it.", name: "Sasha Okonkwo", designation: "Placed Candidate", src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { quote: "Professional, discreet, and incredibly well-networked. Vantage is our exclusive recruitment partner.", name: "Alan du Toit", designation: "HR Director, MegaCorp SA", src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
]

const faq = [
  { question: "How long does the recruitment process take?", answer: "Typical placements take 2–4 weeks from brief to offer. Executive searches may take 4–8 weeks." },
  { question: "What is your fee structure?", answer: "We work on a contingency or retained basis depending on the role. Contact us for a tailored quote." },
  { question: "Do you guarantee placements?", answer: "Yes. We offer a 3-month replacement guarantee on all permanent placements." },
]

export default function ServicesB() {
  return (
    <div data-skin="serif-elegant" style={{ fontFamily: 'var(--skin-font-body)' }}>
      <Navbar logoEl={<VantageLogo />} businessName="Vantage Talent" nav={nav} ctaText="Partner With Us" ctaHref="#contact" transparent={false} />
      <Hero
        headline="Exceptional People. Exceptional Results."
        subheadline="Vantage Talent connects organisations with the leaders who will shape their future."
        ctaText="Find Talent"
        ctaSecondaryText="Explore Roles"
        image={`https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=1400&q=80`}
        variant="minimal"
      />
      <Services services={services} title="Our Recruitment Services" subtitle="Tailored solutions for every hiring challenge." variant="list" />
      <Process steps={steps} title="Our Placement Process" />
      <About
        title="Built on Relationships. Driven by Results."
        body="Vantage Talent was founded by seasoned recruiters who believed the industry needed a different approach — one built on genuine relationships, deep market knowledge, and an unwavering commitment to fit, not just placement."
        image={`https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?w=900&q=80`}
        bullets={["10+ years in executive recruitment", "Active network of 50,000+ professionals", "Sector specialists in finance, tech, and legal", "100% South African owned"]}
        variant="image-right"
      />
      <Testimonials testimonials={testimonials} title="Placements That Last" />
      <FAQ faq={faq} />
      <CTA headline="Let's Find Your Next Great Hire" subtext="Or your next great role. Either way, we're here." primaryText="Get In Touch" whatsapp="+27721234567" variant="dark" />
      <Footer logoEl={<VantageLogo />} businessName="Vantage Talent" phone="+27 72 123 4567" email="hello@vantagetalent.co.za" address="Cape Town, South Africa" whatsapp="+27721234567" nav={nav} />
    </div>
  )
}
