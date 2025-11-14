# ClikXo Portfolio Website

A sophisticated Next.js portfolio website for ClikXo digital agency, inspired by the design philosophy of 84.Paris. Built with modern technologies and designed with precision and elegance.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14, TypeScript, Tailwind CSS, Framer Motion
- **Dark Mode First**: Sophisticated dark theme with gold accents
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Smooth Animations**: Framer Motion powered interactions and transitions
- **Performance Optimized**: Next.js Image optimization and code splitting
- **Accessibility**: WCAG compliant design with proper contrast ratios
- **SEO Ready**: Optimized meta tags and semantic HTML structure

## 🎨 Design System

### Color Palette
- **Primary**: Muted Gold (#C19D60) - CTAs, links, accents
- **Background**: OLED Black (#000000) - Primary background
- **Surface**: Dark Greys - Cards, components, forms
- **Text**: High contrast whites - Primary content
- **Success/Error**: Semantic colors for feedback

### Typography
- **Headers**: Cormorant Garamond (Serif) - Elegant, editorial feel
- **Body**: Inter (Sans-serif) - Modern, highly readable
- **Responsive scaling**: Fluid typography across devices

### Spacing & Layout
- **8px Grid System**: Consistent spacing throughout
- **Editorial Width**: Max 1280px for focused reading experience
- **Generous whitespace**: Luxury feel with breathing room

## 📁 Project Structure

```
clikxo-portfolio/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with fonts and metadata
│   └── page.tsx             # Main portfolio page
├── components/
│   └── sections/            # Page sections
│       ├── HeroSection.tsx  # Hero with mission statement
│       ├── AboutSection.tsx # Team and company info
│       ├── ServicesSection.tsx # Three departments
│       ├── PortfolioSection.tsx # Filterable work gallery
│       ├── PhilosophySection.tsx # Company values
│       └── ContactSection.tsx   # Contact form and info
├── data/
│   └── sampleData.ts        # Portfolio items and team data
├── lib/
│   └── utils.ts             # Utility functions and animations
├── types/
│   └── index.ts             # TypeScript type definitions
├── public/                  # Static assets (to be added)
└── package.json            # Dependencies and scripts
```

## 🛠️ Development

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd clikxo-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm run start
```

## 🎯 Sections Overview

### 1. Hero Section
- Full-screen impact with mission statement
- Animated scroll indicator
- Smooth scroll to next section
- Responsive typography scaling

### 2. About Section
- Company mission and vision
- Team member profiles with skills
- Core values presentation
- Interactive hover effects

### 3. Services Section
- Three specialized departments:
  - **Web Development**: Technical solutions
  - **Design & Branding**: Visual identity
  - **Motion & Interactive**: Dynamic experiences
- Process overview with timeline
- Hover animations and interactions

### 4. Portfolio Section
- Filterable work gallery (All, Web, Design, Branding, Motion)
- Lightbox modal for project details
- Responsive grid layout
- Smooth filtering animations
- Project metadata and tags

### 5. Philosophy Section
- Company principles and values
- Statistics and achievements
- Testimonial quote
- Call-to-action sections

### 6. Contact Section
- Functional contact form
- Multiple contact methods
- Social media links
- Company information
- Form validation and status feedback

## 🎨 Customization

### Adding Portfolio Items
Edit `data/sampleData.ts` and add new items to the `portfolioItems` array:

```typescript
{
  id: 'unique-id',
  title: 'Project Name',
  category: 'web' | 'design' | 'branding' | 'motion',
  description: 'Project description...',
  image: 'https://your-image-url.com/image.jpg',
  tags: ['Tech1', 'Tech2'],
  year: '2024',
  client: 'Client Name'
}
```

### Updating Team Members
Modify the `teamMembers` array in `data/sampleData.ts`.

### Customizing Colors
Update the color system in `tailwind.config.js` under the `colors` section.

### Adding Animations
Extend the animation utilities in `lib/utils.ts` and use Framer Motion variants throughout components.

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

Key responsive features:
- Fluid typography scaling
- Grid layout adaptations
- Touch-friendly interaction areas
- Optimized mobile navigation

## ⚡ Performance

- **Next.js Image Optimization**: Automatic WebP conversion and responsive images
- **Code Splitting**: Automatic route-based splitting
- **Tree Shaking**: Unused code elimination
- **Critical CSS**: Inline critical styles
- **Lazy Loading**: Images and components load on demand

## 🌐 SEO & Accessibility

- Semantic HTML structure
- Meta tags optimization
- Alt text for all images
- WCAG AA/AAA contrast compliance
- Keyboard navigation support
- Screen reader compatibility

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on push

### Other Platforms
The site can be deployed to any platform supporting Node.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

## 📝 License

This project is proprietary software owned by ClikXo. All rights reserved.

## 🤝 Contributing

This is a private project. For inquiries about collaboration or licensing, please contact the ClikXo team.

---

**Built with ❤️ by the ClikXo Team**