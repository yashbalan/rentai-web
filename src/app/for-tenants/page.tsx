import type { Metadata } from 'next'
import TenantsContent from '@/components/pages/TenantsContent'

export const metadata: Metadata = {
  title: 'For Tenants — RentAI',
  description: 'Walk in knowing more than the broker. Fair value analysis, landlord behavioural profiles, and autonomous negotiation.',
}

export default function ForTenantsPage() {
  return <TenantsContent />
}
