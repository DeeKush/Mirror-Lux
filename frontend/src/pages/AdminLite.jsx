import { useState } from 'react'
import { useStore } from '../context/StoreContext'
import './AdminLite.css'

export default function AdminLite() {
  const { addCustomProduct, addCustomPromo, customProducts, customPromos } = useStore()
  const [productForm, setProductForm] = useState({
    name: '',
    brand: 'ZaraBeauty',
    category: 'skincare',
    price: 35,
    originalPrice: 45,
    stock: 20,
    description: '',
    ingredients: 'To be updated',
    howToUse: 'Use as directed',
    images: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200&q=80',
  })

  const [promoForm, setPromoForm] = useState({
    code: '',
    type: 'percent',
    value: 10,
    minSubtotal: 20,
    oneTime: true,
    expiresAt: '2028-12-31',
  })

  return (
    <section className="admin-page container">
      <h1>Admin Lite</h1>
      <p className="admin-note">Local dashboard for managing demo products and promo codes.</p>

      <div className="admin-grid">
        <article className="admin-card">
          <h2>Add Product</h2>
          <div className="admin-form-grid">
            <input placeholder="Product name" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} />
            <input placeholder="Brand" value={productForm.brand} onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })} />
            <input placeholder="Category" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} />
            <input type="number" placeholder="Price" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })} />
            <input type="number" placeholder="Original Price" value={productForm.originalPrice} onChange={(e) => setProductForm({ ...productForm, originalPrice: Number(e.target.value) })} />
            <input type="number" placeholder="Stock" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: Number(e.target.value) })} />
            <input placeholder="Image URL" value={productForm.images} onChange={(e) => setProductForm({ ...productForm, images: e.target.value })} />
            <textarea placeholder="Description" value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} />
          </div>
          <button
            className="btn btn-primary"
            onClick={() => addCustomProduct({
              ...productForm,
              tags: ['new'],
              images: [productForm.images],
            })}
          >
            Save Product
          </button>
          <p className="admin-count">Custom products: {customProducts.length}</p>
        </article>

        <article className="admin-card">
          <h2>Add Promo</h2>
          <div className="admin-form-grid">
            <input placeholder="Code" value={promoForm.code} onChange={(e) => setPromoForm({ ...promoForm, code: e.target.value.toUpperCase() })} />
            <select value={promoForm.type} onChange={(e) => setPromoForm({ ...promoForm, type: e.target.value })}>
              <option value="percent">Percent</option>
              <option value="shipping">Shipping</option>
            </select>
            <input type="number" placeholder="Value" value={promoForm.value} onChange={(e) => setPromoForm({ ...promoForm, value: Number(e.target.value) })} />
            <input type="number" placeholder="Minimum subtotal" value={promoForm.minSubtotal} onChange={(e) => setPromoForm({ ...promoForm, minSubtotal: Number(e.target.value) })} />
            <input type="date" value={promoForm.expiresAt} onChange={(e) => setPromoForm({ ...promoForm, expiresAt: e.target.value })} />
            <label className="admin-check">
              <input type="checkbox" checked={promoForm.oneTime} onChange={(e) => setPromoForm({ ...promoForm, oneTime: e.target.checked })} />
              One-time usage
            </label>
          </div>
          <button className="btn btn-primary" onClick={() => addCustomPromo(promoForm)}>Save Promo</button>
          <p className="admin-count">Custom promos: {customPromos.length}</p>
        </article>
      </div>
    </section>
  )
}
