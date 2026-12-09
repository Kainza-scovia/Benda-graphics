'use client'

import Image from 'next/image'
import { useMemo, useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Heart, Menu, ShoppingBag, UserRound, X } from 'lucide-react'
import { CstShop, CstShopPreview } from '@/components/cst-shop'
import { CstCartPanel, CstMerchShop } from '@/components/cst-merch-shop'
import type { CartItems } from '@/components/cst-merch-shop'

const projects = [
  { title: 'Maison Fleur', type: 'Branding', image: '/cst-editorial-still-life.png', number: '01', note: 'A softer kind of luxury' },
  { title: 'The Sunday Edit', type: 'Social', image: '/cst-campaign.png', number: '02', note: 'Rituals worth keeping' },
  { title: 'For the day, always', type: 'Print', image: '/cst-stationery.png', number: '03', note: 'A love story in paper' },
  { title: 'Petal & Form', type: 'Packaging', image: '/cst-campaign.png', number: '04', note: 'Naturally considered' },
  { title: 'A little celebration', type: 'Print', image: '/cst-stationery.png', number: '05', note: 'An invitation to gather' },
  { title: 'Soft things studio', type: 'Branding', image: '/cst-editorial-still-life.png', number: '06', note: 'Made to feel like you' },
]
const filters = ['All work', 'Branding', 'Print', 'Social', 'Packaging']
const services = ['Brand identity', 'Logo design', 'Business cards', 'Flyers & posters', 'Brochures', 'Social media graphics', 'Packaging', 'Invitations', 'Something else']

const heroImages = [
  { src: '/cst-editorial-still-life.png', price: '$1,240', label: 'Editorial still life' },
  { src: '/cst-campaign.png', price: '$890', label: 'Campaign study' },
  { src: '/cst-stationery.png', price: '$460', label: 'Stationery suite' },
  { src: '/products/merch-apparel.png', price: '$320', label: 'Merch drop' },
]

type StudioPage = 'home' | 'about' | 'shop' | 'social' | 'services' | 'order-online' | 'contact' | 'sign-in'

