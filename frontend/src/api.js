const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export async function fetchProducts() {
  const res = await fetch(`${BASE_URL}/api/products`)
  if (!res.ok) throw new Error('Failed to load products')
  return res.json()
}

export async function placeOrder(order) {
  const res = await fetch(`${BASE_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data?.message || 'Order failed')
  return data
}


