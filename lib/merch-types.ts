export type MerchProduct = {
  id: number
  name: string
  category: string
  price: number
  description: string
  image: string
  color_images: Record<string, string[]> | null
  color_hex: Record<string, string> | null
}

export type CartItems = Record<string, number>

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price)

export function getColors(product: MerchProduct): string[] {
  return Object.keys(product.color_images ?? {})
}

export function getColorImages(product: MerchProduct, color: string | null): string[] {
  if (!color) return [product.image]
  const imgs = (product.color_images?.[color] ?? []).filter(Boolean)
  return imgs.length ? imgs : [product.image]
}

export function getColorHex(product: MerchProduct, color: string, fallback = '#cccccc'): string {
  return product.color_hex?.[color] ?? fallback
}

export function normalizeProduct(p: any): MerchProduct {
  return {
    ...p,
    color_images: p.color_images ?? {},
    color_hex: p.color_hex ?? {},
  }
}