import type { Metadata } from 'next'
import { CstStudio } from '@/components/cst-studio'

export const metadata: Metadata = {
  title: 'Client access | CST Creative Studio',
  description: 'Request access to the CST Creative Studio client portal.',
}

export default function SignInPage() {
  return <CstStudio page="sign-in" />
}
