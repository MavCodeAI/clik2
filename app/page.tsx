import AdvancedHeader from '@/components/advanced-header'
import AdvancedHeroSection from '@/components/advanced-hero'
import AboutSection from '@/components/sections/AboutSection'
import ServicesSection from '@/components/sections/ServicesSection'
import PortfolioSection from '@/components/sections/PortfolioSection'
import PhilosophySection from '@/components/sections/PhilosophySection'
import ContactSection from '@/components/sections/ContactSection'

export default function Home() {
  return (
    <>
      <AdvancedHeader />
      <main>
        <AdvancedHeroSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <PhilosophySection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 border-t border-neutral-800" role="contentinfo">
        <div className="container-clikxo py-xl">
          <div className="text-center text-neutral-400">
            <p>&copy; 2024 ClikXo. Crafting digital excellence.</p>
          </div>
        </div>
      </footer>
    </>
  )
}