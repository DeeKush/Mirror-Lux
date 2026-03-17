import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs, addDoc, deleteDoc, updateDoc, doc } from 'firebase/firestore'
import { Trash, CheckCircle, XCircle, Tag } from '@phosphor-icons/react'

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '8px',
  border: '1px solid #e0e0e0',
  fontSize: '14px',
  outline: 'none',
  minHeight: '44px',
  boxSizing: 'border-box',
}

export default function CouponManager() {
  const [coupons, setCoupons] = useState([])
  const [loading, setLoading] = useState(true)
  const [newCoupon, setNewCoupon] = useState({ code: '', discountType: 'percentage', discountValue: '', maxUses: '' })

  const fetchCoupons = async () => {
    setLoading(true)
    try {
      if (!db) return
      const snapshot = await getDocs(collection(db, 'coupons'))
      const items = []
      snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() }))
      setCoupons(items)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchCoupons() }, [])

  const handleAddCoupon = async (e) => {
    e.preventDefault()
    if (!newCoupon.code.trim()) return
    try {
      const payload = {
        code: newCoupon.code.toUpperCase(),
        discountType: newCoupon.discountType,
        discountValue: Number(newCoupon.discountValue),
        maxUses: Number(newCoupon.maxUses) || 100,
        usedCount: 0,
        active: true
      }
      const ref = await addDoc(collection(db, 'coupons'), payload)
      setCoupons([...coupons, { id: ref.id, ...payload }])
      setNewCoupon({ code: '', discountType: 'percentage', discountValue: '', maxUses: '' })
    } catch (err) {
      alert('Failed to create coupon')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'coupons', id))
      setCoupons(prev => prev.filter(c => c.id !== id))
    } catch (err) {
      console.error(err)
    }
  }

  const toggleStatus = async (coupon) => {
    try {
      const nextStatus = !coupon.active
      await updateDoc(doc(db, 'coupons', coupon.id), { active: nextStatus })
      setCoupons(prev => prev.map(c => c.id === coupon.id ? { ...c, active: nextStatus } : c))
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <p>Loading coupons...</p>

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Coupon Management</h2>

      {/* ── Create Coupon Form ── */}
      <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
        <h4 style={{ marginBottom: '16px' }}>Create New Coupon</h4>

        <form onSubmit={handleAddCoupon}>
          {/* Desktop: horizontal row */}
          <div className="desktop-only" style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '150px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Code</label>
              <input required type="text" value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value})} placeholder="e.g. WELCOME10" style={{ ...inputStyle }} />
            </div>
            <div style={{ width: '140px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Type</label>
              <select value={newCoupon.discountType} onChange={e => setNewCoupon({...newCoupon, discountType: e.target.value})} style={{ ...inputStyle }}>
                <option value="percentage">% Off</option>
                <option value="fixed">$ Off</option>
              </select>
            </div>
            <div style={{ width: '120px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Value ({newCoupon.discountType === 'fixed' ? '$' : '%'})</label>
              <input required type="number" value={newCoupon.discountValue} onChange={e => setNewCoupon({...newCoupon, discountValue: e.target.value})} placeholder="10" style={{ ...inputStyle }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 20px', minHeight: '44px' }}>Add Coupon</button>
          </div>

          {/* Mobile: vertical stack */}
          <div className="mobile-only" style={{ flexDirection: 'column', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Coupon Code</label>
              <input required type="text" value={newCoupon.code} onChange={e => setNewCoupon({...newCoupon, code: e.target.value})} placeholder="e.g. WELCOME10" style={{ ...inputStyle }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Discount Type</label>
              <select value={newCoupon.discountType} onChange={e => setNewCoupon({...newCoupon, discountType: e.target.value})} style={{ ...inputStyle }}>
                <option value="percentage">% Percentage Off</option>
                <option value="fixed">$ Fixed Amount Off</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                Value ({newCoupon.discountType === 'fixed' ? '$' : '%'})
              </label>
              <input required type="number" value={newCoupon.discountValue} onChange={e => setNewCoupon({...newCoupon, discountValue: e.target.value})} placeholder="10" style={{ ...inputStyle }} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', minHeight: '48px', fontSize: '15px', fontWeight: 700 }}>
              + Add Coupon
            </button>
          </div>
        </form>
      </div>

      {/* ─── DESKTOP: Coupon Table ─── */}
      <div className="desktop-only" style={{ backgroundColor: '#fff', borderRadius: '12px', overflowX: 'auto', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ minWidth: '700px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #eaeaea' }}>
              <tr>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Code</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Discount</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Usage</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.length === 0 ? (
                <tr><td colSpan="5" style={{ padding: '20px', textAlign: 'center' }}>No active coupons.</td></tr>
              ) : coupons.map(coupon => (
                <tr key={coupon.id} style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600, fontFamily: 'monospace', fontSize: '16px', color: 'var(--pink-dark)' }}>{coupon.code}</td>
                  <td style={{ padding: '16px 20px', fontWeight: 600 }}>
                    {coupon.discountType === 'percentage' ? `${coupon.discountValue}%` : `$${coupon.discountValue}`}
                  </td>
                  <td style={{ padding: '16px 20px', color: '#666' }}>{coupon.usedCount || 0} / {coupon.maxUses}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <button onClick={() => toggleStatus(coupon)} style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', color: coupon.active ? '#155724' : '#666' }}>
                      {coupon.active ? <CheckCircle size={20} weight="fill" color="#10b981"/> : <XCircle size={20} color="#9ca3af"/>}
                      {coupon.active ? 'Active' : 'Disabled'}
                    </button>
                  </td>
                  <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                    <button className="icon-btn" style={{ color: '#ef4444' }} onClick={() => handleDelete(coupon.id)} title="Delete Coupon">
                      <Trash size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── MOBILE: Coupon Card View ─── */}
      <div className="mobile-only" style={{ flexDirection: 'column' }}>
        {coupons.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '24px' }}>No coupons yet. Create one above.</p>
        ) : coupons.map(coupon => (
          <div key={coupon.id} className="admin-mobile-card">
            <div className="admin-mobile-card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: 'var(--pink-light)', padding: '8px', borderRadius: '8px' }}>
                  <Tag size={20} color="var(--pink-dark)" weight="bold" />
                </div>
                <span style={{ fontFamily: 'monospace', fontSize: '18px', fontWeight: 800, color: 'var(--pink-dark)' }}>
                  {coupon.code}
                </span>
              </div>
              <span style={{
                padding: '4px 10px',
                borderRadius: '12px',
                backgroundColor: coupon.active ? '#e8f5e9' : '#fafafa',
                color: coupon.active ? '#2e7d32' : '#9e9e9e',
                fontSize: '12px',
                fontWeight: 700,
              }}>
                {coupon.active ? '● Active' : '○ Disabled'}
              </span>
            </div>

            <div className="admin-mobile-card-row">
              <span className="admin-mobile-card-label">Discount</span>
              <span style={{ fontWeight: 700, fontSize: '16px' }}>
                {coupon.discountType === 'percentage' ? `${coupon.discountValue}% Off` : `$${coupon.discountValue} Off`}
              </span>
            </div>

            <div className="admin-mobile-card-row">
              <span className="admin-mobile-card-label">Usage</span>
              <span style={{ fontWeight: 600, color: '#555' }}>{coupon.usedCount || 0} / {coupon.maxUses} uses</span>
            </div>

            <div className="admin-mobile-card-actions">
              <button
                onClick={() => toggleStatus(coupon)}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  minHeight: '44px',
                  border: `1px solid ${coupon.active ? '#c8e6c9' : '#e0e0e0'}`,
                  borderRadius: '8px',
                  backgroundColor: coupon.active ? '#f1f8e9' : '#fafafa',
                  color: coupon.active ? '#2e7d32' : '#757575',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                {coupon.active ? <XCircle size={16} /> : <CheckCircle size={16} weight="fill" />}
                {coupon.active ? 'Disable' : 'Enable'}
              </button>
              <button
                onClick={() => handleDelete(coupon.id)}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  minHeight: '44px',
                  border: '1px solid #f8d7da',
                  borderRadius: '8px',
                  backgroundColor: '#fff8f8',
                  color: '#dc3545',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                <Trash size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
