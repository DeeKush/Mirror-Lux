import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs, updateDoc, doc, query, orderBy } from 'firebase/firestore'

const STATUSES = [
  'Pending', 'Confirmed', 'Packed', 'Shipped',
  'Out for Delivery', 'Delivered', 'Cancelled'
]

const STATUS_COLORS = {
  'Pending':         { bg: '#fff3e0', color: '#e65100' },
  'Confirmed':       { bg: '#e3f2fd', color: '#1565c0' },
  'Packed':          { bg: '#f3e5f5', color: '#6a1b9a' },
  'Shipped':         { bg: '#e8f5e9', color: '#2e7d32' },
  'Out for Delivery':{ bg: '#fce4ec', color: '#c62828' },
  'Delivered':       { bg: '#e8f5e9', color: '#1b5e20' },
  'Cancelled':       { bg: '#fafafa', color: '#757575' },
}

function StatusBadge({ status }) {
  const s = STATUS_COLORS[status] || { bg: '#f0f0f0', color: '#555' }
  return (
    <span style={{
      padding: '4px 10px',
      borderRadius: '12px',
      backgroundColor: s.bg,
      color: s.color,
      fontSize: '12px',
      fontWeight: 700,
    }}>
      {status || 'Pending'}
    </span>
  )
}

export default function OrderManager() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    setLoading(true)
    try {
      if (!db) return
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      const items = []
      snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() }))
      setOrders(items)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchOrders() }, [])

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { orderStatus: newStatus })
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, orderStatus: newStatus } : o))
    } catch (err) {
      console.error(err)
      alert('Failed to update order status.')
    }
  }

  if (loading) return <p>Loading orders...</p>

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Order Management</h2>

      {/* ─── DESKTOP: Table View ─── */}
      <div className="desktop-only" style={{ backgroundColor: '#fff', borderRadius: '12px', overflowX: 'auto', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ minWidth: '800px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #eaeaea' }}>
              <tr>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Order ID</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Customer</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Items</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Total</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>No orders found.</td></tr>
              ) : orders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '16px 20px', fontSize: '14px', fontFamily: 'monospace' }}>{order.id}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <div style={{ fontWeight: 600 }}>{order.address?.name || 'User'}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{order.address?.phone || ''}</div>
                  </td>
                  <td style={{ padding: '16px 20px', color: '#666', fontSize: '14px' }}>{order.items?.length || 0} items</td>
                  <td style={{ padding: '16px 20px', fontWeight: 600 }}>${Number(order.totalPrice || 0).toFixed(2)}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <select
                      value={order.orderStatus || 'Pending'}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #ccc', outline: 'none' }}
                    >
                      {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── MOBILE: Card View ─── */}
      <div className="mobile-only" style={{ flexDirection: 'column' }}>
        {orders.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '24px' }}>No orders found.</p>
        ) : orders.map(order => (
          <div key={order.id} className="admin-mobile-card">
            <div className="admin-mobile-card-header">
              <div>
                <div style={{ fontWeight: 700, fontSize: '15px' }}>{order.address?.name || 'Unknown User'}</div>
                {order.address?.phone && (
                  <div style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>{order.address.phone}</div>
                )}
              </div>
              <StatusBadge status={order.orderStatus || 'Pending'} />
            </div>

            <div className="admin-mobile-card-row">
              <span className="admin-mobile-card-label">Order ID</span>
              <span style={{ fontFamily: 'monospace', fontSize: '12px', color: '#555' }}>{String(order.id).slice(0, 16)}…</span>
            </div>

            <div className="admin-mobile-card-row">
              <span className="admin-mobile-card-label">Items</span>
              <span style={{ fontWeight: 600 }}>{order.items?.length || 0} item{(order.items?.length || 0) !== 1 ? 's' : ''}</span>
            </div>

            <div className="admin-mobile-card-row">
              <span className="admin-mobile-card-label">Total</span>
              <span style={{ fontWeight: 700, fontSize: '16px', color: 'var(--pink-dark)' }}>${Number(order.totalPrice || 0).toFixed(2)}</span>
            </div>

            <div style={{ paddingTop: '12px', borderTop: '1px solid #eaeaea' }}>
              <label style={{ fontSize: '13px', fontWeight: 600, color: '#555', display: 'block', marginBottom: '8px' }}>Update Status</label>
              <select
                value={order.orderStatus || 'Pending'}
                onChange={(e) => handleStatusChange(order.id, e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '8px',
                  border: '1px solid #e0e0e0',
                  outline: 'none',
                  fontSize: '14px',
                  minHeight: '44px',
                  backgroundColor: '#fff',
                }}
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
