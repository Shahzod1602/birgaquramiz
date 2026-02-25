'use client'

import { useState } from 'react'
import { useFetch } from '@/hooks/useFetch'
import { getPendingProducts, approveProduct } from '@/lib/api/products'
import { Button } from '@/components/ui/button'

export default function AdminProductsPage() {
  const { data, loading, error, refetch } = useFetch(() => getPendingProducts())
  const [actionLoading, setActionLoading] = useState<string | null>(null)
  const [actionError, setActionError] = useState('')

  const handleApprove = async (id: string) => {
    setActionLoading(id)
    setActionError('')
    try {
      await approveProduct(id)
      refetch()
    } catch (e: unknown) {
      setActionError(e instanceof Error ? e.message : 'Error')
    } finally {
      setActionLoading(null)
    }
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse bg-gray-100 rounded-lg" />
        ))}
      </div>
    )
  }

  if (error) {
    return <p className="text-red-500">Ошибка: {error}</p>
  }

  const products = data ?? []

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Товары на модерации</h1>
        <span className="bg-yellow-100 text-yellow-800 text-sm px-3 py-1 rounded font-medium">
          {products.length} ожидают
        </span>
      </div>

      {actionError && (
        <p className="text-sm text-red-500">{actionError}</p>
      )}

      {products.length === 0 ? (
        <p className="text-muted-foreground text-center py-12">
          Нет товаров на модерации
        </p>
      ) : (
        <div className="space-y-3">
          {products.map((product) => (
            <div
              key={product.id}
              className="border rounded-lg p-4 flex justify-between items-start gap-4"
            >
              <div className="flex-1 min-w-0">
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-muted-foreground line-clamp-2 mt-0.5">
                  {product.description}
                </p>
                <div className="flex gap-4 mt-2 text-sm">
                  <span className="text-orange-500 font-medium">
                    {product.price.toLocaleString()} сум
                  </span>
                  <span className="text-muted-foreground">
                    Склад: {product.stock} шт.
                  </span>
                  {product.seller && (
                    <span className="text-muted-foreground">
                      Продавец: {product.seller.company}
                    </span>
                  )}
                </div>
              </div>

              <Button
                size="sm"
                disabled={actionLoading === product.id}
                onClick={() => handleApprove(product.id)}
              >
                {actionLoading === product.id ? 'Одобрение...' : 'Одобрить'}
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
