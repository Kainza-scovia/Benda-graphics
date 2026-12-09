export type CatalogProduct = {
  id: string
  name: string
  category: string
  price: number
  description: string
  image: string
}

export const starterCatalog: CatalogProduct[] = [
  { id: 'classic-logo-tee', name: 'Classic Logo T-shirt', category: 'Wearables', price: 28, description: 'Soft cotton, relaxed fit, finished with the studio mark.', image: '/products/merch-apparel.png' },
  { id: 'heavyweight-studio-tee', name: 'Heavyweight Studio Tee', category: 'Wearables', price: 36, description: 'A substantial everyday tee in a clean, unisex cut.', image: '/products/merch-apparel.png' },
  { id: 'embroidered-hoodie', name: 'Embroidered Logo Hoodie', category: 'Wearables', price: 62, description: 'A cozy midweight layer with a tidy embroidered chest mark.', image: '/products/merch-apparel.png' },
  { id: 'ceramic-logo-mug', name: 'Ceramic Logo Mug', category: 'Drinkware', price: 18, description: 'A glossy 12 oz mug for slow mornings and good ideas.', image: '/products/merch-drinkware.png' },
  { id: 'travel-tumbler', name: 'Insulated Travel Tumbler', category: 'Drinkware', price: 29, description: 'Double-wall stainless steel to keep your coffee close.', image: '/products/merch-drinkware.png' },
  { id: 'canvas-tote', name: 'Everyday Canvas Tote', category: 'Carry goods', price: 24, description: 'Roomy natural canvas with long handles and a branded front.', image: '/products/merch-carry.png' },
  { id: 'market-tote', name: 'Market Day Tote', category: 'Carry goods', price: 32, description: 'A sturdy, gusseted carryall for errands, books, and samples.', image: '/products/merch-carry.png' },
  { id: 'classic-umbrella', name: 'Classic Logo Umbrella', category: 'Carry goods', price: 34, description: 'A compact, wind-resistant umbrella with a branded sleeve.', image: '/products/merch-carry.png' },
  { id: 'sticker-sheet', name: 'Studio Sticker Sheet', category: 'Stickers', price: 9, description: 'A playful set of logo stickers for laptops, notebooks, and packaging.', image: '/products/merch-print.png' },
  { id: 'vinyl-decals', name: 'Weatherproof Vinyl Decals', category: 'Stickers', price: 14, description: 'Durable matte logo decals in three useful sizes.', image: '/products/merch-print.png' },
  { id: 'business-cards', name: 'Premium Business Cards', category: 'Print', price: 28, description: 'A tactile 100-card set on thick, uncoated stock.', image: '/products/merch-print.png' },
  { id: 'tri-fold-brochures', name: 'Tri-fold Brochure Set', category: 'Print', price: 48, description: 'A 50-piece starter run for studio introductions and service menus.', image: '/products/merch-print.png' },
  { id: 'flyer-pack', name: 'Branded Flyer Pack', category: 'Print', price: 34, description: 'A 50-piece A5 run for launches, events, and in-store notices.', image: '/products/merch-print.png' },
  { id: 'folded-leaflets', name: 'Folded Marketing Leaflets', category: 'Print', price: 42, description: 'A compact 50-piece handout for sharing the full brand story.', image: '/products/merch-print.png' },
  { id: 'sidewalk-sign', name: 'Sidewalk A-frame Sign', category: 'Signage', price: 148, description: 'A double-sided, weather-ready sign for storefronts and events.', image: '/products/merch-signage.png' },
  { id: 'directional-sign-post', name: 'Directional Sign Post', category: 'Signage', price: 96, description: 'A branded post sign to help guests find their way with ease.', image: '/products/merch-signage.png' },
  { id: 'counter-sign-holder', name: 'Countertop Sign Set', category: 'Signage', price: 26, description: 'Three compact branded signs for menus, offers, or product details.', image: '/products/merch-signage.png' },
  { id: 'event-table-runner', name: 'Branded Event Table Runner', category: 'Event & display', price: 78, description: 'A washable fabric runner that makes your next pop-up feel like yours.', image: '/products/merch-event.png' },
  { id: 'roll-up-banner', name: 'Roll-up Event Banner', category: 'Event & display', price: 132, description: 'A portable display banner for markets, launches, and trade shows.', image: '/products/merch-event.png' },
  { id: 'launch-kit', name: 'Small Business Launch Kit', category: 'Event & display', price: 88, description: 'A coordinated bundle of flyers, cards, stickers, and a mini sign.', image: '/products/merch-event.png' },
]

export const starterCategories = Array.from(new Set(starterCatalog.map((product) => product.category)))

export const catalogImages = [
  { label: 'Apparel', value: '/products/merch-apparel.png' },
  { label: 'Drinkware', value: '/products/merch-drinkware.png' },
  { label: 'Carry goods', value: '/products/merch-carry.png' },
  { label: 'Print', value: '/products/merch-print.png' },
  { label: 'Signage', value: '/products/merch-signage.png' },
  { label: 'Event display', value: '/products/merch-event.png' },
]
