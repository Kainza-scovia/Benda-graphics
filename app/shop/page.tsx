import type { Metadata } from 'next'
import { CstStudio } from '@/components/cst-studio'

export const metadata: Metadata = {
  title: 'Shop | CST Creative Studio',
  description: 'Explore made-to-order brand identity, print, digital and packaging services from CST Creative Studio.',
}

export default function ShopPage() {
  return <CstStudio page="shop" />
}
