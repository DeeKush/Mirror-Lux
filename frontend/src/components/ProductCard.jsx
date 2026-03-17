import { Link } from 'react-router-dom'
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
  const { addToCart, updateQuantity, toggleWishlist, isInWishlist, getProductReviewStats, cart } = useStore()
  const inWish = isInWishlist(product.id)
  const reviewStats = getProductReviewStats(product)
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  const cartItem = cart?.find(i => i.id === product.id)
  const cartQty = cartItem ? cartItem.quantity : 0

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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            {cartQty > 0 && (
              <button
                className="qty-btn minus"
                aria-label="Decrease quantity"
                onClick={() => updateQuantity(product.id, cartQty - 1)}
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'var(--gray-100)',
                  color: 'var(--pink-dark)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.2rem',
                  boxShadow: 'var(--shadow-xs)',
                  transition: 'all var(--transition)',
                  marginRight: 2
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </button>
            )}
            <button className="add-cart-btn" onClick={() => addToCart(product)} aria-label="Add to cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              {cartQty > 0 && <span className="cart-qty-badge">{cartQty}</span>}
            </button>
          </div>
        </div>
      </div>

    </div>
  )
}
