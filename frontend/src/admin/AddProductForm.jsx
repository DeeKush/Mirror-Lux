import { useState, useEffect } from 'react'
import { db } from '../lib/firebase'
import { collection, setDoc, doc, serverTimestamp } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'
import { Sparkle, CheckCircle } from '@phosphor-icons/react'
import ProductImageUploader from './ProductImageUploader'
import { extractProductDetails } from '../utils/aiParser'

export default function AddProductForm() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Upload, 2: AI Analyzing, 3: Review & Edit
  const [loading, setLoading] = useState(false)
  const [productId, setProductId] = useState('')
  
  const [formData, setFormData] = useState({
    name: '', brand: '', category: 'makeup', price: '', originalPrice: '',
    description: '', stock: '', ingredients: '', tags: ''
  })
  const [images, setImages] = useState({ front: '', back: '', side: '', gallery: [] })
  const [shades, setShades] = useState([])

  useEffect(() => {
    // Pre-generate productId so Storage knows exactly where to upload files
    const newDocRef = doc(collection(db, 'products'))
    setProductId(newDocRef.id)
  }, [])

  const handleUploadComplete = async (uploadedImages) => {
    setImages(uploadedImages)
    setStep(2) // Move to AI Analyzing state
    
    try {
      // Execute the simulated AI Parsing function
      const extracted = await extractProductDetails(uploadedImages)
      setFormData(prev => ({
        ...prev,
        name: extracted.name || '',
        brand: extracted.brand || '',
        category: extracted.category || 'makeup',
        description: extracted.description || '',
        price: extracted.price || '',
        originalPrice: extracted.price || '',
        stock: extracted.stock || '',
        ingredients: extracted.ingredients || '',
        tags: extracted.tags || ''
      }))
      if (extracted.shades) {
        setShades(extracted.shades)
      }
    } catch (err) {
      console.error("AI processing failed", err)
    } finally {
      setStep(3) // Advance to Review Step
    }
  }

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleAddShade = () => setShades([...shades, { name: '', hex: '#000000' }])
  const handleShadeChange = (idx, field, value) => {
    const updated = [...shades]; updated[idx][field] = value; setShades(updated);
  }
  const removeShade = (idx) => setShades(shades.filter((_, i) => i !== idx))

  const handleFinalSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // Assemble final product structure with the new structured 'images' object
      const product = {
        name: formData.name,
        brand: formData.brand,
        category: formData.category,
        description: formData.description,
        price: Number(formData.price),
        originalPrice: Number(formData.originalPrice) || Number(formData.price),
        stock: Number(formData.stock),
        ingredients: formData.ingredients,
        rating: 0,
        reviews: 0,
        images: images, // Saves the actual object { front, back, side, gallery }
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        shades: shades.filter(s => s.name && s.hex),
        createdAt: serverTimestamp()
      }

      // Overwrite the pre-created ID slot in the DB
      await setDoc(doc(db, 'products', productId), product)
      navigate('/admin/products')
    } catch (err) {
      console.error(err)
      alert('Failed to save product.')
    } finally {
      setLoading(false)
    }
  }

  // ==== STEP 1 UI ====
  if (step === 1) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '20px' }}>Add New Product</h2>
        <ProductImageUploader productId={productId} onUploadComplete={handleUploadComplete} />
      </div>
    )
  }

  // ==== STEP 2 UI ====
  if (step === 2) {
    return (
      <div style={{ maxWidth: '800px', margin: '40px auto', textAlign: 'center', padding: '60px', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ animation: 'spin 2s linear infinite', display: 'inline-block', color: 'var(--pink-dark)', marginBottom: '16px' }}>
          <Sparkle size={48} weight="fill" />
        </div>
        <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
        <h3>AI is analyzing your product images...</h3>
        <p style={{ color: '#666' }}>Extracting details, identifying shades, and generating descriptions.</p>
      </div>
    )
  }

  // ==== STEP 3 UI (REVIEW & EDIT) ====
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle color="#10b981" weight="fill" /> Review & Edit Details
        </h2>
        <span style={{ fontSize: '13px', color: '#666', backgroundColor: '#f0f0f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', gap: '4px', alignItems: 'center' }}>
          <Sparkle size={14} color="#a855f7" weight="fill"/> AI Auto-Filled
        </span>
      </div>
      
      {/* Uploaded Images Preview Strip */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', marginBottom: '24px' }}>
         {images.front && <img src={images.front} alt="Front View" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #eee' }} />}
         {images.back && <img src={images.back} alt="Back View" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #eee' }} />}
         {images.side && <img src={images.side} alt="Side View" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #eee' }} />}
         {images.gallery?.map((img, i) => <img key={i} src={img} alt="Extra" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #eee' }} />)}
      </div>

      <form onSubmit={handleFinalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Product Name</label>
            <input required type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Brand</label>
            <input required type="text" name="brand" value={formData.brand} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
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
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Price ($)</label>
            <input required type="number" min="0" step="0.01" name="price" value={formData.price} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Stock Quantity</label>
            <input required type="number" min="0" name="stock" value={formData.stock} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
          </div>
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Ingredients</label>
           <textarea name="ingredients" value={formData.ingredients} onChange={handleChange} style={{ width: '100%', padding: '10px', height: '80px' }} />
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Tags (comma separated)</label>
           <input type="text" name="tags" value={formData.tags} onChange={handleChange} style={{ width: '100%', padding: '10px' }} />
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontWeight: 600 }}>Description</label>
           <textarea required name="description" value={formData.description} onChange={handleChange} style={{ width: '100%', padding: '10px', height: '120px' }} />
        </div>

        <div style={{ backgroundColor: '#fdfaff', border: '1px solid #e9d5ff', padding: '20px', borderRadius: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkle color="#a855f7" weight="fill" /> Detected Product Shades
            </h4>
            <button type="button" onClick={handleAddShade} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '13px' }}>+ Add Custom Shade</button>
          </div>
          {shades.map((shade, idx) => (
            <div key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '10px' }}>
              <input type="text" placeholder="Shade Name" value={shade.name} onChange={(e) => handleShadeChange(idx, 'name', e.target.value)} style={{ flex: 1, padding: '8px' }} />
              <input type="color" value={shade.hex} onChange={(e) => handleShadeChange(idx, 'hex', e.target.value)} style={{ width: '50px', height: '38px', padding: '0', border: '1px solid #ccc' }} />
              <button type="button" onClick={() => removeShade(idx)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600 }}>Remove</button>
            </div>
          ))}
          {shades.length === 0 && <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>No shades found by AI (optional).</p>}
        </div>

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1, padding: '14px' }}>
            {loading ? 'Publishing...' : 'Confirm & Save Product'}
          </button>
          <button type="button" onClick={() => navigate('/admin/products')} className="btn btn-outline" style={{ flex: 1 }}>Discard Draft</button>
        </div>
      </form>
    </div>
  )
}
