'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, Check, ChevronDown, Leaf, Minus, Plus, ShoppingBag, Sparkles, X } from 'lucide-react'

type Product = { id: string; name: string; category: string; price: number; image: string; description: string; color: string; tag?: string }
type Cart = Record<string, number>

const products: Product[] = [
  { id: 'mug', name: 'Sunday ceramic mug', category: 'Ceramics', price: 890, image: 'https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=900&q=85', description: 'Hand-thrown stoneware, made for slow mornings.', color: 'Sand', tag: 'Bestseller' },
  { id: 'vase', name: 'Ripple bud vase', category: 'Ceramics', price: 1450, image: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85', description: 'A sculptural little home for a single stem.', color: 'Ivory' },
  { id: 'candle', name: 'Fig & cedar candle', category: 'Home fragrance', price: 1190, image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85', description: 'A warm, woodsy scent poured in a reusable vessel.', color: 'Amber', tag: 'Almost gone' },
  { id: 'linen', name: 'Everyday linen napkins', category: 'Textiles', price: 1650, image: 'https://images.unsplash.com/photo-1600369671236-e74521d4b6ad?auto=format&fit=crop&w=900&q=85', description: 'Soft, stonewashed linen for everyday rituals.', color: 'Olive' },
  { id: 'tray', name: 'Little sundown tray', category: 'Objects', price: 980, image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85', description: 'A catch-all for the things you reach for most.', color: 'Terracotta' },
  { id: 'soap', name: 'Botanical hand soap', category: 'Bath & body', price: 640, image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=900&q=85', description: 'Plant-based, gentle, and scented with neroli.', color: 'Neroli' },
]
const categories = ['Everything', 'Ceramics', 'Home fragrance', 'Textiles', 'Objects', 'Bath & body']
const formatINR = (amount: number) => amount.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const deliveryFor = (subtotal: number) => subtotal === 0 || subtotal >= 2500 ? 0 : 120

export default function Shop() {
  const [cart, setCart] = useState<Cart>({})
  const [ready, setReady] = useState(false)
  const [category, setCategory] = useState('Everything')
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('little-things-cart')
      if (saved) {
        const parsed: unknown = JSON.parse(saved)
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const valid = Object.fromEntries(Object.entries(parsed).filter(([id, qty]) => products.some((p) => p.id === id) && Number.isInteger(qty) && Number(qty) > 0)) as Cart
          setCart(valid)
        }
      }
    } catch { window.localStorage.removeItem('little-things-cart') }
    setReady(true)
  }, [])
  useEffect(() => { if (ready) window.localStorage.setItem('little-things-cart', JSON.stringify(cart)) }, [cart, ready])

  const filtered = category === 'Everything' ? products : products.filter((product) => product.category === category)
  const items = useMemo(() => products.filter((product) => (cart[product.id] ?? 0) > 0), [cart])
  const itemCount = items.reduce((sum, product) => sum + cart[product.id], 0)
  const subtotal = items.reduce((sum, product) => sum + product.price * cart[product.id], 0)
  const delivery = deliveryFor(subtotal)
  const grandTotal = subtotal + delivery
  const addToCart = (id: string) => setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  const changeQuantity = (id: string, delta: number) => setCart((current) => {
    const next = { ...current }
    const quantity = (next[id] ?? 0) + delta
    if (quantity <= 0) delete next[id]
    else next[id] = quantity
    return next
  })
  const removeItem = (id: string) => setCart((current) => { const next = { ...current }; delete next[id]; return next })

  return (
    <main className="shop-shell">
      <div className="announcement"><Sparkles size={13} /> Thoughtful things, made to be lived with <span>— free delivery over ₹2,500</span></div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Little Things home">little<span>things</span><i>.</i></a>
        <nav className="desktop-nav" aria-label="Main navigation"><a href="#shop">Shop all</a><a href="#story">Our story</a><a href="#newsletter">Journal</a></nav>
        <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${itemCount} items`}><ShoppingBag size={18} /><span>Bag</span><b>{itemCount}</b></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy"><p className="eyebrow">A LITTLE MORE MEANINGFUL</p><h1>Make room<br />for <em>little joys.</em></h1><p className="hero-description">Everyday objects, made slowly and chosen thoughtfully. For the rituals that make a day yours.</p><a className="dark-button" href="#shop">Find your little thing <ArrowRight size={16} /></a><div className="hero-note"><span className="note-stars">★★★★★</span><span>Loved by 2,000+ happy homes</span></div></div>
        <div className="hero-art"><div className="hero-photo"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=1400&q=90" alt="Warm, sunlit still life of handmade home objects" /></div><div className="hero-sticker"><Leaf size={17} /><span>Made with<br />a little more care</span></div><span className="hero-caption">Objects for a slower kind of living — est. 2021</span></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading"><div><p className="eyebrow">THE GOOD STUFF</p><h2>Small things, <em>big feeling.</em></h2></div><a href="#story" className="text-link">A note from us <ArrowRight size={15} /></a></div>
        <div className="catalog-controls"><div className="category-list" role="group" aria-label="Filter products by category">{categories.map((item) => <button key={item} className={category === item ? 'category-chip active' : 'category-chip'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div><span className="result-count">{filtered.length} lovely things <ChevronDown size={14} /></span></div>
        <div className="product-grid">{filtered.map((product, index) => <article className="product-card" key={product.id}>
          <div className={`product-image image-tone-${index % 4}`}><img src={product.image} alt={product.name} loading="lazy" />{product.tag && <span className="product-tag">{product.tag}</span>}<button className="quick-add" onClick={() => addToCart(product.id)} aria-label={`Add ${product.name} to bag`}><Plus size={18} /></button></div>
          <div className="product-meta"><div><span className="product-category">{product.category}</span><h3>{product.name}</h3><p>{product.description}</p></div><span className="product-price">{formatINR(product.price)}</span></div>
          <div className="product-footer"><span><i className={`swatch swatch-${product.color.toLowerCase()}`} />{product.color}</span><button onClick={() => addToCart(product.id)}>Add to bag <Plus size={14} /></button></div>
        </article>)}</div>
      </section>

      <section className="story-band" id="story"><div className="story-mark"><Leaf size={28} /></div><div><p className="eyebrow">A SMALL PROMISE</p><h2>Good things take a little time.</h2><p>We work with independent makers across India to bring you pieces that feel good to hold, use, and keep. No rush. No excess. Just the good stuff.</p></div><a href="#shop" className="story-link">Meet your new favourite <ArrowRight size={16} /></a></section>
      <footer className="site-footer" id="newsletter"><a className="wordmark" href="#top">little<span>things</span><i>.</i></a><span>Made with care, in India.</span><span>© 2025 Little Things Studio</span></footer>

      {cartOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false) }}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div className="drawer-heading"><div><p className="eyebrow">YOUR LITTLE FINDS</p><h2 id="cart-title">Your bag <span>({itemCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X /></button></div>
        {items.length === 0 ? <div className="empty-cart"><div className="empty-icon"><ShoppingBag size={23} /></div><h3>Your bag is taking a little nap.</h3><p>Find something lovely to bring it back to life.</p><button className="dark-button" onClick={() => setCartOpen(false)}>Explore the shop <ArrowRight size={15} /></button></div> : <><div className="cart-lines">{items.map((product) => <div className="cart-line" key={product.id}><img src={product.image} alt="" /><div className="cart-line-info"><span>{product.category}</span><h3>{product.name}</h3><strong>{formatINR(product.price)}</strong><div className="quantity-control"><button onClick={() => changeQuantity(product.id, -1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={13} /></button><span aria-live="polite">{cart[product.id]}</span><button onClick={() => changeQuantity(product.id, 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button></div></div><button className="remove-button" onClick={() => removeItem(product.id)} aria-label={`Remove ${product.name}`}><X size={15} /></button></div>)}</div><div className="cart-summary"><p><span>Subtotal</span><span>{formatINR(subtotal)}</span></p><p><span>Delivery</span><span>{delivery === 0 ? <b className="free">On us</b> : formatINR(delivery)}</span></p><div className="summary-total"><span>Total</span><strong>{formatINR(grandTotal)}</strong></div>{subtotal > 0 && subtotal < 2500 && <p className="delivery-hint">You&apos;re {formatINR(2500 - subtotal)} away from free delivery</p>}<button className="dark-button checkout-button" onClick={() => { setCartOpen(false); setCheckoutOpen(true); setOrderPlaced(false) }}>Preview checkout <ArrowRight size={16} /></button><span className="safe-note">A little note: this is a demo shop. No payment is collected.</span></div></>}
      </aside></div>}

      {checkoutOpen && <div className="overlay modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false) }}><section className="checkout-modal" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><button className="icon-button modal-close" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout preview"><X /></button>{orderPlaced ? <div className="order-success"><div className="success-icon"><Check /></div><p className="eyebrow">ALL WRAPPED UP</p><h2>That was lovely.</h2><p>Your demo order is all set. No payment was taken, and no order was sent anywhere.</p><button className="dark-button" onClick={() => { setCart({}); setCheckoutOpen(false); setOrderPlaced(false) }}>Back to the good stuff <ArrowRight size={16} /></button></div> : <><div className="modal-icon"><ShoppingBag size={21} /></div><p className="eyebrow">JUST A PREVIEW</p><h2 id="checkout-title">Your little order.</h2><p className="modal-description">Here&apos;s what your checkout would look like. This is a portfolio demo — no payment details, no payment taken.</p><div className="preview-items">{items.map((product) => <div key={product.id}><span>{product.name} <small>× {cart[product.id]}</small></span><strong>{formatINR(product.price * cart[product.id])}</strong></div>)}</div><div className="preview-total"><span>Delivery</span><span>{delivery === 0 ? 'On us' : formatINR(delivery)}</span></div><div className="preview-total grand"><span>Total</span><strong>{formatINR(grandTotal)}</strong></div><button className="dark-button demo-button" onClick={() => setOrderPlaced(true)}>Place demo order <ArrowRight size={16} /></button><span className="demo-disclaimer">Demo only · no payment or personal details collected</span></>}</section></div>}
    </main>
  )
}
