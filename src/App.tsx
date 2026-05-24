import { useReveal } from './hooks/useReveal'
import SiteHeader from './components/SiteHeader'
import HeroSection from './components/HeroSection'
import ProductsSection from './components/ProductsSection'
import StorySection from './components/StorySection'
import ProcessSection from './components/ProcessSection'
import SourcingSection from './components/SourcingSection'
import PackagingSection from './components/PackagingSection'
import LogisticsSection from './components/LogisticsSection'
import CtaSection from './components/CtaSection'
import SiteFooter from './components/SiteFooter'

function App() {
  useReveal()

  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ProductsSection />
        <StorySection />
        <ProcessSection />
        <SourcingSection />
        <PackagingSection />
        <LogisticsSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}

export default App
