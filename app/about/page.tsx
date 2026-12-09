import type { Metadata } from 'next'
import { CstStudio } from '@/components/cst-studio'

export const metadata: Metadata = {
  title: 'About | CST Creative Studio',
  description: 'Meet CST, an independent creative studio for thoughtful, heart-led brand design.',
}

export default function AboutPage() {
  return <CstStudio page="about" />
}
