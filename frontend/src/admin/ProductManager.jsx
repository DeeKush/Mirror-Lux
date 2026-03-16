import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs, deleteDoc, doc, setDoc } from 'firebase/firestore'
import { Link } from 'react-router-dom'
import { Trash, PencilSimple, Plus, UploadSimple } from '@phosphor-icons/react'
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

  useEffect(() => {
    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return
    try {
      await deleteDoc(doc(db, 'products', id))
      setProducts(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      console.error(err)
      alert("Error deleting product.")
    }
  }

  const handleMigrate = async () => {
    if (!window.confirm("This will upload all 17 hardcoded test products into your live Firebase Database. Only run this once! OK?")) return
    setLoading(true)
    try {
      for (const prod of legacyProducts) {
        await setDoc(doc(db, 'products', String(prod.id)), prod)
      }
      alert("Successfully seeded Firestore with mock products!")
      fetchProducts()
    } catch (err) {
      console.error(err)
      alert("Error seeding database.")
      setLoading(false)
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Product Management</h2>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={handleMigrate} className="btn btn-outline" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <UploadSimple size={18} /> Migrate Demo Products
          </button>
          <Link to="add" className="btn btn-primary" style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Plus size={18} /> Add Product
          </Link>
        </div>
      </div>

      {loading ? <p>Loading...</p> : (
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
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
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', backgroundColor: '#eee' }}>
                      {product.images?.[0] ? <img src={product.images[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : ''}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{product.name}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>{product.category}</div>
                    </div>
                  </td>
                  <td style={{ padding: '16px 20px', fontWeight: 600 }}>${(product.price || 0).toFixed(2)}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ 
                      padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 600,
                      backgroundColor: product.stock > 10 ? '#d4edda' : '#f8d7da',
                      color: product.stock > 10 ? '#155724' : '#721c24'
                    }}>
                      {product.stock} in stock
                    </span>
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
      )}
    </div>
  )
}
