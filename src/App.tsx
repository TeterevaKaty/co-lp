import { CampaignSegment } from './components/CampaignSegment'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { InfoSections } from './components/InfoSections'
import { KeyVisual } from './components/KeyVisual'
import { PrizesSection } from './components/PrizesSection'
import { ProductsSection } from './components/ProductsSection'

function App() {
  return (
    <div className="min-h-svh overflow-hidden bg-[#3a1918]">
      <Header />
      <main>
        <KeyVisual />
        <Hero />
        <CampaignSegment />
        <PrizesSection />
        <ProductsSection />
        <InfoSections />
      </main>
    </div>
  )
}

export default App
