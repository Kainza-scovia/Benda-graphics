import type { Metadata } from 'next'
import { CatalogAdminPrototype } from '@/components/catalog-admin-prototype'

export const metadata: Metadata = {
  title: 'Catalog Admin Prototype | Benda Graphics',
  description: 'Prototype workspace for managing products and categories in the Benda Graphics shop.',
}

export default function AdminPage() {
  return <CatalogAdminPrototype />
}
