import Hero from '@/components/home/Hero'
import InsightBand from '@/components/home/InsightBand'
import DemoSection from '@/components/home/DemoSection'
import ArchitectureSection from '@/components/home/ArchitectureSection'
import SystemsSection from '@/components/home/SystemsSection'
import SimulationSection from '@/components/home/SimulationSection'
import AgentSection from '@/components/home/AgentSection'
import StakeholderSection from '@/components/home/StakeholderSection'
import MarketSection from '@/components/home/MarketSection'
import WaitlistSection from '@/components/home/WaitlistSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <InsightBand />
      <DemoSection />
      <ArchitectureSection />
      <SystemsSection />
      <SimulationSection />
      <AgentSection />
      <StakeholderSection />
      <MarketSection />
      <WaitlistSection />
    </>
  )
}
