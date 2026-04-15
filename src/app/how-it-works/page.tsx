import type { Metadata } from 'next'
import HowItWorksContent from '@/components/pages/HowItWorksContent'

export const metadata: Metadata = {
  title: 'How It Works — RentAI',
  description: 'From first thought to signed deal. Everything a broker does, in one conversation.',
}

export default function HowItWorksPage() {
  return <HowItWorksContent />
}
