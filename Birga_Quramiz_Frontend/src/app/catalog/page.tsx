'use client'

import { useState } from 'react'
import { useFetch } from '@/hooks/useFetch'
import { getProducts } from '@/lib/api/products'
import ProductCard from '@/components/product/ProductCard'
import { Button } from '@/components/ui/button'

export default function CatalogPage() {
  const [page, setPage] = useState(1)
  const { data, loading, error } = useFetch(() => getProducts(page, 12))

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border rounded-lg p-4 h-40 animate-pulse bg-gray-100" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <p className="text-red-500">Ошибка загрузки товаров: {error}</p>
      </div>
    )
  }

  const products = data?.data ?? []
  const meta = data?.meta

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Каталог товаров</h1>

      {products.length === 0 ? (
        <p className="text-muted-foreground">Товары не найдены</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {meta && meta.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Назад
          </Button>
          <span className="flex items-center px-4 text-sm">
            {page} / {meta.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page >= meta.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Вперёд
          </Button>
        </div>
      )}
    </div>
  )
}
