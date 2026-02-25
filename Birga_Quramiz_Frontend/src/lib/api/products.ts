import { apiFetch } from './client'
import type { Product, PaginatedResponse } from '@/types'

export function getProducts(page = 1, limit = 12) {
  return apiFetch<PaginatedResponse<Product>>(
    `/products?page=${page}&limit=${limit}`
  )
}

export function createProduct(data: {
  name: string
  description: string
  price: number
  stock: number
}) {
  return apiFetch<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function getPendingProducts() {
  return apiFetch<Product[]>('/products/admin/pending')
}

export function approveProduct(id: string) {
  return apiFetch<Product>(`/products/admin/approve/${id}`, {
    method: 'POST',
  })
}
