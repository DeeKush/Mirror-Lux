import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/currency'
import { applyImageFallback } from '../utils/media'
import './ProductCard.css'

function StarRating({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(s => (
        <svg
          key={s}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill={s <= Math.round(rating) ? 'var(--gold)' : 'var(--gray-200)'}
          stroke="none"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ))}
    </div>
  )
}

export default function ProductCard({ product, style }) {
  const { addToCart, toggleWishlist, isInWishlist, getProductReviewStats } = useStore()
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const inWish = isInWishlist(product.id)
  const reviewStats = getProductReviewStats(product)
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  useEffect(() => {
    if (!quickViewOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onEsc = (e) => {
      if (e.key === 'Escape') setQuickViewOpen(false)
    }

    document.addEventListener('keydown', onEsc)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onEsc)
    }
  }, [quickViewOpen])

  return (
    <div className="product-card" style={style}>
      {/* Image */}
      <div className="card-image">
        <Link to={`/products/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            onError={(e) => applyImageFallback(e, product.images[1])}
          />
        </Link>

        {/* Badges */}
        <div className="card-badges">
          {product.tags.includes('new') && <span className="badge badge-gold">New</span>}
          {product.tags.includes('bestseller') && <span className="badge badge-pink">Best Seller</span>}
          {product.tags.includes('luxury') && <span className="badge badge-nude">Luxury</span>}
          {discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
        </div>

        {/* Wishlist */}
        <button
          className={`wish-btn ${inWish ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label={inWish ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={inWish ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>

        {/* Quick Add overlay */}
        <div className="card-overlay">
          <div className="overlay-actions">
            <button
              className="btn btn-outline-white quick-view"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                setQuickViewOpen(true)
              }}
            >
              Quick View
            </button>
            <button className="btn btn-primary quick-add" onClick={() => addToCart(product)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
              Quick Add
            </button>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="card-info">
        <div className="card-meta">
          <span className="brand">{product.brand}</span>
          <span className="category">{product.category}</span>
        </div>

        <Link to={`/products/${product.id}`} className="card-name">{product.name}</Link>

        <div className="card-rating">
          <StarRating rating={reviewStats.rating} />
          <span className="review-count">({reviewStats.reviews})</span>
        </div>

        <div className="card-footer">
          <div className="price-group">
            <span className="price">{formatINR(product.price)}</span>
            {discount > 0 && <span className="original-price">{formatINR(product.originalPrice)}</span>}
          </div>
          <button className="add-cart-btn" onClick={() => addToCart(product)} aria-label="Add to cart">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>

      {quickViewOpen && (
        <div className="quick-view-modal" onClick={() => setQuickViewOpen(false)}>
          <div
            className="quick-view-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} quick view`}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="quick-view-close" onClick={() => setQuickViewOpen(false)} aria-label="Close quick view">✕</button>
            <img
              src={product.images[0]}
              alt={product.name}
              className="quick-view-image"
              onError={(e) => applyImageFallback(e, product.images[1])}
            />
            <p className="quick-view-brand">{product.brand}</p>
            <h3>{product.name}</h3>
            <p className="quick-view-desc">{product.description}</p>
            <div className="quick-view-price-row">
              <span className="price">{formatINR(product.price)}</span>
              {discount > 0 && <span className="original-price">{formatINR(product.originalPrice)}</span>}
            </div>
            <div className="quick-view-actions">
              <button
                className="btn btn-primary"
                onClick={() => {
                  addToCart(product)
                  setQuickViewOpen(false)
                }}
              >
                Add to Cart
              </button>
              <Link to={`/products/${product.id}`} className="btn btn-outline" onClick={() => setQuickViewOpen(false)}>
                View Details
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
