'use client'

import { ProductModal } from '@/components/product-modal'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { ArrowUpRight, Heart, Minus, Plus, ShoppingBag } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import {
  formatPrice,
  normalizeProduct,
  type CartItems,
  type MerchProduct,
} from '@/lib/merch-types'

export type { CartItems }

type CstMerchShopProps = {
  favoriteIds: string[]
  favoritesOnly: boolean
  onToggleFavorite: (id: string) => void
  onShowAllProducts: () => void
  onAddToCart: (id: string, color?: string) => void
}

export function CstMerchShop({ favoriteIds, favoritesOnly, onToggleFavorite, onShowAllProducts, onAddToCart }: CstMerchShopProps) {
  const [products, setProducts] = useState<MerchProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All products')
  const [selectedProduct, setSelectedProduct] = useState<MerchProduct | null>(null)
  
  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
      if (error) console.error("Error fetching products:", error)
      else if (data) setProducts(data.map(normalizeProduct))
      setLoading(false)
    }
    fetchProducts()
  }, [])

  const categories = ['All products', ...Array.from(new Set(products.map((product) => product.category)))]

  const visibleProducts = products.filter((product) => favoritesOnly
    ? favoriteIds.includes(String(product.id))
    : selectedCategory === 'All products' || product.category === selectedCategory)

  return (
    <section className="merch-section" id="merch-products" aria-labelledby="merch-heading">
      <div className="merch-heading">
        <div>
          <p className="eyebrow">THE GOOD STUFF, WITH YOUR NAME ON IT</p>
          <h2 id="merch-heading">Products worth a <em>look.</em></h2>
        </div>
        <p>Branded pieces for your studio, your storefront, and everywhere your next big idea takes you.</p>
      </div>

      {favoritesOnly ? (
        <div className="merch-filter-status">
          <span>{favoriteIds.length ? `Showing ${favoriteIds.length} saved ${favoriteIds.length === 1 ? 'product' : 'products'}` : 'No saved products yet'}</span>
          <button type="button" onClick={onShowAllProducts}>Show all products</button>
        </div>
      ) : (
        <div className="merch-category-list" role="group" aria-label="Filter products by category">
          {categories.map((category) => <button className={selectedCategory === category ? 'active' : ''} type="button" key={category} onClick={() => setSelectedCategory(category)}>{category}</button>)}
        </div>
      )}

      {loading ? (
        <div className="merch-empty-state"><p>Loading products from database...</p></div>
      ) : visibleProducts.length ? (
        <div className="merch-grid">
          {visibleProducts.map((product) => {
            const isFavorite = favoriteIds.includes(String(product.id))
            return (
              <article className="merch-card" key={product.id} onClick={() => setSelectedProduct(product)} style={{ cursor: 'pointer' }}>
                <div className="merch-image">
                  <Image src={product.image} alt={`${product.name} mockup`} fill sizes="(max-width: 520px) 42vw, 22vw" style={{ objectFit: 'cover' }} />
                  <span className="merch-category-tag">{product.category}</span>
                  <button className={`merch-favorite${isFavorite ? ' is-favorite' : ''}`} type="button" onClick={(e) => { e.stopPropagation(); onToggleFavorite(String(product.id)) }}>
                    <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                  </button>
                </div>
                <div className="merch-card-copy">
                  <div className="merch-card-topline"><h3>{product.name}</h3><span>{formatPrice(product.price)}</span></div>
                  <p>{product.description}</p>
                  <button className="merch-add-button" type="button" onClick={(e) => { e.stopPropagation(); setSelectedProduct(product) }}>
                    <ShoppingBag size={14} /> Choose options
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="merch-empty-state"><Heart size={20} /><p>Your saved shelf is ready. Tap a heart on a product to add it here.</p></div>
      )}
      <p className="merch-disclaimer">Live catalog · Prices shown in USD · Product availability and checkout are not connected.</p>

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
        onToggleFavorite={onToggleFavorite}
        isFavorite={selectedProduct ? favoriteIds.includes(String(selectedProduct.id)) : false}
      />
    </section>
  )
}

// --- CART PANEL ---
type CstCartPanelProps = {
  cartItems: CartItems
  isOpen: boolean
  onClose: () => void
  onChangeQuantity: (id: string, quantity: number) => void
}

export function CstCartPanel({ cartItems, isOpen, onClose, onChangeQuantity }: CstCartPanelProps) {
  const [products, setProducts] = useState<MerchProduct[]>([])
  
  useEffect(() => {
    async function fetchProducts() {
      const { data } = await supabase.from('products').select('*')
      if (data) setProducts(data.map(normalizeProduct))
    }
    fetchProducts()
  }, [isOpen])

  if (!isOpen) return null
  
  const items = products.filter((product) => (cartItems[String(product.id)] ?? 0) > 0)
  const subtotal = items.reduce((total, product) => total + product.price * cartItems[String(product.id)], 0)

  return (
    <aside className="prototype-cart" id="prototype-cart">
      <div className="prototype-cart-heading">
        <div>
          <p className="eyebrow">YOUR PICKS</p>
          <h2>Shopping bag</h2>
        </div>
        <button type="button" className="cart-close" onClick={onClose}>×</button>
      </div>
      
      {items.length ? (
        <>
          <ul className="prototype-cart-list">
            {items.map((product) => (
              <li key={product.id} className="prototype-cart-item">
                <Image src={product.image} alt="" width={68} height={68} style={{ objectFit: 'cover' }} />
                <div className="prototype-cart-item-copy">
                  <h3>{product.name}</h3>
                  <span>{formatPrice(product.price)}</span>
                  <div className="cart-quantity">
                    <button type="button" onClick={() => onChangeQuantity(String(product.id), cartItems[String(product.id)] - 1)}><Minus size={13} /></button>
                    <span>{cartItems[String(product.id)]}</span>
                    <button type="button" onClick={() => onChangeQuantity(String(product.id), cartItems[String(product.id)] + 1)}><Plus size={13} /></button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="prototype-cart-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        </>
      ) : (
        <div className="prototype-cart-empty">
          <ShoppingBag size={24} />
          <p>Your bag is waiting for something good.</p>
          <button type="button" onClick={onClose}>Keep looking <ArrowUpRight size={14} /></button>
        </div>
      )}
    </aside>
  )
}