import React, { useMemo, useState } from 'react'
import { useCart } from '../store'
import { placeOrder } from '../api'

export default function Cart() {
  const { items, totalPrice, dispatch, remove } = useCart()
  const [form, setForm] = useState({ firstName: '', lastName: '', address: '' })
  const [status, setStatus] = useState({ loading: false, error: '', success: '' })

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setStatus({ loading: true, error: '', success: '' })
    try {
      const res = await placeOrder({ ...form, items })
      dispatch({ type: 'clear' })
      setForm({ firstName: '', lastName: '', address: '' })
      setStatus({ loading: false, error: '', success: res.message + ` (Total ${res.total.toFixed(2)} Rs)` })
    } catch (err) {
      setStatus({ loading: false, error: err.message || 'Order failed', success: '' })
    }
  }

  return (
    <div style={{
      display:'grid',
      gridTemplateColumns:'repeat(auto-fit, minmax(320px, 1fr))',
      gap:24
    }}>
      <section style={{
        background:'#fff',
        border:'1px solid #eee',
        borderRadius:12,
        boxShadow:'0 1px 2px rgba(0,0,0,0.04)',
        padding:16
      }}>
        <h2 style={{marginTop:0}}>Cart</h2>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:12}}>
            {items.map(i => (
              <li key={i.id} style={{
                display:'grid',
                gridTemplateColumns:'1fr auto auto auto',
                gap:12,
                alignItems:'center',
                padding:12,
                border:'1px solid #f0f0f0',
                borderRadius:10,
                background:'#fafafa'
              }}>
                <div style={{minWidth:0}}>
                  <div style={{fontWeight:600}}>{i.name}</div>
                  <div style={{color:'#666'}}>{i.price.toFixed(2)} Rs</div>
                </div>
                <input
                  type="number"
                  min="1"
                  value={i.quantity}
                  onChange={e => dispatch({ type: 'setQty', id: i.id, quantity: Number(e.target.value) })}
                  style={{width:80,padding:'6px 8px',border:'1px solid #ddd',borderRadius:8}}
                />
                <div style={{fontWeight:600}}>${(i.price * i.quantity).toFixed(2)}</div>
                <button
                  onClick={() => remove(i.id)}
                  style={{
                    padding:'8px 12px',
                    borderRadius:8,
                    border:'1px solid #e5e5e5',
                    background:'#fff',
                    cursor:'pointer'
                  }}
                >Remove</button>
              </li>
            ))}
          </ul>
        )}
        <hr />
        <div style={{display:'flex',justifyContent:'space-between',fontSize:18}}>
          <strong>Total</strong>
          <strong>{totalPrice.toFixed(2)} Rs</strong>
        </div>
      </section>
      <section style={{
        background:'#fff',
        border:'1px solid #eee',
        borderRadius:12,
        boxShadow:'0 1px 2px rgba(0,0,0,0.04)',
        padding:16
      }}>
        <h2 style={{marginTop:0}}>Checkout</h2>
        <form onSubmit={submit} style={{display:'grid',gap:12}}>
          <label style={{display:'grid',gap:6}}>
            First name
            <input name="firstName" value={form.firstName} onChange={update} required style={{padding:'10px 12px',border:'1px solid #ddd',borderRadius:10}} />
          </label>
          <label style={{display:'grid',gap:6}}>
            Last name
            <input name="lastName" value={form.lastName} onChange={update} required style={{padding:'10px 12px',border:'1px solid #ddd',borderRadius:10}} />
          </label>
          <label style={{display:'grid',gap:6}}>
            Address
            <textarea name="address" value={form.address} onChange={update} required rows={3} style={{padding:'10px 12px',border:'1px solid #ddd',borderRadius:10}} />
          </label>
          <button
            type="submit"
            disabled={status.loading || items.length === 0}
            style={{
              padding:'12px 14px',
              border:'none',
              borderRadius:10,
              background: (status.loading || items.length === 0) ? '#c7d2fe' : '#4f46e5',
              color:'#fff',
              cursor: (status.loading || items.length === 0) ? 'not-allowed' : 'pointer',
              fontWeight:600
            }}
          >{status.loading ? 'Placing...' : 'Place Order'}</button>
          {status.error && <div style={{color:'crimson',background:'#fff5f5',border:'1px solid #ffd6d6',padding:10,borderRadius:8}}>{status.error}</div>}
          {status.success && <div style={{color:'#166534',background:'#ecfdf5',border:'1px solid #bbf7d0',padding:10,borderRadius:8}}>{status.success}</div>}
        </form>
      </section>
    </div>
  )
}


