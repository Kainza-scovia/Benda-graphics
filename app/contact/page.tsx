import type { Metadata } from 'next'
import { CstStudio } from '@/components/cst-studio'

export const metadata: Metadata = {
  title: 'Contact | CST Creative Studio',
  description: 'Tell CST Creative Studio about your project and get in touch.',
}

export default function ContactPage() {
  return <CstStudio page="contact" />
}
