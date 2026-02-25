import { apiFetch } from './client'
import type { Order, PaginatedResponse, OrderStatus } from '@/types'

export function createOrder(data: { items: { productId: string; quantity: number }[] }) {
  return apiFetch<Order>('/orders', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function payOrder(id: string) {
  return apiFetch<Order>(`/orders/${id}/pay`, { method: 'POST' })
}

export function getMyOrders(params?: { status?: OrderStatus; page?: number; limit?: number }) {
  const query = new URLSearchParams()
  if (params?.status) query.set('status', params.status)
  if (params?.page) query.set('page', String(params.page))
  if (params?.limit) query.set('limit', String(params.limit))
  const qs = query.toString()
  return apiFetch<PaginatedResponse<Order>>(`/orders/my${qs ? `?${qs}` : ''}`)
}

export function deliverOrder(id: string) {
  return apiFetch<Order>(`/orders/${id}/deliver`, { method: 'POST' })
}

export function getSellerOrders(params?: { status?: OrderStatus; page?: number; limit?: number }) {
  const query = new URLSearchParams()
  if (params?.status) query.set('status', params.status)
  if (params?.page) query.set('page', String(params.page))
  if (params?.limit) query.set('limit', String(params.limit))
  const qs = query.toString()
  return apiFetch<PaginatedResponse<Order>>(`/orders/seller${qs ? `?${qs}` : ''}`)
}

export function confirmOrder(id: string) {
  return apiFetch<Order>(`/orders/${id}/confirm`, { method: 'POST' })
}

export function shipOrder(id: string) {
  return apiFetch<Order>(`/orders/${id}/ship`, { method: 'POST' })
}

export function cancelOrder(id: string) {
  return apiFetch<{ message: string }>(`/orders/${id}/cancel`, { method: 'POST' })
}
