export interface PortfolioItem {
  id: string
  title: string
  category: 'web' | 'design' | 'branding' | 'motion'
  description: string
  image: string
  tags: string[]
  year: string
  client?: string
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  image: string
  skills: string[]
}

export interface Service {
  id: string
  title: string
  description: string
  icon: string
  features: string[]
}

export interface ContactForm {
  name: string
  email: string
  projectDescription: string
}