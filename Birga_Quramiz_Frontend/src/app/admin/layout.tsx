'use client'

import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated && user && user.role !== 'ADMIN') {
      router.push('/')
    }
  }, [user, isAuthenticated, router])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto p-6">
        <div className="flex gap-6 mb-6 border-b pb-3">
          <a href="/admin" className="text-sm font-medium hover:text-orange-500">
            Дашборд
          </a>
          <a href="/admin/products" className="text-sm font-medium hover:text-orange-500">
            Модерация товаров
          </a>
        </div>
        {children}
      </div>
    </div>
  )
}
