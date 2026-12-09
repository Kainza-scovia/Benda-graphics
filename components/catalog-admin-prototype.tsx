'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState, useEffect, type FormEvent, type ChangeEvent } from 'react'
import { ArrowLeft, ArrowUpRight, Check, PackagePlus, Pencil, Plus, Search, Tag, Trash2, X, UploadCloud, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { type MerchProduct, normalizeProduct } from '@/lib/merch-types'

const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)

// Standard list of colors for the dropdown
const COLOR_PRESETS = [
  { name: 'Black', hex: '#000000' }, { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy Blue', hex: '#000080' }, { name: 'Red', hex: '#FF0000' },
  { name: 'Olive Green', hex: '#808000' }, { name: 'Grey', hex: '#808080' },
  { name: 'Charcoal', hex: '#36454F' }, { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Beige', hex: '#F5F5DC' }, { name: 'Brown', hex: '#8B4513' },
  { name: 'Forest Green', hex: '#228B22' }, { name: 'Burgundy', hex: '#800020' },
  { name: 'Sky Blue', hex: '#87CEEB' }, { name: 'Dusty Pink', hex: '#DCAE96' },
  { name: 'Mustard Yellow', hex: '#FFDB58' }, { name: 'Terracotta', hex: '#E2725B' },
  { name: 'Lavender', hex: '#E6E6FA' }, { name: 'Sand', hex: '#C2B280' }
]

// --- UPLOAD FUNCTION ADDED DIRECTLY HERE ---
async function uploadProductImage(file: File): Promise<string> {
  const fileExt = file.name.split('.').pop()
  const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`
  
  const { error } = await supabase.storage
    .from('product-images')
    .upload(fileName, file)

  if (error) throw new Error(`Upload failed: ${error.message}`)

  const { data: { publicUrl } } = supabase.storage
    .from('product-images')
    .getPublicUrl(fileName)

  return publicUrl
}
// -------------------------------------------

export function CatalogAdminPrototype() {
  const [products, setProducts] = useState<MerchProduct[]>([])
  const [categories, setCategories] = useState<string[]>(['Wearables', 'Print', 'Signage'])
  const [loading, setLoading] = useState(true)

  const [categoryName, setCategoryName] = useState('')
  const [productName, setProductName] = useState('')
  const [productCategory, setProductCategory] = useState(categories[0] ?? '')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  
  // --- MAIN IMAGE UPLOAD STATE ---
  const [mainImageFile, setMainImageFile] = useState<File | null>(null)
  const [mainImagePreview, setMainImagePreview] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  
  // --- COLOR STATE ---
  const [colorOptions, setColorOptions] = useState<{color: string, hex: string, image: string}[]>([])
  const [newColorName, setNewColorName] = useState('Black')
  const [newColorHex, setNewColorHex] = useState('#000000')
  
  const [newColorFile, setNewColorFile] = useState<File | null>(null)
  const [newColorPreview, setNewColorPreview] = useState('')
  
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All categories')
  const [message, setMessage] = useState('')
  const [editingProduct, setEditingProduct] = useState<MerchProduct | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<MerchProduct | null>(null)

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
      if (error) {
        setMessage(`Error: ${error.message}`)
      } else if (data) {
        setProducts(data.map(normalizeProduct))
        const uniqueCats = Array.from(new Set(data.map((p: any) => p.category)))
        setCategories(uniqueCats.length > 0 ? uniqueCats : ['Wearables', 'Print', 'Signage'])
      }
      setLoading(false)
    }
    fetchData()
  }, [])

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase()
    return products.filter((product) => (filter === 'All categories' || product.category === filter)
      && (!query || `${product.name} ${product.category}`.toLowerCase().includes(query)))
  }, [filter, products, search])

  async function addProductToDB(product: any) {
    const { data, error } = await supabase.from('products').insert([product]).select()
    if (error) return setMessage(`Error: ${error.message}`)
    if (data) {
      setProducts([normalizeProduct(data[0]), ...products])
      setMessage(`${product.name} added!`)
    }
  }

  async function updateProductInDB(id: number, updatedProduct: any) {
    const { data, error } = await supabase.from('products').update(updatedProduct).eq('id', id).select()
    if (error) return setMessage(`Error: ${error.message}`)
    if (data) {
      setProducts(products.map(p => p.id === id ? normalizeProduct(data[0]) : p))
      setMessage(`${updatedProduct.name} updated!`)
    }
  }

  async function deleteProductFromDB(id: number) {
    const { error } = await supabase.from('products').delete().eq('id', id)
    if (error) return setMessage(`Error: ${error.message}`)
    setProducts(products.filter(p => p.id !== id))
    setMessage('Product deleted.')
  }

  function handleMainImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setMainImageFile(file)
      setMainImagePreview(URL.createObjectURL(file))
    }
  }

  function handleNewColorImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) {
      setNewColorFile(file)
      setNewColorPreview(URL.createObjectURL(file))
    }
  }

  async function handleAddColor() {
    if (!newColorName || (!newColorPreview && !newColorFile)) return
    
    let finalImageUrl = newColorPreview

    // If a file was selected, upload it now
    if (newColorFile) {
      try {
        setIsUploading(true)
        finalImageUrl = await uploadProductImage(newColorFile)
      } catch (err: any) {
        setMessage(err.message)
        setIsUploading(false)
        return
      }
      setIsUploading(false)
    }

    setColorOptions([...colorOptions, { color: newColorName, hex: newColorHex, image: finalImageUrl }])
    
    // Reset the color inputs
    setNewColorFile(null)
    setNewColorPreview('')
    setNewColorName('Black')
    setNewColorHex('#000000')
  }

  function startEditing(product: MerchProduct) {
    setEditingProduct(product)
    setProductName(product.name)
    setProductCategory(product.category)
    setPrice(String(product.price))
    setDescription(product.description)
    setMainImagePreview(product.image) // Show existing image
    
    const existingColors = product.color_images ? Object.keys(product.color_images) : []
    const colorArray = existingColors.map(color => ({
      color,
      hex: product.color_hex?.[color] || '#111111',
      image: product.color_images?.[color]?.[0] || ''
    }))
    setColorOptions(colorArray)
  }

  function cancelEditing() {
    setEditingProduct(null)
    setProductName('')
    setPrice('')
    setDescription('')
    setProductCategory(categories[0] ?? '')
    setMainImageFile(null)
    setMainImagePreview('')
    setColorOptions([])
    setNewColorFile(null)
    setNewColorPreview('')
  }

  async function handleProductSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const numericPrice = Number(price)
    if (!productName.trim() || !productCategory || !Number.isFinite(numericPrice) || numericPrice <= 0) return
    
    setIsUploading(true)

    // 1. Upload main image if a new file was selected
    let finalMainImage = mainImagePreview
    if (mainImageFile) {
      try {
        finalMainImage = await uploadProductImage(mainImageFile)
      } catch (err: any) {
        setMessage(err.message)
        setIsUploading(false)
        return
      }
    }

    // 2. Prepare the JSON for DB
    const colorImagesJson: Record<string, string[]> = {}
    const colorHexJson: Record<string, string> = {}
    
    colorOptions.forEach(opt => {
      if (opt.color && opt.image) {
        colorImagesJson[opt.color] = [opt.image]
        colorHexJson[opt.color] = opt.hex
      }
    })
    
    const productData = { 
      name: productName.trim(), 
      category: productCategory, 
      price: numericPrice, 
      description: description.trim(), 
      image: finalMainImage || '/placeholder.jpg',
      color_images: colorImagesJson,
      color_hex: colorHexJson
    }
    
    // 3. Save to DB
    if (editingProduct) {
      await updateProductInDB(editingProduct.id, productData)
      setEditingProduct(null)
    } else {
      await addProductToDB(productData)
    }
    
    setIsUploading(false)
    cancelEditing()
  }

  function confirmDelete() {
    if (!deletingProduct) return
    deleteProductFromDB(deletingProduct.id)
    setDeletingProduct(null)
    if (editingProduct?.id === deletingProduct.id) cancelEditing()
  }

  return (
    <main className="catalog-admin">
      <header className="admin-topbar">
        <Link className="admin-back-link" href="/shop"><ArrowLeft aria-hidden="true" /> <span>Back to shop</span></Link>
        <span className="admin-brand">BENDA <span>GRAPHICS</span></span>
        <span className="admin-prototype-badge"><span aria-hidden="true" /> Database Connected</span>
      </header>

      <div className="admin-main">
        <div className="admin-page-heading">
          <div>
            <p className="admin-eyebrow">CATALOG WORKSPACE</p>
            <h1>Products</h1>
            <p className="admin-intro">Add products and organize your shop into categories.</p>
          </div>
          <div className="admin-count"><strong>{products.length}</strong><span>products</span></div>
        </div>

        {message && <p className="admin-feedback" role="status"><Check aria-hidden="true" /> {message}</p>}

        <div className="admin-tools-grid">
          <section className="admin-panel admin-product-panel" aria-labelledby="add-product-title">
            <div className="admin-panel-heading">
              <span className="admin-panel-icon"><PackagePlus aria-hidden="true" /></span>
              <div><h2 id="add-product-title">{editingProduct ? 'Edit product' : 'Add a product'}</h2><p>{editingProduct ? 'Update the details shown in your shop.' : 'Give your next item a place in the shop.'}</p></div>
            </div>
            
            <form className="admin-form" onSubmit={handleProductSubmit}>
              <label className="admin-field admin-field-full" htmlFor="product-name">
                <span>Product name</span>
                <input id="product-name" value={productName} onChange={(event) => setProductName(event.target.value)} placeholder="e.g. Studio tote bag" maxLength={80} required />
              </label>
              
              <div className="admin-form-row">
                <label className="admin-field">
                  <span>Category</span>
                  <select value={productCategory} onChange={(event) => setProductCategory(event.target.value)} required>
                    {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                  </select>
                </label>
                <label className="admin-field">
                  <span>Price (USD)</span>
                  <input type="number" min="0.01" step="0.01" inputMode="decimal" value={price} onChange={(event) => setPrice(event.target.value)} placeholder="0.00" required />
                </label>
              </div>
              
              <label className="admin-field admin-field-full">
                <span>Description <small>Optional</small></span>
                <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="A short description for your shop" rows={3} maxLength={240} />
              </label>
              
              {/* MAIN IMAGE UPLOAD */}
              <div className="admin-field admin-field-full">
                <span>Main Image</span>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '6px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#f4f4f4', padding: '10px 16px', borderRadius: '6px', cursor: 'pointer', border: '1px solid #ddd', fontSize: '13px', fontWeight: 500 }}>
                    <UploadCloud size={16} /> Choose Image
                    <input type="file" accept="image/*" onChange={handleMainImageChange} style={{ display: 'none' }} />
                  </label>
                  {mainImagePreview && (
                    <div style={{ position: 'relative', width: '48px', height: '48px', borderRadius: '6px', overflow: 'hidden', border: '1px solid #ddd' }}>
                      <img src={mainImagePreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  )}
                </div>
              </div>

              {/* --- CUSTOMIZED COLOR SECTION --- */}
              <div className="admin-field admin-field-full" style={{ marginTop: '16px', padding: '16px', border: '1px solid #e5e5e5', borderRadius: '8px', backgroundColor: '#fafafa' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontWeight: 600, fontSize: '14px' }}>Color Listings</span>
                  <span style={{ fontSize: '12px', color: '#666' }}>{colorOptions.length} added</span>
                </div>

                {/* Custom Display of Added Colors */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                  {colorOptions.length === 0 && <p style={{ fontSize: '12px', color: '#888', fontStyle: 'italic' }}>No colors added yet.</p>}
                  
                  {colorOptions.map((opt, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#fff', padding: '8px 12px', borderRadius: '6px', border: '1px solid #e5e5e5' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: opt.hex, border: '1px solid #ccc', flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '13px', fontWeight: 500, margin: 0, color: '#111' }}>{opt.color}</p>
                      </div>
                      <div style={{ position: 'relative', width: '32px', height: '32px', borderRadius: '4px', overflow: 'hidden', border: '1px solid #eee' }}>
                        <img src={opt.image} alt={opt.color} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <button type="button" onClick={() => setColorOptions(colorOptions.filter((_, i) => i !== idx))} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add New Color Form */}
                <div style={{ borderTop: '1px dashed #ccc', paddingTop: '16px' }}>
                  <p style={{ fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>Add a new color</p>
                  
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                    <select 
                      value={newColorName} 
                      onChange={(e) => {
                        const selected = e.target.value
                        setNewColorName(selected)
                        const preset = COLOR_PRESETS.find(c => c.name === selected)
                        if (preset) setNewColorHex(preset.hex)
                      }}
                      style={{ flex: 1, padding: '8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '13px', backgroundColor: '#fff' }}
                    >
                      {COLOR_PRESETS.map((c) => (
                        <option key={c.name} value={c.name}>{c.name}</option>
                      ))}
                    </select>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#fff', border: '1px solid #ccc', padding: '4px', borderRadius: '4px' }}>
                      <input 
                        type="color" 
                        value={newColorHex} 
                        onChange={(e) => setNewColorHex(e.target.value)} 
                        style={{ width: '24px', height: '24px', padding: 0, border: 'none', cursor: 'pointer' }} 
                      />
                      <span style={{ fontSize: '11px', color: '#666', width: '50px' }}>{newColorHex}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {/* File Upload for Color */}
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', border: '1px solid #ccc', fontSize: '12px', fontWeight: 500, flex: 1 }}>
                      {newColorPreview ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '24px', height: '24px', borderRadius: '4px', overflow: 'hidden', border: '1px solid #ddd' }}>
                            <img src={newColorPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                          <span>Change Image</span>
                        </div>
                      ) : (
                        <>
                          <UploadCloud size={16} /> Choose Image
                        </>
                      )}
                      <input type="file" accept="image/*" onChange={handleNewColorImageChange} style={{ display: 'none' }} />
                    </label>

                    <button 
                      type="button" 
                      onClick={handleAddColor}
                      disabled={isUploading || !newColorPreview}
                      style={{ background: '#111', color: '#fff', padding: '8px 16px', border: 'none', cursor: isUploading || !newColorPreview ? 'not-allowed' : 'pointer', borderRadius: '4px', fontSize: '13px', fontWeight: 500, whiteSpace: 'nowrap', opacity: isUploading || !newColorPreview ? 0.5 : 1 }}
                    >
                      {isUploading ? <Loader2 size={16} className="animate-spin" /> : 'Add Color'}
                    </button>
                  </div>
                </div>
              </div>
              {/* --- END CUSTOMIZED COLOR SECTION --- */}

              <div className="admin-product-form-actions" style={{ marginTop: '16px' }}>
                <button className="admin-primary-button" type="submit" disabled={isUploading}>
                  {isUploading ? <Loader2 size={16} className="animate-spin" /> : <Plus aria-hidden="true" />} 
                  {editingProduct ? 'Save changes' : 'Add product'}
                </button>
                {editingProduct && <button className="admin-secondary-button" type="button" onClick={cancelEditing}><X aria-hidden="true" /> Cancel</button>}
              </div>
            </form>
          </section>

          <section className="admin-panel admin-category-panel" aria-labelledby="manage-categories-title">
            <div className="admin-panel-heading">
              <span className="admin-panel-icon"><Tag aria-hidden="true" /></span>
              <div><h2 id="manage-categories-title">Categories</h2><p>Keep products easy to browse.</p></div>
            </div>
            <form className="admin-category-form" onSubmit={(e) => {
              e.preventDefault()
              const clean = categoryName.trim()
              if (clean && !categories.includes(clean)) {
                setCategories([...categories, clean])
                setCategoryName('')
              }
            }}>
              <label className="admin-field admin-field-full">
                <span>New category</span>
                <div className="admin-input-action">
                  <input value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="e.g. Home goods" maxLength={40} required />
                  <button className="admin-icon-button" type="submit" aria-label="Add category"><Plus aria-hidden="true" /></button>
                </div>
              </label>
            </form>
            <div className="admin-category-list" aria-label="Available categories">
              {categories.map((category) => {
                const count = products.filter((product) => product.category === category).length
                return <button key={category} type="button" className={filter === category ? 'is-active' : ''} onClick={() => setFilter(filter === category ? 'All categories' : category)}><span>{category}</span><span>{count}</span></button>
              })}
            </div>
          </section>
        </div>

        <section className="admin-inventory" aria-labelledby="inventory-title">
          <div className="admin-inventory-heading">
            <div><p className="admin-eyebrow">YOUR SHOP</p><h2 id="inventory-title">Product catalog <span>{filteredProducts.length}</span></h2></div>
            <label className="admin-search"><Search aria-hidden="true" /><span className="sr-only">Search products</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search products" /></label>
          </div>
          <div className="admin-product-list">
            {filteredProducts.map((product) => (
              <article className="admin-product-row" key={product.id}>
                <div className="admin-product-thumb"><Image src={product.image} alt="" fill sizes="52px" style={{ objectFit: 'cover' }} /></div>
                <div className="admin-product-details"><h3>{product.name}</h3><span>{product.category}</span></div>
                <strong className="admin-product-price">{money(product.price)}</strong>
                <div className="admin-row-actions">
                  <button className="admin-row-action" type="button" onClick={() => startEditing(product)} aria-label={`Edit ${product.name}`}><Pencil aria-hidden="true" /><span>Edit</span></button>
                  <button className="admin-row-action admin-delete-action" type="button" onClick={() => { setDeletingProduct(product); setEditingProduct(null) }} aria-label={`Delete ${product.name}`}><Trash2 aria-hidden="true" /><span>Delete</span></button>
                </div>
              </article>
            ))}
            {!filteredProducts.length && <p className="admin-no-results">No products match this view yet.</p>}
          </div>
          {deletingProduct && <div className="admin-delete-confirm" role="alertdialog">
            <div><strong>Delete {deletingProduct.name}?</strong><p>This permanently removes the product from your database.</p></div>
            <div className="admin-delete-actions"><button type="button" className="admin-secondary-button" onClick={() => setDeletingProduct(null)}>Cancel</button><button type="button" className="admin-confirm-delete" onClick={confirmDelete}>Delete product</button></div>
          </div>}
        </section>

        <footer className="admin-footer"><span>Connected to Supabase Database</span><Link href="/shop">View storefront <ArrowUpRight aria-hidden="true" /></Link></footer>
      </div>
    </main>
  )
}