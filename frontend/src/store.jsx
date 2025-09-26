import React, { createContext, useContext, useMemo, useReducer, useState, useRef } from 'react'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const { product } = action
      const existing = state.items.find(i => i.id === product.id)
      let items
      if (existing) {
        items = state.items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      } else {
        items = [...state.items, { ...product, quantity: 1 }]
      }
      return { ...state, items }
    }
    case 'remove': {
      const items = state.items.filter(i => i.id !== action.id)
      return { ...state, items }
    }
    case 'setQty': {
      const { id, quantity } = action
      const items = state.items.map(i => i.id === id ? { ...i, quantity } : i)
      return { ...state, items }
    }
    case 'clear':
      return { items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const [message, setMessage] = useState('')
  const hideTimerRef = useRef(null)

  const notify = (text) => {
    setMessage(text)
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => setMessage(''), 1800)
  }

  const add = (product) => {
    dispatch({ type: 'add', product })
    notify('Item added to cart')
  }

  const remove = (id) => {
    dispatch({ type: 'remove', id })
    notify('Item removed from cart')
  }

  const value = useMemo(() => {
    const totalQuantity = state.items.reduce((n, i) => n + i.quantity, 0)
    const totalPrice = state.items.reduce((n, i) => n + i.quantity * i.price, 0)
    return { items: state.items, dispatch, totalQuantity, totalPrice, add, remove, message }
  }, [state, message])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}


