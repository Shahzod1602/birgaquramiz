'use client'

import { useAuth } from '@/hooks/useAuth'

export default function AdminDashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Панель администратора</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Добро пожаловать, {user?.name}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href="/admin/products"
          className="border rounded-lg p-6 hover:border-orange-500 hover:bg-orange-50 transition-colors"
        >
          <h2 className="font-semibold">Модерация товаров</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Одобрить или отклонить товары продавцов
          </p>
        </a>
      </div>
    </div>
  )
}
