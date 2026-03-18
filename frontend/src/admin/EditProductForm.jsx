import { useState, useEffect } from 'react'
import { db, storage } from '../lib/firebase'
import { doc, getDoc, updateDoc } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useNavigate, useParams } from 'react-router-dom'

export default function EditProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '', brand: '', category: 'makeup', price: '', originalPrice: '',
    description: '', stock: '', ingredients: '', tags: '', images: []
  })
  const [imageFile, setImageFile] = useState(null)
  const [shades, setShades] = useState([])

  useEffect(() => {
    async function fetchProduct() {
      if (!db || !id) return
      try {
        const docRef = doc(db, 'products', id)
        const snap = await getDoc(docRef)
        if (snap.exists()) {
          const data = snap.data()
          setFormData({
            name: data.name || '',
            brand: data.brand || '',
            category: data.category || 'makeup',
            price: data.price || '',
            originalPrice: data.originalPrice || '',
            description: data.description || '',
            stock: data.stock || '',
            ingredients: data.ingredients || '',
            tags: (data.tags || []).join(', '),
            images: data.images || []
          })
          setShades(data.shades || [])
        } else {
          alert("Product not found")
          navigate('/admin/products')
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id, navigate])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })
  const handleAddShade = () => setShades([...shades, { name: '', hex: '#000000' }])
  const handleShadeChange = (idx, field, value) => {
    const updated = [...shades]
    updated[idx][field] = value
    setShades(updated)
  }
  const removeShade = (idx) => setShades(shades.filter((_, i) => i !== idx))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      let imageUrls = formData.images
      if (imageFile && storage) {
        const storageRef = ref(storage, `products/${Date.now()}_${imageFile.name}`)
        const snapshot = await uploadBytes(storageRef, imageFile)
        const url = await getDownloadURL(snapshot.ref)
        imageUrls = [url] // Replace main image
      }

      const updates = {
        name: formData.name,
        brand: formData.brand,
        category: formData.category,
        description: formData.description,
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice) || Number(formData.price),
        stock: Number(formData.stock),
        ingredients: formData.ingredients,
        images: imageUrls,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        shades: shades.filter(s => s.name && s.hex)
      }

      await updateDoc(doc(db, 'products', id), updates)
      navigate('/admin/products')
    } catch (err) {
      console.error(err)
      alert('Failed to update product.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p>Loading product...</p>

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <h2 style={{ marginBottom: '20px' }}>Edit Product : {formData.name}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Product Name</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Brand</label>
            <input required type="text" name="brand" value={formData.brand} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Category</label>
            <select name="category" value={formData.category} onChange={handleChange} style={{ width: '100%', padding: '10px' }}>
              <option value="skincare">Skincare</option>
              <option value="makeup">Makeup</option>
              <option value="haircare">Hair Care</option>
              <option value="fragrance">Fragrance</option>
              <option value="body">Body</option>
            </select>
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Price (₹)</label>
            <input required type="number" min="0" step="0.01" name="price" value={formData.price} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Stock Quantity</label>
            <input required type="number" min="0" name="stock" value={formData.stock} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Description</label>
           <textarea required name="description" value={formData.description} onChange={handleChange} style={{ width: '100%', padding: '10px', height: '120px' }} />
        </div>

        <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h4 style={{ margin: 0 }}>Product Shades</h4>
            <button type="button" onClick={handleAddShade} className="btn" style={{ padding: '6px 12px', fontSize: '13px' }}>+ Add Shade</button>
          </div>
          {shades.map((shade, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
              <input type="text" placeholder="Shade Name (e.g., Espresso Neutral)" value={shade.name} onChange={(e) => handleShadeChange(idx, 'name', e.target.value)} style={{ flex: 1, padding: '8px' }} />
              <input type="color" value={shade.hex} onChange={(e) => handleShadeChange(idx, 'hex', e.target.value)} style={{ width: '50px', height: '38px', padding: '0', border: '1px solid #ccc' }} />
              <button type="button" onClick={() => removeShade(idx)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>Remove</button>
            </div>
          ))}
          {shades.length === 0 && <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>No shades added.</p>}
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn btn-primary" disabled={saving} style={{ flex: 1 }}>{saving ? 'Saving...' : 'Save Product'}</button>
          <button type="button" onClick={() => navigate('/admin/products')} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
