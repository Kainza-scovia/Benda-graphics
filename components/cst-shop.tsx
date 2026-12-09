'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

const productCategories = [
  {
    id: 'brand-identity',
    name: 'Brand identity',
    description: 'Build a thoughtful visual system from the first sketch to a polished brand guide.',
    image: '/products/brand-identity-kit.png',
    products: [
      { title: 'Brand Identity Starter Kit', description: 'A flexible brand board with logo layouts, color swatches, type pairings, and a launch checklist.' },
      { title: 'Mini Brand Guidelines', description: 'A client-ready guide for showing how a visual identity works across real touchpoints.' },
    ],
  },
  {
    id: 'social-media',
    name: 'Social media',
    description: 'Create a consistent, polished presence with adaptable post and story layouts.',
    image: '/products/social-template-kit.png',
    products: [
      { title: 'Social Launch Template Pack', description: 'Editable post, story, carousel, and announcement layouts for a brand launch.' },
      { title: 'Monthly Content Planner', description: 'A reusable planning board for content pillars, campaign ideas, and publishing dates.' },
    ],
  },
  {
    id: 'print-editorial',
    name: 'Print & editorial',
    description: 'Give print projects a considered foundation with practical, presentation-ready layouts.',
    image: '/products/print-editorial-kit.png',
    products: [
      { title: 'Print-Ready Stationery Suite', description: 'Coordinated business card, letterhead, envelope, and thank-you card layouts.' },
      { title: 'Editorial Layout Toolkit', description: 'Flexible page grids and spread layouts for lookbooks, magazines, and portfolios.' },
    ],
  },
  {
    id: 'mockups',
    name: 'Mockups & presentations',
    description: 'Show design work in context with clean mockups and thoughtful client presentations.',
    image: '/products/mockup-presentation-kit.png',
    products: [
      { title: 'Device Mockup Bundle', description: 'A presentation set for placing digital designs across phone, tablet, and desktop screens.' },
      { title: 'Portfolio Presentation Deck', description: 'A tidy, reusable deck for introducing a project, process, and final deliverables.' },
    ],
  },
]

export function CstShopPreview() {
  return (
    <section className="shop-preview" aria-labelledby="shop-preview-title">
      <div className="shop-preview-heading">
        <div>
          <p className="eyebrow">A GOOD PLACE TO BEGIN</p>
          <h2 id="shop-preview-title">Useful things for <em>making.</em></h2>
        </div>
        <a className="text-link" href="/shop">Explore all resources <ArrowUpRight size={16} /></a>
      </div>

      <div className="shop-preview-grid">
        {productCategories.map((category) => (
          <a className="shop-preview-card" href="/shop" key={category.id}>
            <span className="shop-preview-image">
              <Image src={category.image} alt={`${category.name} design resource mockup`} fill sizes="(max-width: 640px) 88vw, (max-width: 960px) 42vw, 22vw" />
              <span className="shop-preview-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
            </span>
            <span className="shop-preview-category">{category.name}</span>
            <span className="shop-preview-title">{category.products[0].title}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function CstShop() {
  const [selectedCategory, setSelectedCategory] = useState(productCategories[0].id)
  const activeCategory = productCategories.find((category) => category.id === selectedCategory) ?? productCategories[0]

  return (
    <section className="shop-page section-pad">
      <div className="shop-heading">
        <div>
          <p className="eyebrow">TOOLS FOR YOUR NEXT BIG IDEA</p>
          <h1>Made for <em>making.</em></h1>
        </div>
        <p>Design resources for the people who bring ideas to life. Browse templates, toolkits, and presentation essentials by category.</p>
      </div>

      <div className="shop-categories" role="group" aria-label="Shop by category">
        {productCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`category-button${selectedCategory === category.id ? ' active' : ''}`}
            aria-pressed={selectedCategory === category.id}
            onClick={() => setSelectedCategory(category.id)}
          >
            <span className="category-name">{category.name}</span>
            <span className="category-desc">{category.description}</span>
          </button>
        ))}
      </div>

      <section className="category-products" aria-live="polite" aria-labelledby={`category-heading-${activeCategory.id}`}>
        <div className="category-products-heading">
          <div>
            <p className="eyebrow">SHOP THE COLLECTION</p>
            <h2 id={`category-heading-${activeCategory.id}`}>{activeCategory.name}</h2>
          </div>
          <span>{activeCategory.products.length} resources</span>
        </div>
        <div className="shop-grid">
          {activeCategory.products.map((product) => {
            const subject = encodeURIComponent(`Enquiry about ${product.title}`)
            const body = encodeURIComponent(`Hello Benda Graphics,\n\nI would love to learn more about ${product.title}.`)
            return (
              <article key={product.title} className="shop-card">
                <div className="shop-image">
                  <Image src={activeCategory.image} alt={`${product.title} preview`} fill sizes="(max-width: 760px) 90vw, 45vw" />
                    </div>
                <div className="shop-card-heading">
                  <h3>{product.title}</h3>
                  <span className="product-type">Digital resource</span>
                </div>
                <p>{product.description}</p>
                <a href={`mailto:hello@cstcreative.studio?subject=${subject}&body=${body}`} className="text-link">
                  Ask about this resource <ArrowUpRight size={14} />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <p className="shop-note">Catalog preview. Contact the studio for availability, formats, and licensing details.</p>
    </section>
  )
}
