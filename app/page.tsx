import { IntroAnimation } from '@/components/IntroAnimation'
import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/sections/Hero'
import { ScrollText } from '@/components/sections/ScrollText'
import { WhyBuilding } from '@/components/sections/WhyBuilding'
import { Features } from '@/components/sections/Features'
import { HowItWorks } from '@/components/sections/HowItWorks'
import { CTA } from '@/components/sections/CTA'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <IntroAnimation>
      <main className="overflow-x-hidden bg-surface">
        <Navigation />

        <Hero />

        <ScrollText />

        <WhyBuilding />

        <Features />

        <HowItWorks />

        <CTA />

        <Footer />
      </main>
    </IntroAnimation>
  )
}
