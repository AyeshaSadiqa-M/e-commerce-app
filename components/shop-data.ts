export type Product = {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  badge?: string
}

export type Cart = Record<string, number>

export const products: Product[] = [
  {
    id: 'notebook',
    name: 'The everyday notebook',
    category: 'Paper goods',
    price: 120,
    image: '/products/notebook.png',
    description: 'Clothbound, quietly lovely, and ready for your next big thought.',
    badge: 'A little bestseller',
  },
  {
    id: 'pen-pack',
    name: 'The good pen pack',
    category: 'Writing things',
    price: 80,
    image: '/products/pen-set.png',
    description: 'Three smooth-writing favorites for notes, lists, and late ideas.',
  },
  {
    id: 'desk-lamp',
    name: 'The slow-evening lamp',
    category: 'Desk & home',
    price: 650,
    image: '/products/desk-lamp.png',
    description: 'A soft little pool of light for one more page before bed.',
    badge: 'Made for your nook',
  },
]

export const formatINR = (amount: number) =>
  amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

export const DELIVERY_THRESHOLD = 500
export const DELIVERY_FEE = 40
