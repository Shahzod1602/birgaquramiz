'use client'

import { useFetch } from '@/hooks/useFetch'
import { getSellerAnalytics } from '@/lib/api/seller'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function SellerDashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated && user && user.role !== 'SELLER') {
      router.push('/')
    }
  }, [user, isAuthenticated, router])

  const { data, loading, error } = useFetch(() => getSellerAnalytics())

  if (loading || !user) {
    return (
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse bg-gray-100 rounded-lg" />
          ))}
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <p className="text-red-500">Ошибка загрузки аналитики: {error}</p>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Панель продавца</h1>

      {data && (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <p className="text-muted-foreground text-sm">Всего заказов</p>
              <p className="text-3xl font-bold mt-1">{data.totalOrders}</p>
            </div>
            <div className="border rounded-lg p-4">
              <p className="text-muted-foreground text-sm">Общая выручка</p>
              <p className="text-3xl font-bold mt-1 text-orange-500">
                {data.totalRevenue.toLocaleString()} сум
              </p>
            </div>
          </div>

          <div className="border rounded-lg p-4 space-y-3">
            <h2 className="font-semibold">Статусы заказов</h2>
            {Object.entries(data.breakdown).map(([status, count]) => (
              <div key={status} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{status}</span>
                <span className="font-medium">{count}</span>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="flex gap-3">
        <a
          href="/seller/products"
          className="bg-orange-500 text-white px-4 py-2 rounded text-sm hover:bg-orange-600"
        >
          Мои товары
        </a>
        <a
          href="/seller/orders"
          className="border px-4 py-2 rounded text-sm hover:bg-gray-50"
        >
          Заказы
        </a>
      </div>
    </div>
  )
}
