import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../api'
import { useCart } from '../store'

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { add } = useCart()

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((err) => setError(err.message || 'Failed to load products'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{display:'grid',gap:12}}>
      <div style={{height:12,width:180,background:'#eee',borderRadius:8}} />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(220px,1fr))',gap:16}}>
        {Array.from({ length: 6 }).map((_,i) => (
          <div key={i} style={{border:'1px solid #eee',borderRadius:10,padding:12,background:'#fff'}}>
            <div style={{width:'100%',height:140,background:'#f3f4f6',borderRadius:8}} />
            <div style={{height:12,width:'70%',background:'#eee',borderRadius:8,marginTop:12}} />
            <div style={{height:12,width:'50%',background:'#eee',borderRadius:8,marginTop:8}} />
          </div>
        ))}
      </div>
    </div>
  )
  if (error) return <p style={{color:'crimson',background:'#fff5f5',border:'1px solid #ffd6d6',padding:10,borderRadius:8}}>{error}</p>

  return (
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(230px,1fr))',gap:18}}>
      {products.map((p) => (
        <article key={p.id} style={{
          border:'1px solid #eee',
          borderRadius:12,
          overflow:'hidden',
          display:'flex',
          flexDirection:'column',
          background:'#fff',
          boxShadow:'0 1px 2px rgba(0,0,0,0.04)'
        }}>
          <div style={{position:'relative'}}>
            <img src={p.image} alt={p.name} style={{width:'100%',height:160,objectFit:'cover'}} />
            <span style={{position:'absolute',bottom:8,left:8,background:'rgba(17,24,39,0.75)',color:'#fff',padding:'4px 8px',borderRadius:8,fontSize:12}}>
              {p.price.toFixed(2)} Rs
            </span>
          </div>
          <div style={{padding:12,display:'flex',flexDirection:'column',gap:8,flex:1}}>
            <h3 style={{margin:0,fontSize:16}}>{p.name}</h3>
            <p style={{margin:0, color:'#6b7280',flex:1}}>{p.description}</p>
            <button
              onClick={() => add(p)}
              style={{
                marginTop:8,
                padding:'10px 12px',
                border:'1px solid #e5e7eb',
                borderRadius:10,
                background:'#111827',
                color:'#fff',
                cursor:'pointer',
                fontWeight:600
              }}
            >Add to Cart</button>
          </div>
        </article>
      ))}
    </div>
  )
}


