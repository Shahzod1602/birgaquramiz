'use client'

import { useState } from 'react'
import { createProduct } from '@/lib/api/products'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function SellerProductsPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated && user && user.role !== 'SELLER') {
      router.push('/')
    }
  }, [user, isAuthenticated, router])

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      await createProduct({
        name: form.name,
        description: form.description,
        price: Number(form.price),
        stock: Number(form.stock),
      })
      setSuccess('Товар отправлен на модерацию. После одобрения администратором он появится в каталоге.')
      setForm({ name: '', description: '', price: '', stock: '' })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Добавить товар</h1>
        <a href="/seller/dashboard" className="text-sm text-muted-foreground hover:text-orange-500">
          ← Панель
        </a>
      </div>

      <div className="border rounded-lg p-2 bg-yellow-50 text-yellow-800 text-sm px-4 py-3">
        Новые товары проходят модерацию администратором перед публикацией.
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4 border rounded-lg p-6">
        <div className="space-y-1">
          <label className="text-sm font-medium">Название товара</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border rounded px-3 py-2 text-sm"
            placeholder="Цемент М500, 50кг"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Описание</label>
          <textarea
            name="description"
            value={form.description}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, description: e.target.value }))
            }
            required
            rows={3}
            className="w-full border rounded px-3 py-2 text-sm resize-none"
            placeholder="Подробное описание товара"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-sm font-medium">Цена (сум)</label>
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 text-sm"
              placeholder="75000"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Количество (шт.)</label>
            <input
              name="stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2 text-sm"
              placeholder="100"
            />
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? 'Отправка...' : 'Добавить товар'}
        </Button>
      </form>
    </div>
  )
}
