import { PortfolioItem, TeamMember, Service } from '@/types'

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Luxe Commerce Platform',
    category: 'web',
    description: 'A sophisticated e-commerce platform for a luxury fashion brand, featuring seamless user experience and elegant product showcase.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=800&fit=crop',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Headless CMS'],
    year: '2024',
    client: 'Fashion House'
  },
  {
    id: '2',
    title: 'Brand Identity System',
    category: 'branding',
    description: 'Complete brand identity design including logo, typography, color palette, and brand guidelines for a tech startup.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=800&fit=crop',
    tags: ['Logo Design', 'Brand Guidelines', 'Typography', 'Color Theory'],
    year: '2024',
    client: 'TechStart Inc.'
  },
  {
    id: '3',
    title: 'Interactive Data Visualization',
    category: 'motion',
    description: 'Animated data visualization dashboard for financial analytics with smooth transitions and interactive elements.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop',
    tags: ['D3.js', 'React', 'Animation', 'Data Viz'],
    year: '2024',
    client: 'Finance Corp'
  },
  {
    id: '4',
    title: 'Portfolio Website Design',
    category: 'design',
    description: 'Minimalist portfolio website design for a photographer, emphasizing visual storytelling and user engagement.',
    image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&h=800&fit=crop',
    tags: ['UI Design', 'Photography', 'Responsive', 'Grid Layout'],
    year: '2024',
    client: 'Photo Studio'
  },
  {
    id: '5',
    title: 'SaaS Platform UI',
    category: 'web',
    description: 'Modern SaaS platform interface design with clean typography, intuitive navigation, and comprehensive dashboard.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=800&fit=crop',
    tags: ['React', 'Dashboard', 'SaaS', 'UI/UX'],
    year: '2024',
    client: 'Product Company'
  },
  {
    id: '6',
    title: 'Motion Graphics Package',
    category: 'motion',
    description: 'Custom motion graphics package for video content, including logo animations, transitions, and title sequences.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop',
    tags: ['After Effects', 'Logo Animation', 'Video', 'Motion'],
    year: '2024',
    client: 'Media Agency'
  }
]

export const teamMembers: TeamMember[] = [
  {
    name: 'AB Darwesh',
    role: 'Lead Developer',
    bio: 'Full-stack developer with expertise in modern web technologies. Passionate about clean code, performance optimization, and creating seamless digital experiences.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    skills: ['React', 'Next.js', 'TypeScript', 'Node.js', 'AWS', 'Performance Optimization']
  },
  {
    name: 'Ali Khan',
    role: 'Creative Director & Designer',
    bio: 'Visual designer specializing in brand identity, digital interfaces, and motion design. Believes in the power of thoughtful design to tell compelling stories.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    skills: ['Brand Design', 'UI/UX', 'Motion Graphics', 'Figma', 'Adobe Creative Suite', 'Typography']
  }
]

export const services: Service[] = [
  {
    id: 'web',
    title: 'Web Development',
    description: 'Custom web applications built with modern technologies, optimized for performance and scalability.',
    icon: 'Code',
    features: [
      'React & Next.js Development',
      'TypeScript & Modern JavaScript',
      'Performance Optimization',
      'Progressive Web Apps',
      'API Development & Integration',
      'E-commerce Solutions'
    ]
  },
  {
    id: 'design',
    title: 'Design & Branding',
    description: 'Comprehensive brand identity and digital design solutions that tell your story and engage your audience.',
    icon: 'Palette',
    features: [
      'Brand Identity Design',
      'Logo & Visual Systems',
      'Website UI/UX Design',
      'Digital Asset Creation',
      'Brand Guidelines',
      'Print & Digital Marketing'
    ]
  },
  {
    id: 'motion',
    title: 'Motion & Interactive',
    description: 'Dynamic motion graphics and interactive experiences that bring your brand to life through movement and engagement.',
    icon: 'Zap',
    features: [
      'Motion Graphics Design',
      'Interactive Animations',
      'Video Production',
      'User Interface Motion',
      'Landing Page Animations',
      'Brand Animation Packages'
    ]
  }
]