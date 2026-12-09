import type { Metadata } from 'next'
import { CstStudio } from '@/components/cst-studio'

export const metadata: Metadata = {
  title: 'Order online | CST Creative Studio',
  description: 'Start a custom design order with CST Creative Studio.',
}

export default function OrderOnlinePage() {
  return <CstStudio page="order-online" />
}
