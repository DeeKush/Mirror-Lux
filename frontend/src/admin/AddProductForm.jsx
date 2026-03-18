import { useState, useEffect, useRef } from 'react'
import { db, storage } from '../lib/firebase'
import { collection, setDoc, doc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useNavigate } from 'react-router-dom'
import { Sparkle, CheckCircle, Image as ImageIcon, UploadSimple, X } from '@phosphor-icons/react'
import ProductImageUploader from './ProductImageUploader'
import { extractProductDetails } from '../utils/aiParser'

function compressImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (event) => {
      const img = new Image()
      img.src = event.target.result
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let { width, height } = img
        const maxDim = 1200
        if (width > maxDim || height > maxDim) {
          if (width > height) { height = Math.round(height * (maxDim / width)); width = maxDim }
          else { width = Math.round(width * (maxDim / height)); height = maxDim }
        }
        canvas.width = width; canvas.height = height
        canvas.getContext('2d').drawImage(img, 0, 0, width, height)
        canvas.toBlob((blob) => resolve(new File([blob], file.name, { type: 'image/jpeg' })), 'image/jpeg', 0.85)
      }
    }
  })
}

function DisplayImagePicker({ productId, displayImage, onImageSet }) {
  const fileInputRef = useRef(null)
  const [uploading, setUploading] = useState(false)

  const handleFile = async (file) => {
    if (!file) return
    setUploading(true)
    try {
      const compressed = await compressImage(file)
      const storageRef = ref(storage, `products/${productId}/display_${Date.now()}.jpg`)
      const snap = await uploadBytes(storageRef, compressed)
      const url = await getDownloadURL(snap.ref)
      onImageSet(url)
    } catch (err) {
      console.error('Display image upload failed:', err)
      alert('Upload failed. Check your Firebase Storage CORS settings.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div style={{ border: '2px solid #e9d5ff', borderRadius: '12px', padding: '20px', backgroundColor: '#fdfaff' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div>
          <h4 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ImageIcon color="#a855f7" weight="fill" />
            Shop Display Image
          </h4>
          <p style={{ margin: '4px 0 0', fontSize: '13px', color: '#888' }}>
            This is the image customers see on product cards and in the shop. Keep it clean & attractive.
          </p>
        </div>
        {displayImage && (
          <button type="button" onClick={() => onImageSet('')}
            style={{ background: 'rgba(255,0,0,0.1)', border: 'none', borderRadius: '50%', width: '28px', height: '28px', cursor: 'pointer', color: '#ef4444', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={14} />
          </button>
        )}
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        {/* Live Preview */}
        <div style={{
          width: '120px', height: '140px', borderRadius: '10px', overflow: 'hidden',
          border: '2px dashed #d8b4fe', backgroundColor: '#f5f0ff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          position: 'relative'
        }}>
          {displayImage ? (
            <img src={displayImage} alt="Display" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ textAlign: 'center', color: '#c4b5fd', padding: '10px' }}>
              <ImageIcon size={32} />
              <p style={{ fontSize: '11px', margin: '4px 0 0' }}>No image</p>
            </div>
          )}
          {uploading && (
            <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 600, color: '#a855f7' }}>
              Uploading...
            </div>
          )}
        </div>

        <div style={{ flex: 1 }}>
          <input
            type="file" ref={fileInputRef} accept="image/*" style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files[0])}
          />
          <button type="button" onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="btn btn-outline"
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', marginBottom: '12px' }}>
            <UploadSimple size={16} />
            {uploading ? 'Uploading...' : displayImage ? 'Change Display Image' : 'Upload Display Image'}
          </button>

          {/* Quick-pick from AI scan images */}
          {!displayImage && (
            <div>
              <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px' }}>Or quick-pick from your scan images:</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[{ url: onImageSet._front, label: 'Front' }, { url: onImageSet._back, label: 'Back' }, { url: onImageSet._side, label: 'Side' }]
                  .filter(img => img.url)
                  .map((img) => (
                    <button key={img.label} type="button" onClick={() => onImageSet(img.url)}
                      style={{ border: '1px solid #d8b4fe', borderRadius: '6px', overflow: 'hidden', cursor: 'pointer', background: 'none', padding: 0 }}>
                      <img src={img.url} alt={img.label} style={{ width: '48px', height: '48px', objectFit: 'cover', display: 'block' }} />
                    </button>
                  ))
                }
              </div>
            </div>
          )}

          {displayImage && (
            <p style={{ fontSize: '12px', color: '#10b981', fontWeight: 600, margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
              <CheckCircle size={14} weight="fill" /> Display image ready
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default function AddProductForm() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [productId, setProductId] = useState('')
  const [displayImage, setDisplayImage] = useState('')

  const [formData, setFormData] = useState({
    name: '', brand: '', category: 'makeup', price: '', originalPrice: '',
    description: '', stock: '', ingredients: '', tags: ''
  })
  const [images, setImages] = useState({ front: '', back: '', side: '', gallery: [] })
  const [shades, setShades] = useState([])

  useEffect(() => {
    const newDocRef = doc(collection(db, 'products'))
    setProductId(newDocRef.id)
  }, [])

  const handleUploadComplete = async (uploadedImages) => {
    setImages(uploadedImages)
    // Default the display image to the front shot as a helpful starting point
    if (uploadedImages.front) setDisplayImage(uploadedImages.front)
    setStep(2)

    try {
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
      if (extracted.shades) setShades(extracted.shades)
    } catch (err) {
      console.error('AI processing failed', err)
    } finally {
      setStep(3)
    }
  }

  // Attach the scan image URLs to the setter so DisplayImagePicker can use them for quick-pick
  const handleSetDisplayImage = (url) => setDisplayImage(url)
  handleSetDisplayImage._front = images.front
  handleSetDisplayImage._back = images.back
  handleSetDisplayImage._side = images.side

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })
  const handleAddShade = () => setShades([...shades, { name: '', hex: '#000000' }])
  const handleShadeChange = (idx, field, value) => {
    const updated = [...shades]; updated[idx][field] = value; setShades(updated)
  }
  const removeShade = (idx) => setShades(shades.filter((_, i) => i !== idx))

  const handleFinalSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // Build a flat legacy-compatible images array: display image always first
      const flatImages = [
        displayImage,
        images.front,
        images.back,
        images.side,
        ...(images.gallery || [])
      ].filter(Boolean).filter((url, idx, arr) => arr.indexOf(url) === idx) // deduplicate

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
        images: flatImages,           // Flat array so ProductCard/ProductDetail works natively
        displayImage: displayImage,   // Explicit field for display priority
        scanImages: images,           // Preserved structured object for AI/audit trail
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        shades: shades.filter(s => s.name && s.hex),
        createdAt: serverTimestamp()
      }

      await setDoc(doc(db, 'products', productId), product)
      navigate('/admin/products')
    } catch (err) {
      console.error(err)
      alert('Failed to save product.')
    } finally {
      setLoading(false)
    }
  }

  // ==== STEP 1 ====
  if (step === 1) {
    return (
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ marginBottom: '20px' }}>Add New Product</h2>
        <ProductImageUploader productId={productId} onUploadComplete={handleUploadComplete} />
      </div>
    )
  }

  // ==== STEP 2 ====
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

  // ==== STEP 3: REVIEW & EDIT ====
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle color="#10b981" weight="fill" /> Review & Edit Details
        </h2>
        <span style={{ fontSize: '13px', color: '#666', backgroundColor: '#f0f0f0', padding: '4px 8px', borderRadius: '4px', display: 'flex', gap: '4px', alignItems: 'center' }}>
          <Sparkle size={14} color="#a855f7" weight="fill" /> AI Auto-Filled
        </span>
      </div>

      {/* AI Scan images strip */}
      <div style={{ marginBottom: '16px' }}>
        <p style={{ fontSize: '12px', color: '#888', marginBottom: '8px', fontWeight: 600 }}>📷 AI Scan Images (used for extraction only):</p>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {images.front && <img src={images.front} alt="Front" style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #eee', opacity: 0.7 }} />}
          {images.back && <img src={images.back} alt="Back" style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #eee', opacity: 0.7 }} />}
          {images.side && <img src={images.side} alt="Side" style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #eee', opacity: 0.7 }} />}
          {images.gallery?.map((img, i) => <img key={i} src={img} alt="Extra" style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #eee', opacity: 0.7 }} />)}
        </div>
      </div>

      <form onSubmit={handleFinalSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* ── Display Image Picker (the star of this update!) ── */}
        <DisplayImagePicker
          productId={productId}
          displayImage={displayImage}
          onImageSet={handleSetDisplayImage}
        />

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
