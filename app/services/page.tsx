import type { Metadata } from 'next'
import { CstStudio } from '@/components/cst-studio'

export const metadata: Metadata = {
  title: 'Services | CST Creative Studio',
  description: 'Discover CST Creative Studio services across brand identity, print, digital design and packaging.',
}

export default function ServicesPage() {
  return <CstStudio page="services" />
}
