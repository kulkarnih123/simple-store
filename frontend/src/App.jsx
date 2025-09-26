import React from 'react'
import { Link } from 'react-router-dom'
import { CartProvider, useCart } from './store'

const Header = () => {
  const { totalQuantity } = useCart()
  return (
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',borderBottom:'1px solid #eee',position:'sticky',top:0,background:'#fff',zIndex:1}}>
      <Link to="/" style={{textDecoration:'none',color:'#111',fontWeight:700,fontSize:18}}>Simple Shop</Link>
      <Link to="/cart" style={{textDecoration:'none'}}>Cart ({totalQuantity})</Link>
    </header>
  )
}

export default function App({ children }) {
  return (
    <CartProvider>
      <Header />
      <Toast />
      <main style={{maxWidth:1000,margin:'0 auto',padding:16}}>{children}</main>
    </CartProvider>
  )
}

function Toast() {
  const { message } = useCart()
  if (!message) return null
  return (
    <div style={{
      position:'fixed',
      right:16,
      bottom:16,
      background:'#111827',
      color:'#fff',
      padding:'10px 14px',
      borderRadius:12,
      boxShadow:'0 6px 20px rgba(0,0,0,0.15)',
      zIndex:50
    }}>{message}</div>
  )
}