export function CstStudio({ page = 'home' }: { page?: StudioPage }) {
  const [filter, setFilter] = useState('All work')
  const [menuOpen, setMenuOpen] = useState(false)
  const [favoriteIds, setFavoriteIds] = useState<string[]>([])
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [cartItems, setCartItems] = useState<CartItems>({})
  const [cartOpen, setCartOpen] = useState(false)
  const [referenceFile, setReferenceFile] = useState('')
  
  const [currentImage, setCurrentImage] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const visibleProjects = useMemo(() => filter === 'All work' ? projects : projects.filter((project) => project.type === filter), [filter])
  const cartCount = Object.values(cartItems).reduce((count, quantity) => count + quantity, 0)

  function toggleFavorite(id: string) {
    setFavoriteIds((current) => current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id])
  }

  function handleFavoritesMenu() {
    if (page !== 'home' && page !== 'shop') {
      window.location.assign('/shop#merch-products')
      return
    }
    setFavoritesOnly((current) => !current)
    document.getElementById('merch-products')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function addToCart(id: string) {
    setCartItems((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  }

  function changeCartQuantity(id: string, quantity: number) {
    setCartItems((current) => {
      const next = { ...current }
      if (quantity <= 0) delete next[id]
      else next[id] = quantity
      return next
    })
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      `Hello CST, I'd love to enquire about ${data.get('service')}.`,
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `WhatsApp: ${data.get('whatsapp') || 'Not provided'}`,
      `Budget: ${data.get('budget') || 'Not specified'}`,
      `Project: ${data.get('project')}`,
      ...(referenceFile ? [`Reference file: ${referenceFile} (please attach it in WhatsApp)`] : []),
    ].join('\n')
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <main className={`studio-page studio-page-${page}`}>
      <div className="announcement"><span>Independent creative studio · Working worldwide</span><span>Now booking for winter 2027 <span aria-hidden="true">↗</span></span></div>
      <header className="site-header">
        {/* NEW IMAGE LOGO */}
        <a className="wordmark" href="/" aria-label="Benda Graphics home">
          <Image 
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-uxWWhpcbriU0roD5MysyAUj4hXaYgy.png"
            alt="Benda Graphics"
            width={220}
            height={82}
            priority 
            className="header-logo"
          />
        </a>
        
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a className={page === 'home' ? 'nav-current' : ''} href="/" onClick={() => setMenuOpen(false)}>Home</a>
          <a className={page === 'about' ? 'nav-current' : ''} href="/about" onClick={() => setMenuOpen(false)}>About</a>
          <a className={page === 'shop' ? 'nav-current' : ''} href="/shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a className={`nav-social ${page === 'social' ? 'nav-current' : ''}`} href="/social" onClick={() => setMenuOpen(false)}>Social</a>
          <a className={page === 'order-online' ? 'nav-current' : ''} href="/order-online" onClick={() => setMenuOpen(false)}>Order online</a>
          <a className={page === 'services' ? 'nav-current' : ''} href="/services" onClick={() => setMenuOpen(false)}>Services</a>
          <a className={page === 'contact' ? 'nav-current' : ''} href="/contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className={`nav-signin ${page === 'sign-in' ? 'nav-current' : ''}`} href="/sign-in" aria-label="Sign in — contact CST for client portal access" onClick={() => setMenuOpen(false)}><UserRound size={16} aria-hidden="true" /> Sign in</a>
        </nav>
        <div className="header-actions">
          <button
            className={`nav-favorite${favoritesOnly ? ' is-favorite' : ''}`}
            type="button"
            aria-label={favoritesOnly ? `Show all products; ${favoriteIds.length} saved` : `Show ${favoriteIds.length} saved ${favoriteIds.length === 1 ? 'product' : 'products'}`}
            aria-pressed={favoritesOnly}
            title={favoritesOnly ? 'Show all products' : 'Show saved products'}
            onClick={handleFavoritesMenu}
          >
            <Heart size={17} fill={favoritesOnly || favoriteIds.length > 0 ? 'currentColor' : 'none'} aria-hidden="true" />
            {favoriteIds.length > 0 && <span className="header-count">{favoriteIds.length}</span>}
          </button>
          <button className={`nav-cart${cartOpen ? ' is-open' : ''}`} type="button" aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`} aria-expanded={cartOpen} aria-controls="prototype-cart" onClick={() => setCartOpen((open) => !open)}>
            <ShoppingBag size={17} aria-hidden="true" />
            {cartCount > 0 && <span className="header-count">{cartCount}</span>}
          </button>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        <CstCartPanel cartItems={cartItems} isOpen={cartOpen} onClose={() => setCartOpen(false)} onChangeQuantity={changeCartQuantity} />
      </header>

      {page === 'home' && <section className="hero" id="home">
        <div className="hero-split">
          
          <motion.div 
            className="hero-copy"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }}
          >
            <motion.p 
              className="eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A SMALL STUDIO FOR BIG FEELINGS <span>✳</span>
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              Your vision.<br />Our <em>creativity.</em><br />A brand that <span className="title-last">speaks.</span>
            </motion.h1>
            
            <motion.div 
              className="hero-bottom-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <p>Thoughtful identities for people building something beautiful. We turn the feeling behind your business into a brand people remember.</p>
              <a className="button button-dark" href="/order-online">Let&apos;s make something <ArrowUpRight size={16} /></a>
            </motion.div>
          </motion.div>

          <motion.div 
            className="hero-visual"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Zigzag boundary */}
            <div className="hero-boundary" aria-hidden="true">
              <svg className="hero-zigzag" viewBox="0 0 24 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M12 0 L24 25 L0 50 L24 75 L0 100 L24 125 L0 150 L24 175 L0 200 L24 225 L0 250 L24 275 L0 300 L24 325 L0 350 L24 375 L0 400 L24 425 L0 450 L24 475 L0 500 L24 525 L0 550 L24 575 L0 600 L24 625 L0 650 L24 675 L0 700 L24 725 L0 750 L24 775 L0 800 L24 825 L0 850 L24 875 L0 900 L24 925 L0 950 L24 975 L12 1000"
                  fill="none"
                  stroke="#b5651d"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <span className="zigzag-label">CST · EST. 2026 · VISUAL IDENTITY</span>
            </div>

            {/* SLIDESHOW */}
            <div className="hero-slideshow">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentImage}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  style={{ position: 'absolute', inset: 0 }}
                >
                  <Image 
                    src={heroImages[currentImage].src} 
                    alt="Studio design portfolio" 
                    fill 
                    priority 
                    sizes="(max-width: 900px) 100vw, 50vw" 
                    className="cover-image" 
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* PRICE TAG */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`price-${currentImage}`}
                className="hero-price"
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="hero-price-label">{heroImages[currentImage].label}</span>
                <span className="hero-price-value">{heroImages[currentImage].price}</span>
              </motion.div>
            </AnimatePresence>
          </motion.div>

        </div>
      </section>}

      {page === 'home' && <CstShopPreview />}
      {(page === 'home' || page === 'shop') && <CstMerchShop favoriteIds={favoriteIds} favoritesOnly={favoritesOnly} onToggleFavorite={toggleFavorite} onShowAllProducts={() => setFavoritesOnly(false)} onAddToCart={addToCart} />}

      {page === 'about' && <section className="intro section-pad" id="about">
        <div className="section-label"><span>01 / THE STUDIO</span><span className="label-line" /></div>
        <div className="intro-main"><p className="intro-kicker">A creative studio for<br />the <em>heart-led.</em></p><div><h2>We believe the best brands don&apos;t just look beautiful. <em>They make you feel something.</em></h2><p className="body-copy">CST is an independent design studio turning good ideas into unforgettable visual identities. Equal parts thoughtful strategy and creative intuition, we make the whole world around your brand feel unmistakably yours.</p><a className="text-link" href="/services">Explore our services <ArrowDownRight size={17} /></a></div></div>
        <div className="intro-note"><span>GOOD DESIGN, GOOD ENERGY</span><span className="note-star">✳</span><span>ALWAYS MADE WITH CARE</span></div>
      </section>}

      {page === 'services' && <section className="services section-pad" id="services">
        <div className="section-label"><span>02 / WHAT WE DO</span><span className="label-line" /></div>
        <div className="services-heading"><div><p className="eyebrow">FROM FIRST IMPRESSION TO FOREVER</p><h2>All the lovely<br />little <em>details.</em></h2></div><p>One studio, all the pieces.<br />A cohesive world, made just for you.</p></div>
        <div className="service-list">{[ 
          ['01', 'Brand identity', 'Logos · Visual systems · Brand strategy'], ['02', 'Print & paper', 'Business cards · Flyers · Brochures · Posters'], ['03', 'Digital presence', 'Social media · Digital campaigns · Templates'], ['04', 'The finishing touch', 'Packaging · Invitations · The unexpected'],
        ].map(([num, title, detail]) => <a className="service-row" href="/order-online" key={num}><span className="service-num">{num}</span><h3>{title}</h3><span className="service-detail">{detail}</span><ArrowUpRight className="service-arrow" size={19} /></a>)}</div>
      </section>}

      {page === 'shop' && <CstShop />}

      {page === 'social' && <section className="portfolio section-pad" id="work">
        <div className="section-label"><span>03 / A FEW FAVOURITES</span><span className="label-line" /></div>
        <div className="portfolio-heading"><div><p className="eyebrow">MADE WITH LOVE, OUT IN THE WORLD</p><h2>Good work.<br /><em>Good people.</em></h2></div><p>A collection of kindred spirits<br />and the worlds we made together.</p></div>
        <div className="filter-bar" role="group" aria-label="Filter portfolio projects">{filters.map((item) => <button key={item} className={filter === item ? 'filter-button active' : 'filter-button'} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
        <motion.div layout className="project-grid"><AnimatePresence mode="popLayout">{visibleProjects.map((project) => <motion.article layout key={project.number} className={`project-card project-${project.number}`} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .35 }}><a href="/order-online" className="project-image" aria-label={`Enquire about a project like ${project.title}`}><Image src={project.image} alt={`${project.title} visual identity and print design`} fill sizes="(max-width: 680px) 90vw, 45vw" className="cover-image" /><span className="project-view"><ArrowUpRight size={18} /></span></a><div className="project-meta"><div><h3>{project.title}</h3><p>{project.note}</p></div><span>{project.type}</span></div></motion.article>)}</AnimatePresence></motion.div>
        <a className="portfolio-cta" href="/order-online">Your project could be here <ArrowUpRight size={15} /></a>
      </section>}

      {page === 'about' && <section className="process section-pad">
        <div className="section-label"><span>04 / FROM HELLO TO HELL YES</span><span className="label-line" /></div>
        <div className="process-layout"><div><p className="eyebrow">THE GOOD PART IS THE GETTING THERE</p><h2>Good things<br />take <em>shape.</em></h2><p className="body-copy">A considered, collaborative process—with plenty of room for the happy little surprises along the way.</p></div><div className="steps">{[['01', 'Discover', 'First, we get to know you, your big idea and the people you want to reach.'], ['02', 'Conceptualise', 'We find the feeling, build the strategy and dream up a world that feels like you.'], ['03', 'Create', 'The ideas come to life. We make, refine and make it feel just right together.'], ['04', 'Deliver', 'Everything, beautifully packaged and ready for its close-up in the world.']].map(([num, title, copy]) => <div className="step" key={num}><span>{num}</span><div><h3>{title}</h3><p>{copy}</p></div><ArrowUpRight size={16} /></div>)}</div></div>
      </section>}

      {(page === 'home' || page === 'about') && <section className="quote-band"><span className="quote-mark">“</span><blockquote>Beautiful things happen when a brand<br className="desktop-break" /> feels just like <em>you.</em></blockquote><span className="quote-credit">THE CST WAY · EST. WITH LOVE</span></section>}

      {(page === 'contact' || page === 'order-online') && <section className="contact section-pad" id="contact">
        <div className="section-label"><span>{page === 'order-online' ? '05 / ORDER DETAILS' : '05 / YOUR TURN'}</span><span className="label-line" /></div>
        <div className="contact-layout"><div className="contact-copy"><p className="eyebrow">{page === 'order-online' ? "TELL US WHAT YOU'D LIKE TO ORDER" : "TELL US WHAT YOU'RE DREAMING UP"}</p><h2>{page === 'order-online' ? <>Start your <em>order.</em></> : <>Let&apos;s make<br />something <em>lovely.</em></>}</h2><p>{page === 'order-online' ? 'Share the service you have in mind and we’ll follow up with a custom quote and next steps.' : 'Have a little idea (or a big one)? We&apos;d love to hear all about it. The first hello is on us.'}</p><a className="email-link" href="mailto:hello@cstcreative.studio">hello@cstcreative.studio <ArrowUpRight size={15} /></a><div className="contact-availability"><span className="availability-dot" /> OPEN FOR SELECT PROJECTS · WINTER 2027</div></div>
          <form className="enquiry-form" onSubmit={handleSubmit}><div className="form-pair"><label>Your name<input name="name" autoComplete="name" placeholder="The name we can call you" required /></label><label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@somewhere.com" required /></label></div><div className="form-pair"><label>WhatsApp number <span className="optional">OPTIONAL</span><input name="whatsapp" type="tel" autoComplete="tel" placeholder="+1 234 567 890" /></label><label>What are you looking for?<select name="service" defaultValue="" required><option value="" disabled>Choose a service</option>{services.map((service) => <option key={service}>{service}</option>)}</select></label></div><label>Tell us about your project<textarea name="project" rows={3} placeholder="The big idea, the little details, anything you know so far…" required /></label><div className="form-pair"><label>Budget range <span className="optional">OPTIONAL</span><select name="budget" defaultValue=""><option value="">Still figuring it out</option><option>Under $500</option><option>$500 – $1,500</option><option>$1,500 – $3,000</option><option>$3,000+</option></select></label><label className="upload-field">A reference image <span className="optional">OPTIONAL</span><input name="reference" type="file" accept="image/*,.pdf" aria-label="Upload a reference image or PDF" onChange={(event) => setReferenceFile(event.target.files?.[0]?.name ?? '')} /><span className="upload-hint">{referenceFile || 'Choose a file; attach it in WhatsApp'}</span></label></div><button className="button button-dark form-submit" type="submit">{page === 'order-online' ? 'Send order request' : 'Send your enquiry'} <ArrowRight size={16} /></button><p className="form-note">Your enquiry opens in WhatsApp so we can pick up the conversation there.</p></form>
        </div>
      </section>}

      {page === 'sign-in' && <section className="contact section-pad sign-in-section">
        <div className="section-label"><span>CLIENT ACCESS</span><span className="label-line" /></div>
        <div className="sign-in-content"><p className="eyebrow">A LITTLE SPACE FOR YOUR PROJECT</p><h1>Your work, beautifully <em>in progress.</em></h1><p>Client portal access is shared directly with current clients. If you need an invitation or help getting in, send us a note and we&apos;ll point you in the right direction.</p><a className="button button-dark" href="mailto:hello@cstcreative.studio?subject=Client%20portal%20access">Request portal access <ArrowUpRight size={16} /></a></div>
      </section>}

      <footer className="footer"><div className="footer-top"><a className="footer-brand" href="/"><span>CST</span><small>CREATIVE STUDIO</small></a><p>Making ideas<br /><em>beautiful.</em></p><a className="back-top" href="/">BACK TO HOME <ArrowUpRight size={14} /></a></div><div className="footer-bottom"><span>© CST CREATIVE STUDIO 2026</span><nav aria-label="Footer navigation"><a href="/about">Studio</a><a href="/services">Services</a><a href="/social">Social</a><a href="/contact">Contact</a></nav><a href="https://instagram.com" target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={12} /></a></div></footer>
    </main>
  )
}
