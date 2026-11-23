'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { formatINR, type Product } from './shop-data'

type CheckoutLine = { product: Product; quantity: number }

type CheckoutDialogProps = {
  isOpen: boolean
  lines: CheckoutLine[]
  delivery: number
  total: number
  onOpenChange: (open: boolean) => void
  onComplete: () => void
}

export function CheckoutDialog({ isOpen, lines, delivery, total, onOpenChange, onComplete }: CheckoutDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [orderPlaced, setOrderPlaced] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const closeCheckout = () => {
    setOrderPlaced(false)
    onOpenChange(false)
  }

  return (
    <dialog
      ref={dialogRef}
      className="checkout-dialog"
      aria-labelledby="checkout-title"
      onCancel={(event) => {
        event.preventDefault()
        closeCheckout()
      }}
      onClose={() => onOpenChange(false)}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeCheckout()
      }}
    >
      <button className="icon-button checkout-close" type="button" onClick={closeCheckout} aria-label="Close checkout preview"><X size={18} /></button>
      {orderPlaced ? (
        <div className="checkout-success">
          <div className="success-mark"><Check size={21} /></div>
          <p className="eyebrow">ALL WRAPPED UP</p>
          <h2 id="checkout-title">That was lovely.</h2>
          <p>Your demo order is all set. No payment was taken, and no order was sent anywhere.</p>
          <button className="dark-button" type="button" onClick={() => { onComplete(); closeCheckout() }}>Back to the shop <ArrowRight size={15} /></button>
        </div>
      ) : (
        <div className="checkout-content">
          <div className="checkout-icon"><Check size={19} /></div>
          <p className="eyebrow">A NO-PAYMENT PREVIEW</p>
          <h2 id="checkout-title">Your little order.</h2>
          <p className="checkout-description">Here&apos;s a peek at checkout. This is a portfolio demo; we won&apos;t ask for payment or personal details.</p>
          <div className="checkout-items">
            {lines.map(({ product, quantity }) => (
              <div className="checkout-line" key={product.id}>
                <span>{product.name} <small>× {quantity}</small></span>
                <strong>{formatINR(product.price * quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="checkout-line"><span>Delivery</span><span>{delivery === 0 ? 'On us' : formatINR(delivery)}</span></div>
          <div className="checkout-line checkout-grand-total"><strong>Total</strong><strong>{formatINR(total)}</strong></div>
          <button className="dark-button demo-order-button" type="button" onClick={() => setOrderPlaced(true)}>Place demo order <ArrowRight size={15} /></button>
          <p className="checkout-footnote">Demo only · nothing is charged or submitted</p>
        </div>
      )}
    </dialog>
  )
}
