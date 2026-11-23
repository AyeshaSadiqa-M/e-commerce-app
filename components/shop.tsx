'use client'

import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, Leaf, ShoppingBag, Sparkles } from 'lucide-react'
import Image from 'next/image'
import { CartDialog } from './cart-dialog'
import { CheckoutDialog } from './checkout-dialog'
import { ProductCard } from './product-card'
import { DELIVERY_FEE, DELIVERY_THRESHOLD, formatINR, products, type Cart } from './shop-data'

const categories = ['Everything', 'Paper goods', 'Writing things', 'Desk & home']
const CART_STORAGE_KEY = 'paper-habit-cart'

export default function Shop() {
  const [cart, setCart] = useState<Cart>({})
  const [cartReady, setCartReady] = useState(false)
  const [category, setCategory] = useState('Everything')
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY)
      if (stored) {
        const parsed: unknown = JSON.parse(stored)
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          const savedCart: Cart = {}
          const storedCart = parsed as Record<string, unknown>
          for (const product of products) {
            const quantity = storedCart[product.id]
            if (typeof quantity === 'number' && Number.isInteger(quantity) && quantity > 0 && quantity <= 99) {
              savedCart[product.id] = quantity
            }
          }
          setCart(savedCart)
        }
      }
    } catch {
      setCart({})
    } finally {
      setCartReady(true)
    }
  }, [])

  useEffect(() => {
    if (!cartReady) return
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
    } catch {
      return
    }
  }, [cart, cartReady])

  const filteredProducts = category === 'Everything'
    ? products
    : products.filter((product) => product.category === category)
  const lines = useMemo(
    () => products.filter((product) => (cart[product.id] ?? 0) > 0).map((product) => ({ product, quantity: cart[product.id] })),
    [cart],
  )
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0)
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0)
  const delivery = subtotal === 0 || subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE
  const total = subtotal + delivery

  const addToCart = (productId: string) => {
    setCart((current) => ({ ...current, [productId]: Math.min((current[productId] ?? 0) + 1, 99) }))
  }

  const changeQuantity = (productId: string, delta: number) => {
    setCart((current) => {
      const quantity = (current[productId] ?? 0) + delta
      if (quantity <= 0) {
        const next = { ...current }
        delete next[productId]
        return next
      }
      return { ...current, [productId]: Math.min(quantity, 99) }
    })
  }

  const removeItem = (productId: string) => {
    setCart((current) => {
      const next = { ...current }
      delete next[productId]
      return next
    })
  }

  return (
    <main className="shop-shell">
      <div className="announcement"><Sparkles size={13} aria-hidden="true" /><span>A little something for your everyday</span><i>Free delivery over {formatINR(DELIVERY_THRESHOLD)}</i></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Paper Habit home">paper<span>habit</span><i>.</i></a>
        <nav className="desktop-nav" aria-label="Main navigation"><a href="#shop">The little shop</a><a href="#our-way">Our way</a></nav>
        <button className="cart-trigger" type="button" onClick={() => setCartOpen(true)} aria-label={`Open shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}>
          <ShoppingBag size={17} aria-hidden="true" /><span>Bag</span><b aria-live="polite">{itemCount}</b>
        </button>
      </header>

      <section className="shop-hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span /> A FEW THINGS TO MAKE YOURS</p>
          <h1>Make space for<br />a little <em>daydream.</em></h1>
          <p className="hero-description">Good paper, good light, and the feeling of having just enough time. Thoughtful little things for your everyday rituals.</p>
          <a className="dark-button hero-button" href="#shop">Find your next favourite <ArrowRight size={15} /></a>
          <div className="hero-proof"><span className="proof-mark"><Leaf size={12} aria-hidden="true" /></span><span>Picked with care, packed by hand</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-photo"><Image src="/products/desk-still-life.png" alt="A green notebook, pen, and softly lit desk lamp on an oak desk" fill priority sizes="(max-width: 620px) 100vw, 55vw" /></div>
          <div className="hero-seal"><Leaf size={17} aria-hidden="true" /><span>Little things,<br />thoughtfully found</span></div>
          <span className="hero-caption">A good place to begin — est. 2024</span>
        </div>
        <a className="scroll-note" href="#shop"><span>THE SHOP</span><ArrowDown size={13} aria-hidden="true" /></a>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div><p className="eyebrow">THE GOOD STUFF</p><h2>For lists, letters & <em>late ideas.</em></h2></div>
          <p className="section-note">Not too much. Just the things<br />you&apos;ll reach for again.</p>
        </div>
        <div className="catalog-controls">
          <div className="category-list" role="group" aria-label="Filter products by category">
            {categories.map((item) => <button key={item} type="button" className={category === item ? 'category-chip active' : 'category-chip'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}
          </div>
          <span className="result-count">{filteredProducts.length} lovely {filteredProducts.length === 1 ? 'thing' : 'things'}</span>
        </div>
        <div className="product-grid">{filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}</div>
      </section>

      <section className="promise-band" id="our-way">
        <div className="promise-mark"><Leaf size={25} aria-hidden="true" /></div>
        <div><p className="eyebrow">A SMALL PROMISE</p><h2>Less rush. More little rituals.</h2><p>We believe your everyday tools should feel as good as the ideas you make with them. Small-batch finds, thoughtfully chosen, ready for your desk.</p></div>
        <span className="promise-note">A paper kind of day<br /><i>starts right here.</i></span>
      </section>
      <footer className="site-footer"><a className="wordmark" href="#home">paper<span>habit</span><i>.</i></a><span>Made for the things you&apos;ll make.</span><span>© 2026 Paper Habit Studio</span></footer>

      <CartDialog
        isOpen={cartOpen}
        lines={lines}
        itemCount={itemCount}
        subtotal={subtotal}
        delivery={delivery}
        total={total}
        onOpenChange={setCartOpen}
        onQuantityChange={changeQuantity}
        onRemove={removeItem}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true) }}
      />
      <CheckoutDialog
        isOpen={checkoutOpen}
        lines={lines}
        delivery={delivery}
        total={total}
        onOpenChange={setCheckoutOpen}
        onComplete={() => setCart({})}
      />
    </main>
  )
}
