export type Skin = 'editorial' | 'modern-clean' | 'bold-fashion' | 'minimal-beauty' | 'serif-elegant'
export type Industry = 'corporate' | 'lifestyle' | 'services' | 'consumer-goods' | 'retail' | 'agriculture'

export interface SiteData {
  business: {
    name: string
    tagline: string
    industry: Industry
    skin: Skin
    logo: string
    primaryColor: string
    secondaryColor: string
    phone: string
    email: string
    whatsapp: string
    address: string
    hours: string
  }
  social: {
    instagram?: string
    facebook?: string
    linkedin?: string
    twitter?: string
  }
  hero: {
    headline: string
    subheadline: string
    ctaText: string
    ctaSecondaryText?: string
    image: string
    images?: string[]
  }
  stats: { value: string; label: string }[]
  about: {
    title: string
    body: string
    image: string
    bullets: string[]
  }
  services: {
    title: string
    description: string
    icon: string
    image?: string
  }[]
  products?: {
    name: string
    price: string
    image: string
    category: string
  }[]
  testimonials: {
    quote: string
    name: string
    designation: string
    image: string
  }[]
  process?: {
    step: number
    title: string
    description: string
  }[]
  faq?: {
    question: string
    answer: string
  }[]
  gallery?: string[]
  nav: { label: string; href: string }[]
  footer: {
    tagline: string
    links: { label: string; href: string }[]
    copyright: string
  }
}
