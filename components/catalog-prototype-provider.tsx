'use client'

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { starterCatalog, starterCategories, type CatalogProduct } from '@/lib/catalog-prototype'

type CatalogContextValue = {
  products: CatalogProduct[]
  categories: string[]
  addProduct: (product: Omit<CatalogProduct, 'id'>) => void
  updateProduct: (id: string, product: Omit<CatalogProduct, 'id'>) => void
  deleteProduct: (id: string) => void
  addCategory: (category: string) => boolean
}

const CatalogContext = createContext<CatalogContextValue | null>(null)

export function CatalogPrototypeProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(starterCatalog)
  const [categories, setCategories] = useState(starterCategories)

  const value = useMemo<CatalogContextValue>(() => ({
    products,
    categories,
    addProduct: (product) => setProducts((current) => [
      { ...product, id: `prototype-${crypto.randomUUID()}` },
      ...current,
    ]),
    updateProduct: (id, product) => setProducts((current) => current.map((item) => item.id === id ? { ...product, id } : item)),
    deleteProduct: (id) => setProducts((current) => current.filter((item) => item.id !== id)),
    addCategory: (category) => {
      const cleanCategory = category.trim()
      if (!cleanCategory || categories.some((existing) => existing.toLowerCase() === cleanCategory.toLowerCase())) return false
      setCategories((current) => [...current, cleanCategory])
      return true
    },
  }), [products, categories])

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalogPrototype() {
  const context = useContext(CatalogContext)
  if (!context) throw new Error('useCatalogPrototype must be used within CatalogPrototypeProvider')
  return context
}
