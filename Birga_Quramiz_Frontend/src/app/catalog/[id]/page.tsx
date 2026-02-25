'use client'

import { useParams, useRouter } from 'next/navigation'
import { useFetch } from '@/hooks/useFetch'
import { getProducts } from '@/lib/api/products'
import { useCartStore } from '@/store/cartStore'
import { Button } from '@/components/ui/button'
import type { Product } from '@/types'

// Since the backend doesn't have GET /products/:id, we fetch the list and find by id
export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const addItem = useCartStore((s) => s.addItem)

  const { data, loading, error } = useFetch(() => getProducts(1, 100))

  const product: Product | undefined = data?.data.find((p) => p.id === id)

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="h-60 animate-pulse bg-gray-100 rounded-lg" />
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="max-w-2xl mx-auto p-6 space-y-4">
        <p className="text-red-500">{error || 'Товар не найден'}</p>
        <Button variant="outline" onClick={() => router.back()}>
          Назад
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <button
        onClick={() => router.back()}
        className="text-sm text-muted-foreground hover:text-orange-500"
      >
        ← Назад в каталог
      </button>

      <div className="border rounded-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold">{product.name}</h1>
        <p className="text-muted-foreground">{product.description}</p>

        <div className="flex items-center gap-6">
          <p className="text-3xl font-bold text-orange-500">
            {product.price.toLocaleString()} сум
          </p>
          <p className="text-sm text-muted-foreground">
            В наличии: {product.stock} шт.
          </p>
        </div>

        {product.seller && (
          <p className="text-sm text-muted-foreground">
            Продавец: {product.seller.company}
          </p>
        )}

        <Button
          size="lg"
          className="w-full"
          disabled={product.stock === 0}
          onClick={() => {
            addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              quantity: 1,
            })
            router.push('/cart')
          }}
        >
          {product.stock === 0 ? 'Нет в наличии' : 'Добавить в корзину'}
        </Button>
      </div>
    </div>
  )
}
