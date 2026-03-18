import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs, deleteDoc, doc, setDoc } from 'firebase/firestore'
import { Link } from 'react-router-dom'
import { Trash, PencilSimple, Plus, UploadSimple } from '@phosphor-icons/react'
import { formatINR } from '../utils/currency'
import { products as legacyProducts } from '../data/products'

export default function ProductManager() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    setLoading(true)
    try {
      if (!db) return
      const snapshot = await getDocs(collection(db, 'products'))
      const items = []
      snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() }))
      setProducts(items)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchProducts() }, [])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return
    try {
      await deleteDoc(doc(db, 'products', id))
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      console.error(err)
      alert('Error deleting product.')
    }
  }

  const handleMigrate = async () => {
    if (!window.confirm('This will upload all 17 hardcoded test products into your live Firebase Database. Only run this once! OK?')) return
    setLoading(true)
    try {
      for (const prod of legacyProducts) {
        await setDoc(doc(db, 'products', String(prod.id)), prod)
      }
      alert('Successfully seeded Firestore with mock products!')
      fetchProducts()
    } catch (err) {
      console.error(err)
      alert('Error seeding database.')
      setLoading(false)
    }
  }

  const stockBadge = (stock) => ({
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '12px',
    fontWeight: 600,
    backgroundColor: stock > 10 ? '#d4edda' : '#f8d7da',
    color: stock > 10 ? '#155724' : '#721c24',
  })

  return (
    <div>
      {/* ── Page Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <h2>Product Management</h2>
        {/* Desktop action buttons */}
        <div className="desktop-only" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button onClick={handleMigrate} className="btn btn-outline" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <UploadSimple size={18} /> Migrate Demo Products
          </button>
          <Link to="add" className="btn btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Plus size={18} /> Add Product
          </Link>
        </div>
        {/* Mobile: only show migrate btn in header; FAB handles Add */}
        <div className="mobile-only" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={handleMigrate} className="btn btn-outline" style={{ display: 'flex', gap: '6px', alignItems: 'center', fontSize: '13px', padding: '8px 12px', minHeight: '44px' }}>
            <UploadSimple size={16} /> Migrate
          </button>
        </div>
      </div>

      {loading ? <p>Loading...</p> : (
        <>
          {/* ─── DESKTOP: Table View ─── */}
          <div className="desktop-only" style={{ backgroundColor: '#fff', borderRadius: '12px', overflowX: 'auto', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ minWidth: '700px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead style={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #eaeaea' }}>
                  <tr>
                    <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Product</th>
                    <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Price</th>
                    <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Stock</th>
                    <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr><td colSpan="4" style={{ padding: '20px', textAlign: 'center' }}>No products found.</td></tr>
                  ) : products.map(product => (
                    <tr key={product.id} style={{ borderBottom: '1px solid #eaeaea' }}>
                      <td style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#eee', flexShrink: 0 }}>
                          {product.images?.[0] ? <img src={product.images[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" /> : ''}
                        </div>
                        <div>
                          <div style={{ fontWeight: 600 }}>{product.name}</div>
                          <div style={{ fontSize: '12px', color: '#666' }}>{product.category}</div>
                        </div>
                      </td>
                      <td style={{ padding: '16px 20px', fontWeight: 600 }}>{formatINR(product.price || 0)}</td>
                      <td style={{ padding: '16px 20px' }}>
                        <span style={stockBadge(product.stock)}>{product.stock} in stock</span>
                      </td>
                      <td style={{ padding: '16px 20px', textAlign: 'right' }}>
                        <Link to={`edit/${product.id}`} className="icon-btn" style={{ marginRight: '8px', color: '#3b82f6' }} title="Edit">
                          <PencilSimple size={20} />
                        </Link>
                        <button className="icon-btn" style={{ color: '#ef4444' }} onClick={() => handleDelete(product.id)} title="Delete">
                          <Trash size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ─── MOBILE: Card View ─── */}
          <div className="mobile-only" style={{ flexDirection: 'column' }}>
            {products.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#888', padding: '24px' }}>No products found.</p>
            ) : products.map(product => (
              <div key={product.id} className="admin-mobile-card">
                <div className="admin-mobile-card-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '52px', height: '52px', borderRadius: '10px', overflow: 'hidden', backgroundColor: '#f0f0f0', flexShrink: 0 }}>
                      {product.images?.[0]
                        ? <img src={product.images[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} loading="lazy" />
                        : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#bbb', fontSize: '20px' }}>📦</div>
                      }
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '15px', lineHeight: 1.3 }}>{product.name}</div>
                      <div style={{ fontSize: '12px', color: '#888', textTransform: 'capitalize', marginTop: '2px' }}>{product.category}</div>
                    </div>
                  </div>
                  <span style={stockBadge(product.stock)}>{product.stock} in stock</span>
                </div>

                <div className="admin-mobile-card-row">
                  <span className="admin-mobile-card-label">Price</span>
                  <span style={{ fontWeight: 700, fontSize: '16px', color: 'var(--pink-dark)' }}>{formatINR(product.price || 0)}</span>
                </div>

                <div className="admin-mobile-card-actions">
                  <Link
                    to={`edit/${product.id}`}
                    className="btn btn-outline"
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', minHeight: '44px', fontSize: '14px' }}
                  >
                    <PencilSimple size={16} weight="bold" /> Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(product.id)}
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', minHeight: '44px', fontSize: '14px', border: '1px solid #f8d7da', borderRadius: '8px', backgroundColor: '#fff8f8', color: '#dc3545', cursor: 'pointer', fontWeight: 600 }}
                  >
                    <Trash size={16} weight="bold" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ─── Mobile FAB: Add Product ─── */}
      <Link to="add" className="admin-fab mobile-only" title="Add Product" style={{ textDecoration: 'none' }}>
        <Plus size={26} weight="bold" />
      </Link>
    </div>
  )
}
