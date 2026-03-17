import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/currency'
import { applyImageFallback } from '../utils/media'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import './Cart.css'

export default function Cart() {
  const navigate = useNavigate()
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal, customProducts } = useStore()
  const [promoCode, setPromoCode] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

  const discount = promoApplied ? cartTotal * 0.1 : 0
  const shipping = cartTotal >= 50 ? 0 : 5.99
  const finalTotal = cartTotal - discount + shipping
  const catalog = Object.values([...products, ...customProducts].reduce((acc, p) => { acc[p.id?.toString()] = p; return acc; }, {}))
  const cartCategories = [...new Set(cart.map((item) => item.category))]
  const recommendations = catalog
    .filter((item) => cartCategories.includes(item.category) && !cart.some((cartItem) => cartItem.id === item.id))
    .slice(0, 4)

  const handlePromo = () => {
    if (promoCode.toUpperCase() === 'ZARA10') {
      setPromoApplied(true)
    }
  }

  const handleCheckout = () => {
    navigate('/checkout', {
      state: {
        couponCode: promoApplied ? 'ZARA10' : '',
      },
    })
  }

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container empty-cart-inner">
          <div className="empty-bag-icon">🛍️</div>
          <h2>Your Cart is Empty</h2>
          <p>Looks like you haven't added anything yet. Discover our luxurious beauty collection!</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">

      <div className="cart-header">
        <div className="container">
          <h1>Shopping Cart</h1>
          <p>{cart.length} item{cart.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      <div className="container cart-body">
        {/* Items */}
        <div className="cart-items">
          <div className="cart-items-header">
            <span>Product</span>
            <span>Quantity</span>
            <span>Price</span>
            <span>Total</span>
            <span />
          </div>

          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <div className="ci-product">
                <Link to={`/products/${item.id}`}>
                  <img src={item.images[0]} alt={item.name} onError={applyImageFallback} />
                </Link>
                <div className="ci-info">
                  <span className="ci-brand">{item.brand}</span>
                  <Link to={`/products/${item.id}`} className="ci-name">{item.name}</Link>
                  <span className="ci-category">{item.category}</span>
                </div>
              </div>

              <div className="ci-qty">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>

              <div className="ci-price">{formatINR(item.price)}</div>

              <div className="ci-total">{formatINR(item.price * item.quantity)}</div>

              <button
                className="ci-remove"
                onClick={() => removeFromCart(item.id)}
                aria-label="Remove"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
          ))}

          <div className="cart-actions">
            <button className="btn btn-outline" onClick={clearCart}>Clear Cart</button>
            <Link to="/products" className="btn btn-outline">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary */}
        <div className="cart-summary">
          <h3>Order Summary</h3>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatINR(cartTotal)}</span>
          </div>

          {promoApplied && (
            <div className="summary-row discount">
              <span>Promo (ZARA10)</span>
              <span>−{formatINR(discount)}</span>
            </div>
          )}

          <div className="summary-row">
            <span>Shipping</span>
            <span className={shipping === 0 ? 'free' : ''}>{shipping === 0 ? 'FREE' : formatINR(shipping)}</span>
          </div>

          {cartTotal < 50 && (
            <p className="free-shipping-hint">
              Add {formatINR(50 - cartTotal)} more for free shipping
            </p>
          )}

          <div className="summary-divider" />

          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(finalTotal)}</span>
          </div>

          {/* Promo */}
          <div className="promo-section">
            <input
              type="text"
              placeholder="Promo code (try ZARA10)"
              value={promoCode}
              onChange={e => setPromoCode(e.target.value)}
              disabled={promoApplied}
            />
            <button
              className="btn btn-outline"
              onClick={handlePromo}
              disabled={promoApplied}
            >
              {promoApplied ? '✓ Applied' : 'Apply'}
            </button>
          </div>

          <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
            Proceed to Checkout
          </button>

          <div className="secure-badges">
            <span>🔒 Secure Checkout</span>
            <span>SSL Encrypted</span>
          </div>

          <div className="payment-methods">
            <span>UPI</span>
            <span>RuPay</span>
            <span>NetBanking</span>
            <span>Paytm</span>
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <section className="container cart-recommendations" style={{ marginTop: '8rem' }}>
          <div className="section-title">
            <h2>Frequently Bought Together</h2>
            <p className="subtitle">Smart picks based on your cart</p>
            <div className="title-divider" />
          </div>
          <div className="products-grid">
            {recommendations.map((item) => <ProductCard key={`cart-rec-${item.id}`} product={item} />)}
          </div>
        </section>
      )}
    </div>
  )
}
