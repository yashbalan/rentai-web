import type { Metadata } from 'next'
import LandlordsContent from '@/components/pages/LandlordsContent'

export const metadata: Metadata = {
  title: 'For Landlords — RentAI',
  description: 'Every inquiry, scored before you read it. Conversational listing, tenant quality scoring, and market rate intelligence.',
}

export default function ForLandlordsPage() {
  return <LandlordsContent />
}
