import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import App from './App'
import Products from './pages/Products'
import Cart from './pages/Cart'

const Root = () => (
  <BrowserRouter>
    <App>
      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </App>
  </BrowserRouter>
)

createRoot(document.getElementById('root')).render(<Root />)


