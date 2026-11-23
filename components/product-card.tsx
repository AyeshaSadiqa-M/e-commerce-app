import Image from 'next/image'
import { ArrowUpRight, Plus } from 'lucide-react'
import type { Product } from './shop-data'
import { formatINR } from './shop-data'

type ProductCardProps = {
  product: Product
  onAdd: (productId: string) => void
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Image
          className="product-image"
          src={product.image}
          alt={product.name}
          width={800}
          height={800}
          sizes="(max-width: 620px) 90vw, (max-width: 980px) 44vw, 30vw"
        />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className="quick-add"
          type="button"
          data-product-id={product.id}
          onClick={() => onAdd(product.id)}
          aria-label={`Quick add ${product.name}`}
        >
          <Plus size={17} aria-hidden="true" />
        </button>
      </div>
      <div className="product-details">
        <div className="product-copy">
          <span className="product-category">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <span className="product-price">{formatINR(product.price)}</span>
      </div>
      <button
        className="add-to-bag"
        type="button"
        data-product-id={product.id}
        onClick={() => onAdd(product.id)}
        aria-label={`Add ${product.name} to your bag`}
      >
        Add to bag <ArrowUpRight size={15} aria-hidden="true" />
      </button>
    </article>
  )
}
