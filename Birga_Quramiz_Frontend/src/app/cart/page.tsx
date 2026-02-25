'use client'

import { createOrder } from '@/lib/api/orders'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cartStore'

export default function CartPage() {
  const router = useRouter()
  const { items, removeItem, updateQuantity, clearCart } = useCartStore()

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  const handleCheckout = async () => {
    try {
      if (items.length === 0) {
        alert('Корзина пуста')
        return
      }

      const order = await createOrder({
        items: items.map((item) => ({
          productId: item.id, // ⚠ должен быть UUID из backend
          quantity: item.quantity,
        })),
      })

      clearCart()

      router.push('/orders')
    } catch (error) {
      console.error('Ошибка создания заказа:', error)
      alert('Ошибка при создании заказа')
    }
  }

  if (items.length === 0) {
    return <div className="p-10">Корзина пуста</div>
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Корзина</h1>

      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border p-4 rounded"
        >
          <div>
            <p className="font-semibold">{item.name}</p>
            <p>{item.price} сум</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                updateQuantity(item.id, item.quantity - 1)
              }
            >
              -
            </button>

            <span>{item.quantity}</span>

            <button
              onClick={() =>
                updateQuantity(item.id, item.quantity + 1)
              }
            >
              +
            </button>

            <button
              onClick={() => removeItem(item.id)}
              className="text-red-500"
            >
              Удалить
            </button>
          </div>
        </div>
      ))}

      <div className="flex justify-between text-lg font-bold">
        <span>Итого:</span>
        <span>{total} сум</span>
      </div>

      <button
        className="bg-orange-500 text-white px-6 py-3 rounded"
        onClick={handleCheckout}
      >
        Оформить заказ
      </button>
    </div>
  )
}