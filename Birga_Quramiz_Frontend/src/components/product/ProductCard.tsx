'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/store/cartStore'
import type { Product } from '@/types'

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <div className="border rounded-lg p-4 space-y-2 flex flex-col">
      <Link href={`/catalog/${product.id}`} className="hover:underline">
        <h3 className="font-semibold">{product.name}</h3>
      </Link>
      <p className="text-sm text-muted-foreground line-clamp-2">
        {product.description}
      </p>
      <p className="font-bold text-orange-500">{product.price.toLocaleString()} сум</p>
      <p className="text-xs text-muted-foreground">В наличии: {product.stock} шт.</p>
      <div className="flex-1" />
      <Button
        className="w-full"
        disabled={product.stock === 0}
        onClick={() =>
          addItem({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
          })
        }
      >
        {product.stock === 0 ? 'Нет в наличии' : 'В корзину'}
      </Button>
    </div>
  )
}
