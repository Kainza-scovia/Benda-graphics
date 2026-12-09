import type { Metadata } from 'next'
import { CstStudio } from '@/components/cst-studio'

export const metadata: Metadata = {
  title: 'Social | CST Creative Studio',
  description: 'Explore selected brand, print and social design projects by CST Creative Studio.',
}

export default function SocialPage() {
  return <CstStudio page="social" />
}
