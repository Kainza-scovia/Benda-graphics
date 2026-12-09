'use client'

import Image from 'next/image'
import { X, Heart, ShoppingBag, Minus, Plus } from 'lucide-react'
import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '@/lib/supabase'
import { getColors, getColorImages, getColorHex, normalizeProduct, type MerchProduct } from '@/lib/merch-types'

type ProductModalProps = {
  product: MerchProduct | null
  onClose: () => void
  onAddToCart: (id: string, color?: string) => void
  onToggleFavorite: (id: string) => void
  isFavorite: boolean
}

export function ProductModal({ product, onClose, onAddToCart, onToggleFavorite, isFavorite }: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [activeImage, setActiveImage] = useState<string>('')
  const [relatedProducts, setRelatedProducts] = useState<MerchProduct[]>([])
  const [quantity, setQuantity] = useState(1)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (!product) return
    const colors = getColors(product)
    const firstColor = colors[0] ?? null
    setSelectedColor(firstColor)
    setActiveImage(getColorImages(product, firstColor)[0] ?? product.image)
    setQuantity(1)

    async function fetchRelated() {
      const { data } = await supabase.from('products').select('*').eq('category', product?.category).neq('id', product?.id).limit(3)
      if (data) setRelatedProducts(data.map(normalizeProduct))
    }
    fetchRelated()
  }, [product])

  if (!product || !mounted) return null

  const colors = getColors(product)

  const handleColorChange = (color: string) => {
    setSelectedColor(color)
    setActiveImage(getColorImages(product, color)[0] ?? product.image)
  }

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X size={24} /></button>
        
        <div className="modal-grid">
          
          {/* LEFT: Image Gallery */}
          <div className="modal-gallery-wrapper">
            <div className="modal-image-wrapper">
              {(activeImage || product.image) && (
                <Image 
                  src={activeImage || product.image} 
                  alt={product.name} 
                  fill 
                  style={{ objectFit: 'cover' }} 
                />
              )}
            </div>
          </div>

          {/* RIGHT: Details */}
          <div className="modal-details">
            <span className="modal-category">{product.category}</span>
            <h2 className="modal-title">{product.name}</h2>
            <p className="modal-price">${product.price.toFixed(2)}</p>
            <p className="modal-description">{product.description}</p>

            {colors.length > 0 && (
              <div className="modal-colors">
                <span className="modal-label">Color: {selectedColor}</span>
                <div className="color-swatches">
                  {colors.map((color) => (
                    <button
                      key={color}
                      className={`color-swatch ${selectedColor === color ? 'active' : ''}`}
                      style={{ backgroundColor: getColorHex(product, color) }}
                      onClick={() => handleColorChange(color)}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="modal-actions">
              <div className="quantity-selector">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
              </div>
              <button className="modal-add-btn" onClick={() => onAddToCart(String(product.id), selectedColor || undefined)}>
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button className={`modal-fav-btn ${isFavorite ? 'active' : ''}`} onClick={() => onToggleFavorite(String(product.id))}>
                <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div className="modal-related">
            <h3>You might also like</h3>
            <div className="related-grid">
              {relatedProducts.map((p) => (
                <div key={p.id} className="related-card" onClick={() => { onClose(); setTimeout(() => document.getElementById(`product-${p.id}`)?.click(), 100) }}>
                  <div className="related-image">
                    {p.image && (
                      <Image src={p.image} alt={p.name} fill style={{ objectFit: 'cover' }} />
                    )}
                  </div>
                  <p className="related-name">{p.name}</p>
                  <p className="related-price">${p.price.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}