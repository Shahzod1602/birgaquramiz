'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { registerSeller } from '@/lib/api/seller'

const ROLE_LABELS = {
  USER: 'Покупатель',
  SELLER: 'Продавец',
  ADMIN: 'Администратор',
}

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  const [company, setCompany] = useState('')
  const [showSellerForm, setShowSellerForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!isAuthenticated) {
    return (
      <div className="max-w-xl mx-auto p-6 text-center space-y-4">
        <p>Вы не авторизованы</p>
        <Button onClick={() => router.push('/login')}>Войти</Button>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto p-6">
        <div className="h-32 animate-pulse bg-gray-100 rounded-lg" />
      </div>
    )
  }

  const handleBecomeSeller = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await registerSeller({ company })
      setSuccess('Вы успешно стали продавцом! Обновите страницу.')
      setShowSellerForm(false)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Мой профиль</h1>

      <div className="border rounded-lg p-6 space-y-3">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Имя</span>
          <span className="font-medium">{user.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Телефон</span>
          <span className="font-medium">{user.phone}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Роль</span>
          <span className="font-medium">{ROLE_LABELS[user.role]}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Дата регистрации</span>
          <span className="font-medium">
            {new Date(user.createdAt).toLocaleDateString('ru-RU')}
          </span>
        </div>
      </div>

      {user.role === 'USER' && (
        <div className="border rounded-lg p-6 space-y-4">
          <h2 className="font-semibold">Стать продавцом</h2>
          <p className="text-sm text-muted-foreground">
            Зарегистрируйтесь как продавец, чтобы размещать товары на платформе.
          </p>

          {success && (
            <p className="text-sm text-green-600">{success}</p>
          )}
          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          {!showSellerForm ? (
            <Button onClick={() => setShowSellerForm(true)} variant="outline">
              Зарегистрироваться как продавец
            </Button>
          ) : (
            <form onSubmit={handleBecomeSeller} className="space-y-3">
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Название компании"
                required
                className="w-full border rounded px-3 py-2 text-sm"
              />
              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Отправка...' : 'Подтвердить'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowSellerForm(false)}
                >
                  Отмена
                </Button>
              </div>
            </form>
          )}
        </div>
      )}

      {user.role === 'SELLER' && (
        <div className="flex gap-3">
          <Button onClick={() => router.push('/seller/dashboard')}>
            Панель продавца
          </Button>
          <Button variant="outline" onClick={() => router.push('/seller/products')}>
            Мои товары
          </Button>
        </div>
      )}
    </div>
  )
}
