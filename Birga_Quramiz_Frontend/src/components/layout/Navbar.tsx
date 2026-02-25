'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useAuthStore } from '@/store/authStore'
import { useCartStore } from '@/store/cartStore'
import { ShoppingCart } from 'lucide-react'

export default function Navbar() {
  const router = useRouter()
  const { user, isAuthenticated } = useAuth()
  const logout = useAuthStore((s) => s.logout)
  const cartCount = useCartStore((s) =>
    s.items.reduce((sum, i) => sum + i.quantity, 0)
  )

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <nav className="w-full border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold hover:text-orange-500">
          Birga Quramiz
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/catalog" className="hover:text-orange-500 text-sm">
            Каталог
          </Link>

          {isAuthenticated && user?.role === 'SELLER' && (
            <>
              <Link href="/seller/dashboard" className="hover:text-orange-500 text-sm">
                Панель продавца
              </Link>
              <Link href="/seller/products" className="hover:text-orange-500 text-sm">
                Мои товары
              </Link>
              <Link href="/seller/orders" className="hover:text-orange-500 text-sm">
                Заказы
              </Link>
            </>
          )}

          {isAuthenticated && user?.role === 'ADMIN' && (
            <>
              <Link href="/admin" className="hover:text-orange-500 text-sm">
                Админ панель
              </Link>
              <Link href="/admin/products" className="hover:text-orange-500 text-sm">
                Модерация
              </Link>
            </>
          )}

          {isAuthenticated && user?.role === 'USER' && (
            <>
              <Link href="/orders" className="hover:text-orange-500 text-sm">
                Мои заказы
              </Link>
            </>
          )}

          <Link href="/cart" className="relative hover:text-orange-500">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <Link href="/profile" className="text-sm hover:text-orange-500">
                {user?.name || 'Профиль'}
              </Link>
              <button
                onClick={handleLogout}
                className="text-sm text-red-500 hover:text-red-700"
              >
                Выйти
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-orange-500 text-white px-4 py-1.5 rounded text-sm hover:bg-orange-600"
            >
              Войти
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}
