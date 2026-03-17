import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/currency'
import { applyImageFallback } from '../utils/media'
import { calcDiscount, suggestBestCoupon, validateCoupon } from '../services/promoService'
import { createRazorpayOrder, verifyPayment } from '../services/apiClient'
import { Spinner } from '../components/Skeleton'
import './Checkout.css'

function getAddressErrors(form) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  const phoneDigits = form.phone.replace(/\D/g, '')
  const pinDigits = form.pinCode.replace(/\D/g, '')

  return {
    fullName: !form.fullName.trim() ? 'Full name is required' : '',
    email: !form.email.trim()
      ? 'Email is required'
      : !emailRegex.test(form.email.trim())
        ? 'Please enter a valid email address'
        : '',
    phone: !phoneDigits
      ? 'Phone number is required'
      : phoneDigits.length !== 10
        ? 'Phone number must be exactly 10 digits'
        : '',
    line1: !form.line1.trim() ? 'Address line 1 is required' : '',
    city: !form.city.trim() ? 'City is required' : '',
    state: !form.state.trim() ? 'State is required' : '',
    pinCode: !pinDigits
      ? 'PIN code is required'
      : pinDigits.length !== 6
        ? 'PIN code must be exactly 6 digits'
        : '',
  }
}

export default function Checkout() {
  const { cart, user, placeOrder, usedCoupons, customPromos, paymentPreference, savedAddresses, savedCards } = useStore()
  const location = useLocation()

  const [paymentMethod, setPaymentMethod] = useState(paymentPreference || 'upi')
  const [couponCode, setCouponCode] = useState((location.state?.couponCode || '').toUpperCase())
  const [couponStatus, setCouponStatus] = useState('')
  const [couponStatusType, setCouponStatusType] = useState('error')
  const [appliedCoupon, setAppliedCoupon] = useState('')
  const [isPlacingOrder, setIsPlacingOrder] = useState(false)
  const [placedOrder, setPlacedOrder] = useState(null)
  const [selectedAddress, setSelectedAddress] = useState('new')
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)
  const [selectedCardId, setSelectedCardId] = useState(savedCards[0]?.id || null)
  const [giftWrap, setGiftWrap] = useState(false)
  const [giftMessage, setGiftMessage] = useState('')
  const [deliverySlot, setDeliverySlot] = useState('Anytime (9AM-9PM)')
  const [sampleChoice, setSampleChoice] = useState('Hydration Minis')
  const [form, setForm] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: '',
    line1: savedAddresses[0]?.line1 || '',
    line2: savedAddresses[0]?.line2 || '',
    city: savedAddresses[0]?.city || '',
    state: savedAddresses[0]?.state || '',
    pinCode: savedAddresses[0]?.pinCode || '',
    country: 'India',
  })

  const summary = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const shipping = subtotal >= 50 ? 0 : 5.99
    const { discount, shippingDiscount } = calcDiscount(subtotal, shipping, appliedCoupon, customPromos)
    const finalShipping = Math.max(0, shipping - shippingDiscount)
    const giftWrapFee = giftWrap ? 2 : 0
    const total = Math.max(0, subtotal - discount + finalShipping + giftWrapFee)

    return {
      subtotal,
      shipping,
      discount,
      shippingDiscount,
      finalShipping,
      giftWrapFee,
      total,
    }
  }, [cart, appliedCoupon, customPromos, giftWrap])

  const bestCoupon = useMemo(() => {
    return suggestBestCoupon({
      subtotal: summary.subtotal,
      shipping: summary.shipping,
      usedCoupons,
      customPromos,
    })
  }, [summary.subtotal, summary.shipping, usedCoupons, customPromos])

  const addressErrors = getAddressErrors(form)
  const isAddressValid = Object.values(addressErrors).every((message) => !message)

  const applyCoupon = () => {
    const result = validateCoupon(couponCode, {
      subtotal: summary.subtotal,
      usedCoupons,
      customPromos,
    })
    const normalized = result.normalized

    setCouponCode(normalized)
    setCouponStatus(result.message)
    setCouponStatusType(result.valid ? 'success' : 'error')
    setAppliedCoupon(result.valid ? normalized : '')
  }

  const onPlaceOrder = async (e) => {
    e.preventDefault()
    setAttemptedSubmit(true)
    if (!cart.length || !isAddressValid || isPlacingOrder) return

    setIsPlacingOrder(true)
    try {
      // Step 1: Get or mock an order ID from the backend
      const orderRes = await createRazorpayOrder(summary.total)
      if (!orderRes.success) throw new Error('Failed to initialize payment')

      // DEV MODE BYPASS: If window.Razorpay is not loaded (no real key), skip the modal
      // and place the order directly. This lets you test the full checkout flow locally.
      if (!window.Razorpay || !import.meta.env.VITE_RAZORPAY_KEY_ID) {
        console.warn('[DEV MODE] Razorpay not available — placing order directly without payment modal.')
        const order = placeOrder({
          address: { ...form, deliverySlot, giftMessage },
          paymentMethod: 'Mock Payment (Dev)',
          couponCode: appliedCoupon,
          discount: summary.discount,
          shipping: summary.finalShipping,
        })
        setPlacedOrder(order)
        return
      }

      // Step 2: Initialize Razorpay Checkout Options (production flow)
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderRes.order.amount,
        currency: 'INR',
        name: 'ZaraBeauty',
        description: 'Luxury Skincare Order',
        order_id: orderRes.order.id,
        handler: async function (response) {
          try {
            const verifyRes = await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })
            if (verifyRes.success) {
              const order = placeOrder({
                address: { ...form, deliverySlot, giftMessage },
                paymentMethod: 'Razorpay / UPI',
                couponCode: appliedCoupon,
                discount: summary.discount,
                shipping: summary.finalShipping,
                backendPaymentId: response.razorpay_payment_id,
              })
              setPlacedOrder(order)
            } else {
              alert('Payment verification failed. Please contact support.')
            }
          } catch (err) {
            console.error(err)
            alert('Error verifying payment.')
          }
        },
        prefill: { name: form.fullName, email: form.email, contact: form.phone },
        theme: { color: '#D8A48F' },
      }

      // Step 3: Open Razorpay Modal
      const rzp1 = new window.Razorpay(options)
      rzp1.on('payment.failed', function (response) {
        console.error(response.error);
        alert(`Payment Failed: ${response.error.description}`);
      });
      rzp1.open();

    } catch (error) {
      console.error("Order error", error);
      alert("Something went wrong initializing checkout.");
    } finally {
      setIsPlacingOrder(false)
    }
  }

  if (placedOrder) {
    return (
      <div className="checkout-page">
        <section className="checkout-confirmation container">
          <div className="confirm-icon">🎉</div>
          <h1>Order Confirmed</h1>
          <p>Your order has been placed successfully and is now being prepared.</p>
          <div className="confirm-meta">
            <p><strong>Order ID:</strong> {placedOrder.id}</p>
            <p><strong>Payment:</strong> {placedOrder.paymentMethod.toUpperCase()}</p>
            <p><strong>Total:</strong> {formatINR(placedOrder.summary.total)}</p>
            <p><strong>Delivery ETA:</strong> {placedOrder.eta}</p>
          </div>
          <div className="confirm-actions">
            <Link className="btn btn-primary" to="/products">Continue Shopping</Link>
            <Link className="btn btn-outline" to="/beauty-quiz">Take Beauty Quiz</Link>
          </div>
        </section>
      </div>
    )
  }

  if (!cart.length) {
    return (
      <div className="checkout-page">
        <section className="checkout-empty container">
          <h1>Your cart is empty</h1>
          <p>Add products to continue with checkout.</p>
          <Link className="btn btn-primary" to="/products">Shop Now</Link>
        </section>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <div className="container">
          <h1>Secure Checkout</h1>
          <p>Address, payment, and order review</p>
        </div>
      </div>

      <div className="container checkout-grid">
        <form className="checkout-form" onSubmit={onPlaceOrder}>
          <section className="checkout-card">
            <h2>Shipping Address</h2>
            {attemptedSubmit && !isAddressValid && (
              <p className="checkout-error-banner">Please fill all required address details before placing order.</p>
            )}
            {savedAddresses.length > 0 && (
              <div className="saved-address-pills">
                <button
                  type="button"
                  className={`addr-pill ${selectedAddress === 'new' ? 'active' : ''}`}
                  onClick={() => setSelectedAddress('new')}
                >
                  New Address
                </button>
                {savedAddresses.map((saved, index) => (
                  <button
                    key={`${saved.line1}-${saved.pinCode}-${index}`}
                    type="button"
                    className={`addr-pill ${selectedAddress === String(index) ? 'active' : ''}`}
                    onClick={() => {
                      setSelectedAddress(String(index))
                      setForm((prev) => ({ ...prev, ...saved }))
                    }}
                  >
                    Saved {index + 1}
                  </button>
                ))}
              </div>
            )}
            <div className="checkout-fields two-col">
              <label>
                Full Name
                <input
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  required
                  className={attemptedSubmit && addressErrors.fullName ? 'field-error' : ''}
                />
                {attemptedSubmit && addressErrors.fullName && <small className="field-error-text">{addressErrors.fullName}</small>}
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className={attemptedSubmit && addressErrors.email ? 'field-error' : ''}
                />
                {attemptedSubmit && addressErrors.email && <small className="field-error-text">{addressErrors.email}</small>}
              </label>
              <label>
                Phone
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                  required
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  className={attemptedSubmit && addressErrors.phone ? 'field-error' : ''}
                />
                {attemptedSubmit && addressErrors.phone && <small className="field-error-text">{addressErrors.phone}</small>}
              </label>
              <label>
                PIN Code
                <input
                  value={form.pinCode}
                  onChange={(e) => setForm({ ...form, pinCode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                  required
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  className={attemptedSubmit && addressErrors.pinCode ? 'field-error' : ''}
                />
                {attemptedSubmit && addressErrors.pinCode && <small className="field-error-text">{addressErrors.pinCode}</small>}
              </label>
            </div>
            <div className="checkout-fields">
              <label>
                Address Line 1
                <input
                  value={form.line1}
                  onChange={(e) => setForm({ ...form, line1: e.target.value })}
                  required
                  className={attemptedSubmit && addressErrors.line1 ? 'field-error' : ''}
                />
                {attemptedSubmit && addressErrors.line1 && <small className="field-error-text">{addressErrors.line1}</small>}
              </label>
              <label>
                Address Line 2 (Optional)
                <input value={form.line2} onChange={(e) => setForm({ ...form, line2: e.target.value })} />
              </label>
            </div>
            <div className="checkout-fields two-col">
              <label>
                City
                <input
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  required
                  className={attemptedSubmit && addressErrors.city ? 'field-error' : ''}
                />
                {attemptedSubmit && addressErrors.city && <small className="field-error-text">{addressErrors.city}</small>}
              </label>
              <label>
                State
                <input
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  required
                  className={attemptedSubmit && addressErrors.state ? 'field-error' : ''}
                />
                {attemptedSubmit && addressErrors.state && <small className="field-error-text">{addressErrors.state}</small>}
              </label>
            </div>
          </section>

          <section className="checkout-card">
            <h2>Payment Method</h2>
            <div className="payment-options">
              {[
                { value: 'upi', label: 'UPI' },
                { value: 'card', label: 'Credit / Debit Card' },
                { value: 'netbanking', label: 'NetBanking' },
                { value: 'cod', label: 'Cash on Delivery' },
              ].map((option) => (
                <label key={option.value} className={`pay-option ${paymentMethod === option.value ? 'active' : ''}`}>
                  <input type="radio" name="payment" value={option.value} checked={paymentMethod === option.value} onChange={(e) => setPaymentMethod(e.target.value)} />
                  {option.label}
                </label>
              ))}
            </div>

            {paymentMethod === 'card' && savedCards.length > 0 && (
              <div className="saved-card-pills">
                {savedCards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    className={`addr-pill ${selectedCardId === card.id ? 'active' : ''}`}
                    onClick={() => setSelectedCardId(card.id)}
                  >
                    {card.masked}
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="checkout-card luxe-checkout-card">
            <h2>Luxe Checkout</h2>
            <label className="luxe-row">
              <input type="checkbox" checked={giftWrap} onChange={(e) => setGiftWrap(e.target.checked)} />
              Add gift wrap (+{formatINR(2)})
            </label>

            <label className="luxe-field">
              Gift Message
              <textarea
                placeholder="Write a sweet note"
                value={giftMessage}
                onChange={(e) => setGiftMessage(e.target.value.slice(0, 140))}
                rows={3}
              />
            </label>

            <label className="luxe-field">
              Delivery Slot
              <select value={deliverySlot} onChange={(e) => setDeliverySlot(e.target.value)}>
                <option>Anytime (9AM-9PM)</option>
                <option>Morning (9AM-12PM)</option>
                <option>Afternoon (12PM-4PM)</option>
                <option>Evening (4PM-9PM)</option>
              </select>
            </label>

            <label className="luxe-field">
              Free Sample Pick
              <select value={sampleChoice} onChange={(e) => setSampleChoice(e.target.value)}>
                <option>Hydration Minis</option>
                <option>Fragrance Discovery Set</option>
                <option>Glow Serum Sachets</option>
              </select>
            </label>
          </section>

          <button className="btn btn-primary place-order-btn" disabled={isPlacingOrder} onClick={onPlaceOrder}>
            {isPlacingOrder ? <><Spinner size={16} color="currentColor" /> Processing...</> : 'Place Order'}
          </button>
        </form>

        <aside className="checkout-summary">
          <section className="checkout-card">
            <h2>Order Summary</h2>
            <div className="summary-items">
              {cart.map((item) => (
                <div key={item.id} className="summary-item">
                  <img src={item.images[0]} alt={item.name} onError={applyImageFallback} />
                  <div>
                    <p className="name">{item.name}</p>
                    <p className="meta">Qty {item.quantity}</p>
                  </div>
                  <span>{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="promo-row">
              <input
                placeholder="Promo code"
                value={couponCode}
                onChange={(e) => {
                  setCouponCode(e.target.value.toUpperCase())
                  setCouponStatus('')
                  setCouponStatusType('error')
                  setAppliedCoupon('')
                }}
              />
              <button type="button" className="btn btn-outline" onClick={applyCoupon}>Apply</button>
            </div>
            {couponStatus && <p className={`coupon-status ${couponStatusType}`}>{couponStatus}</p>}
            {!couponCode && bestCoupon.code && (
              <p className="best-coupon-hint">
                Best available coupon: <strong>{bestCoupon.code}</strong> (save {formatINR(bestCoupon.savings)})
              </p>
            )}

            <div className="total-row"><span>Subtotal</span><span>{formatINR(summary.subtotal)}</span></div>
            {summary.discount > 0 && <div className="total-row"><span>Discount</span><span>-{formatINR(summary.discount)}</span></div>}
            <div className="total-row"><span>Shipping</span><span>{summary.finalShipping === 0 ? 'FREE' : formatINR(summary.finalShipping)}</span></div>
            {summary.giftWrapFee > 0 && <div className="total-row"><span>Gift Wrap</span><span>{formatINR(summary.giftWrapFee)}</span></div>}
            <div className="total-row grand"><span>Total</span><span>{formatINR(summary.total)}</span></div>
          </section>
        </aside>
      </div>
    </div>
  )
}
