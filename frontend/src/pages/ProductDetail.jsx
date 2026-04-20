import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'
import { formatINR } from '../utils/currency'
import { applyImageFallback } from '../utils/media'
import { getInventoryMeta } from '../services/inventoryService'
import VirtualTryOnStudio from '../components/VirtualTryOnStudio'
import { ProductDetailSkeleton } from '../components/Skeleton'
import './ProductDetail.css'

function StarRating({ rating, interactive = false, onRate }) {
  const [hovered, setHovered] = useState(0)
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(s => (
        <svg
          key={s}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={(interactive ? (hovered || rating) : rating) >= s ? 'var(--gold)' : 'var(--gray-200)'}
          stroke="none"
          style={{ cursor: interactive ? 'pointer' : 'default' }}
          onMouseEnter={() => interactive && setHovered(s)}
          onMouseLeave={() => interactive && setHovered(0)}
          onClick={() => interactive && onRate && onRate(s)}
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    addRecentlyViewed,
    recentlyViewed,
    addProductReview,
    removeProductReview,
    updateProductReview,
    getProductReviews,
    user,
    customProducts,
    addStockAlert,
    submitIssueReport,
    hasPurchased,
  } = useStore()

  const catalog = [...products, ...customProducts]
  const product = catalog.find(p => p.id === parseInt(id, 10))

  const [activeImage, setActiveImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: '',
    comment: '',
    name: '',
    place: '',
    skinType: 'Normal',
    photo: '',
  })
  const [editingReviewId, setEditingReviewId] = useState(null)
  const [reviewFilters, setReviewFilters] = useState({ skinType: 'all', verifiedOnly: false, withPhotos: false })
  const [shadeInput, setShadeInput] = useState({ undertone: 'Neutral', depth: 'Medium' })
  const [cameraOn, setCameraOn] = useState(() => localStorage.getItem('virtualTryOnEnabled') === 'true')
  const [showIssueForm, setShowIssueForm] = useState(false)
  const [issueForm, setIssueForm] = useState({ issueType: 'Quality issue', details: '', email: user?.email || '', proofImage: '' })
  const [socialProof] = useState(() => ({ viewing: Math.floor(Math.random() * 22) + 9, soldToday: Math.floor(Math.random() * 50) + 10 }))

  const [loading, setLoading] = useState(!product)

  useEffect(() => {
    if (product) {
      setLoading(false)
    } else {
      const timer = setTimeout(() => setLoading(false), 800)
      return () => clearTimeout(timer)
    }
  }, [product])

  if (loading) {
    return <ProductDetailSkeleton />
  }

  if (!product) {
    return (
      <div className="not-found container">
        <span>😕</span>
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn btn-primary">Back to Shop</Link>
      </div>
    )
  }
  const inWish = isInWishlist(product.id)
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  const galleryImages = [...new Set(product.images)]

  const related = catalog.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const viewed = recentlyViewed.filter(p => p.id !== product.id).slice(0, 4)
  const customReviews = getProductReviews(product.id)
  const inventoryMeta = getInventoryMeta(product.stock)
  const goodFor = product.tags.includes('new')
    ? ['Brightening', 'Uneven tone']
    : ['Hydration', 'Daily routine']
  const computedRating = customReviews.length
    ? ((product.rating * product.reviews) + customReviews.reduce((sum, item) => sum + item.rating, 0)) / (product.reviews + customReviews.length)
    : product.rating

  useEffect(() => {
    if (product) addRecentlyViewed(product)
  }, [product?.id, addRecentlyViewed])

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product)
  }

  const handleSubmitReview = (e) => {
    e.preventDefault()
    if (!reviewForm.title.trim() || !reviewForm.comment.trim()) {
      return
    }

    if (editingReviewId) {
      updateProductReview(product.id, {
        id: editingReviewId,
        ...reviewForm,
        name: reviewForm.name.trim() || user?.name || 'Beauty Lover',
      })
      setEditingReviewId(null)
    } else {
      addProductReview(product.id, {
        ...reviewForm,
        name: reviewForm.name.trim() || user?.name || 'Beauty Lover',
      })
    }

    setReviewForm({ rating: 5, title: '', comment: '', name: '', place: '', skinType: 'Normal', photo: '' })
  }

  const handleIssueSubmit = (e) => {
    e.preventDefault()
    const submitted = submitIssueReport(product, issueForm)
    if (submitted) {
      setIssueForm({ issueType: 'Quality issue', details: '', email: user?.email || '', proofImage: '' })
      setShowIssueForm(false)
    }
  }

  const filteredReviews = customReviews.filter((review) => {
    if (reviewFilters.skinType !== 'all' && review.skinType !== reviewFilters.skinType) return false
    if (reviewFilters.verifiedOnly && !review.verifiedBuyer) return false
    if (reviewFilters.withPhotos && !review.photo) return false
    return true
  })

  const shadeSuggestion = useMemo(() => {
    const map = {
      Fair: { Cool: 'Porcelain Rose', Warm: 'Ivory Gold', Neutral: 'Fair Linen' },
      Light: { Cool: 'Petal Beige', Warm: 'Honey Light', Neutral: 'Soft Beige' },
      Medium: { Cool: 'Golden Beige', Warm: 'Warm Sand', Neutral: 'Natural Beige' },
      Tan: { Cool: 'Caramel Rose', Warm: 'Sun Tan', Neutral: 'Tan Neutral' },
      Deep: { Cool: 'Cocoa Cool', Warm: 'Rich Amber', Neutral: 'Espresso Neutral' },
    }
    return map[shadeInput.depth]?.[shadeInput.undertone] || 'Universal Glow'
  }, [shadeInput])

  const ingredientNotes = useMemo(() => {
    const glossary = {
      hyaluronic: 'Hydrates and plumps skin',
      niacinamide: 'Helps improve texture and tone',
      vitamin: 'Supports brightening and antioxidant care',
      ceramide: 'Strengthens skin barrier',
      peptide: 'Supports firmness and elasticity',
      salicylic: 'Gently exfoliates and unclogs pores',
    }

    return Object.entries(glossary).filter(([key]) => product.ingredients.toLowerCase().includes(key))
  }, [product.ingredients])

  // Only allow review/report if user purchased this product
  const canReviewOrReport = user && hasPurchased && hasPurchased(product.id)

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb container">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to="/products">Products</Link>
        <span>/</span>
        <Link to={`/products?category=${product.category}`}>{product.category}</Link>
        <span>/</span>
        <span className="current">{product.name}</span>
      </div>

      {/* Main content */}
      <div className="product-detail container">

        {/* Images */}
        <div className="pd-images">
          <div className="main-image">
            <img
              src={galleryImages[activeImage]}
              alt={product.name}
              onError={(e) => applyImageFallback(e, galleryImages[(activeImage + 1) % galleryImages.length])}
            />
            {discount > 0 && <span className="pd-discount-badge">-{discount}%</span>}
          </div>
          {galleryImages.length > 1 && (
            <div className="image-thumbs">
              {galleryImages.map((img, i) => (
                <button
                  key={i}
                  className={`thumb ${activeImage === i ? 'active' : ''}`}
                  onClick={() => setActiveImage(i)}
                >
                  <img src={img} alt={`View ${i + 1}`} onError={(e) => applyImageFallback(e, galleryImages[0])} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="pd-info">
          {/* Brand & Tags */}
          <div className="pd-meta">
            <Link to={`/products?category=${product.category}`} className="pd-brand">{product.brand}</Link>
            <div className="pd-tags">
              {product.tags.map(tag => (
                <span key={tag} className={`badge badge-${tag === 'new' ? 'gold' : tag === 'luxury' ? 'nude' : 'pink'}`}>{tag}</span>
              ))}
            </div>
          </div>

          <h1 className="pd-name">{product.name}</h1>

          {/* Rating */}
          <div className="pd-rating">
            <StarRating rating={computedRating} />
            <span className="rating-value">{computedRating.toFixed(1)}</span>
            <span className="rating-count">({product.reviews + customReviews.length} reviews)</span>
          </div>
          <p className="social-proof">🔥 {socialProof.viewing} people are viewing this right now • {socialProof.soldToday} sold today</p>

          {/* Price */}
          <div className="pd-price">
            <span className="pd-current-price">{formatINR(product.price)}</span>
            {discount > 0 && (
              <>
                <span className="pd-original-price">{formatINR(product.originalPrice)}</span>
                <span className="pd-savings">Save {formatINR(product.originalPrice - product.price)}</span>
              </>
            )}
          </div>

          {/* Short description */}
          <p className="pd-short-desc">{product.description}</p>

          {/* Stock */}
          <div className={`pd-stock ${product.stock <= 10 ? 'low' : ''}`}>
            {product.stock > 0
              ? <>✓ In Stock {product.stock <= 10 && <span className="low-stock-msg">— Only {product.stock} left!</span>}</>
              : '✕ Out of Stock'
            }
            {inventoryMeta.restockEta && <p className="restock-hint">{inventoryMeta.restockEta}</p>}
            {product.stock <= 0 && (
              <button className="btn btn-outline waitlist-btn" onClick={() => addStockAlert(product)}>
                Notify Me When Back In Stock
              </button>
            )}
          </div>

          <div className="good-for-wrap">
            <strong>Good For:</strong>
            <div className="good-for-tags">
              {goodFor.map((item) => <span key={item} className="badge badge-nude">{item}</span>)}
            </div>
          </div>

          <div className="pd-purchase-card">
            {/* Quantity + Actions */}
            <div className="pd-actions">
              <div className="quantity-control" aria-label="Quantity selector">
                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</button>
              </div>

              <button
                className="btn btn-primary add-to-cart-main"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                Add to Cart
              </button>

              <button
                className={`wish-action-btn ${inWish ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Wishlist"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={inWish ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>

            {/* Delivery info */}
            <div className="pd-delivery-info">
              <div className="delivery-item">
                <span>🚚</span>
                <span>Free delivery on orders over ₹5,000</span>
              </div>
              <div className="delivery-item">
                <span>↩️</span>
                <span>Free 30-day returns</span>
              </div>
              <div className="delivery-item">
                <span>🔒</span>
                <span>Secure checkout</span>
              </div>
              <button
                className="btn btn-outline issue-toggle-btn"
                onClick={() => setShowIssueForm((prev) => !prev)}
                disabled={!canReviewOrReport}
                title={canReviewOrReport ? '' : 'You can only report an issue after purchasing this product.'}
              >
                {showIssueForm ? 'Close Issue Form' : 'Report Product Issue'}
              </button>
            </div>

            <div className="pd-trust-badges">
              <span className="pd-trust-badge">🚚 Free Delivery</span>
              <span className="pd-trust-badge">🔒 Secure Checkout</span>
              <span className="pd-trust-badge">↺ 30-Day Return</span>
            </div>
          </div>

          {showIssueForm && canReviewOrReport && (
            <form className="issue-report-card" onSubmit={handleIssueSubmit}>
              <h4>Tell us what went wrong</h4>
              <p>Use this if product quality, packaging, shade match, or listing information has any problem.</p>
              <div className="issue-quick-points">
                <span>24h review queue</span>
                <span>Shade and formula guidance</span>
                <Link to="/support">Open Support Center</Link>
              </div>
              <select value={issueForm.issueType} onChange={(e) => setIssueForm((prev) => ({ ...prev, issueType: e.target.value }))}>
                {['Quality issue', 'Damaged packaging', 'Wrong product info', 'Allergic reaction', 'Other'].map((option) => <option key={option}>{option}</option>)}
              </select>
              <input
                type="email"
                placeholder="Your email"
                value={issueForm.email}
                onChange={(e) => setIssueForm((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
              <textarea
                rows={4}
                placeholder="Describe the issue in detail"
                value={issueForm.details}
                onChange={(e) => setIssueForm((prev) => ({ ...prev, details: e.target.value }))}
                required
              />
              <label className="issue-upload-field">
                <span>Upload proof photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (!file) return
                    const reader = new FileReader()
                    reader.onload = () => setIssueForm((prev) => ({ ...prev, proofImage: String(reader.result || '') }))
                    reader.readAsDataURL(file)
                  }}
                />
              </label>
              {issueForm.proofImage && <img className="issue-proof-preview" src={issueForm.proofImage} alt="Issue proof" />}
              <button className="btn btn-primary" type="submit">Submit Report</button>
            </form>
          )}

          {product.category === 'makeup' && (
            <div className="shade-finder">
              <h4>Shade Finder</h4>
              <div className="shade-controls">
                <select value={shadeInput.depth} onChange={(e) => setShadeInput((prev) => ({ ...prev, depth: e.target.value }))}>
                  {['Fair', 'Light', 'Medium', 'Tan', 'Deep'].map((option) => <option key={option}>{option}</option>)}
                </select>
                <select value={shadeInput.undertone} onChange={(e) => setShadeInput((prev) => ({ ...prev, undertone: e.target.value }))}>
                  {['Cool', 'Warm', 'Neutral'].map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>
              <p>Recommended shade: <strong>{shadeSuggestion}</strong></p>
              <button className="btn btn-outline" onClick={() => setCameraOn((prev) => {
                const nextState = !prev;
                localStorage.setItem('virtualTryOnEnabled', nextState ? 'true' : 'false');
                return nextState;
              })}>
                {cameraOn ? 'Close Virtual Try-On' : 'Try On Virtually'}
              </button>
              <VirtualTryOnStudio shadeSuggestion={shadeSuggestion} isActive={cameraOn} />
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="pd-tabs-section container">
        <div className="pd-tabs">
          {['description', 'ingredients', 'howToUse', 'reviews'].map(tab => (
            <button
              key={tab}
              className={`pd-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === 'description' ? 'Description' : tab === 'ingredients' ? 'Ingredients' : tab === 'howToUse' ? 'How to Use' : 'Reviews'}
            </button>
          ))}
        </div>
        <div className="pd-tab-content">
          {activeTab === 'description' && <p>{product.description}</p>}
          {activeTab === 'ingredients' && (
            <div className="ingredients-tab">
              <p>{product.ingredients}</p>
              {ingredientNotes.length > 0 && (
                <div className="ingredient-notes">
                  {ingredientNotes.map(([name, note]) => (
                    <article key={name} className="ingredient-note-chip">
                      <strong>{name}</strong>
                      <span>{note}</span>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
          {activeTab === 'howToUse' && <p>{product.howToUse}</p>}
          {activeTab === 'reviews' && (
            <div className="reviews-tab">
              {canReviewOrReport ? (
                <form className="review-form" onSubmit={handleSubmitReview}>
                  <h3>Write a Review</h3>
                  <div className="review-grid">
                    <label>
                      Your Name
                      <input
                        value={reviewForm.name}
                        onChange={(e) => setReviewForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder={user?.name || 'Beauty Lover'}
                      />
                    </label>
                    <label>
                      Review Title
                      <input
                        value={reviewForm.title}
                        onChange={(e) => setReviewForm((prev) => ({ ...prev, title: e.target.value }))}
                        required
                      />
                    </label>
                    <label>
                      Place/City
                      <input
                        value={reviewForm.place}
                        onChange={(e) => setReviewForm((prev) => ({ ...prev, place: e.target.value }))}
                        placeholder="e.g. Mumbai, Delhi, Bangalore"
                        required
                      />
                    </label>
                  </div>
                  <label>
                    Rating
                    <StarRating
                      rating={reviewForm.rating}
                      interactive
                      onRate={(rating) => setReviewForm((prev) => ({ ...prev, rating }))}
                    />
                  </label>
                  <label>
                    Review
                    <textarea
                      value={reviewForm.comment}
                      onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                      rows={4}
                      required
                    />
                  </label>
                  <label>
                    Skin Type
                    <select value={reviewForm.skinType} onChange={(e) => setReviewForm((prev) => ({ ...prev, skinType: e.target.value }))}>
                      {['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'].map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                  <label>
                    Photo (optional)
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        if (!file) return
                        const reader = new FileReader()
                        reader.onload = () => setReviewForm((prev) => ({ ...prev, photo: String(reader.result || '') }))
                        reader.readAsDataURL(file)
                      }}
                    />
                  </label>
                  <button className="btn btn-primary" type="submit">{editingReviewId ? 'Update Review' : 'Submit Review'}</button>
                </form>
              ) : (
                <div className="review-purchase-required">
                  <p>You can only write a review after purchasing this product.</p>
                </div>
              )}

              <div className="review-filters">
                <select value={reviewFilters.skinType} onChange={(e) => setReviewFilters((prev) => ({ ...prev, skinType: e.target.value }))}>
                  <option value="all">All Skin Types</option>
                  {['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'].map((option) => <option key={option}>{option}</option>)}
                </select>
                <label><input type="checkbox" checked={reviewFilters.verifiedOnly} onChange={(e) => setReviewFilters((prev) => ({ ...prev, verifiedOnly: e.target.checked }))} /> Verified only</label>
                <label><input type="checkbox" checked={reviewFilters.withPhotos} onChange={(e) => setReviewFilters((prev) => ({ ...prev, withPhotos: e.target.checked }))} /> With photos</label>
              </div>

              <div className="review-list">
                {filteredReviews.length === 0 && (
                  <p className="empty-review">No user reviews yet. Be the first to share your experience.</p>
                )}
                {filteredReviews.map((review) => (
                  <article className="review-card" key={review.id}>
                    <div className="review-header">
                      <span className="review-author">{review.name}</span>
                      {review.place && <span className="review-place">{review.place}</span>}
                    </div>
                    <div className="review-head">
                      <div>
                        <h4>{review.title}</h4>
                        <p>by {review.name}</p>
                      </div>
                      <div className="review-right">
                        <StarRating rating={review.rating} />
                        <small>{new Date(review.createdAt).toLocaleDateString()}</small>
                      </div>
                    </div>
                    <p>{review.comment}</p>
                    {review.photo && <img className="review-photo" src={review.photo} alt="Review upload" />}
                    <div className="review-card-actions">
                      {review.verifiedBuyer && <span className="badge badge-gold">Verified Buyer</span>}
                      <button
                        className="review-delete-btn"
                        onClick={() => removeProductReview(product.id, review.id)}
                      >
                        Delete
                      </button>
                      <button
                        className="review-edit-btn"
                        onClick={() => {
                          setEditingReviewId(review.id)
                          setReviewForm({
                            rating: review.rating,
                            title: review.title,
                            comment: review.comment,
                            name: review.name,
                            skinType: review.skinType || 'Normal',
                            photo: review.photo || '',
                          })
                        }}
                      >
                        Edit
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="related-section container">
          <div className="section-title">
            <h2>You May Also Like</h2>
            <p className="subtitle">Hand-picked recommendations</p>
            <div className="title-divider" />
          </div>
          <div className="products-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {viewed.length > 0 && (
        <section className="related-section container">
          <div className="section-title">
            <h2>Recently Viewed</h2>
            <p className="subtitle">Pick up where you left off</p>
            <div className="title-divider" />
          </div>
          <div className="products-grid">
            {viewed.map(p => <ProductCard key={`viewed-${p.id}`} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
