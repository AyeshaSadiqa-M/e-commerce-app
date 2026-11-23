'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import Image from 'next/image'
import { DELIVERY_THRESHOLD, formatINR, type Product } from './shop-data'

type CartLine = { product: Product; quantity: number }

type CartDialogProps = {
  isOpen: boolean
  lines: CartLine[]
  itemCount: number
  subtotal: number
  delivery: number
  total: number
  onOpenChange: (open: boolean) => void
  onQuantityChange: (productId: string, delta: number) => void
  onRemove: (productId: string) => void
  onCheckout: () => void
}

export function CartDialog({
  isOpen,
  lines,
  itemCount,
  subtotal,
  delivery,
  total,
  onOpenChange,
  onQuantityChange,
  onRemove,
  onCheckout,
}: CartDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const amountUntilFreeDelivery = Math.max(0, DELIVERY_THRESHOLD - subtotal)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      className="cart-dialog"
      aria-labelledby="cart-title"
      onCancel={(event) => {
        event.preventDefault()
        onOpenChange(false)
      }}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) onOpenChange(false)
      }}
    >
      <aside className="cart-panel">
        <div className="cart-heading">
          <div>
            <p className="eyebrow">A FEW GOOD THINGS</p>
            <h2 id="cart-title">Your bag <span>({itemCount})</span></h2>
          </div>
          <button className="icon-button" type="button" onClick={() => onOpenChange(false)} aria-label="Close bag">
            <X size={19} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon"><ShoppingBag size={24} /></div>
            <h3>Your bag is taking a little break.</h3>
            <p>There&apos;s always room for one lovely thing.</p>
            <button className="dark-button" type="button" onClick={() => onOpenChange(false)}>
              Browse the shop <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <>
            {amountUntilFreeDelivery > 0 ? (
              <div className="delivery-message">
                Add <strong>{formatINR(amountUntilFreeDelivery)}</strong> for free delivery.
                <div className="delivery-progress" role="progressbar" aria-label="Progress toward free delivery" aria-valuemin={0} aria-valuemax={DELIVERY_THRESHOLD} aria-valuenow={Math.min(subtotal, DELIVERY_THRESHOLD)}>
                  <span style={{ width: `${Math.min((subtotal / DELIVERY_THRESHOLD) * 100, 100)}%` }} />
                </div>
              </div>
            ) : (
              <div className="delivery-message delivery-unlocked">Your delivery is on us. How lovely.</div>
            )}
            <div className="cart-lines">
              {lines.map(({ product, quantity }) => (
                <article className="cart-line" key={product.id}>
                  <Image src={product.image} alt="" width={192} height={192} sizes="78px" />
                  <div className="cart-line-main">
                    <span className="cart-line-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <strong>{formatINR(product.price * quantity)}</strong>
                    <div className="quantity-control" aria-label={`Quantity for ${product.name}`}>
                      <button type="button" onClick={() => onQuantityChange(product.id, -1)} aria-label={`Decrease ${product.name} quantity`}><Minus size={12} /></button>
                      <span aria-live="polite">{quantity}</span>
                      <button type="button" onClick={() => onQuantityChange(product.id, 1)} aria-label={`Increase ${product.name} quantity`}><Plus size={12} /></button>
                    </div>
                  </div>
                  <button className="remove-item" type="button" onClick={() => onRemove(product.id)} aria-label={`Remove ${product.name}`}><Trash2 size={15} /></button>
                </article>
              ))}
            </div>
            <div className="cart-summary">
              <p><span>Subtotal <small>({itemCount} {itemCount === 1 ? 'item' : 'items'})</small></span><span>{formatINR(subtotal)}</span></p>
              <p><span>Delivery</span><span>{delivery === 0 ? <b className="free-delivery">On us</b> : formatINR(delivery)}</span></p>
              <div className="cart-total"><span>Total</span><strong>{formatINR(total)}</strong></div>
              <button className="dark-button checkout-button" type="button" onClick={onCheckout}>Preview checkout <ArrowRight size={16} /></button>
              <p className="demo-note">A small practice shop. No payment details, no payment collected.</p>
            </div>
          </>
        )}
      </aside>
    </dialog>
  )
}
