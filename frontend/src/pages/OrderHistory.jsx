import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/currency'
import { DELIVERY_STEPS, getDeliveryStatus } from '../services/deliveryService'
import { getReturnByDate, isReturnEligible } from '../services/supportService'
import { applyImageFallback } from '../utils/media'
import { OrdersSkeleton } from '../components/Skeleton'
import './OrderHistory.css'

export default function OrderHistory() {
  const { orders, addToCart, returnRequests, submitReturnRequest, user } = useStore()
  const [activeReturnKey, setActiveReturnKey] = useState('')
  const [returnForm, setReturnForm] = useState({
    reason: 'Damaged item',
    comment: '',
    refundMethod: 'Original payment method',
    pickupPreference: 'Pickup from my address',
    email: user?.email || '',
    proofImage: '',
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <section className="orders-page container">
        <h1>Order History</h1>
        <OrdersSkeleton count={3} />
      </section>
    )
  }

  if (!orders.length) {
    return (
      <section className="orders-page container">
        <h1>Order History</h1>
        <p className="orders-empty">No orders yet. Place your first order to track delivery and reorder faster.</p>
        <Link className="btn btn-primary" to="/products">Shop Now</Link>
      </section>
    )
  }

  return (
    <section className="orders-page container">
      <h1>Order History</h1>
      <div className="orders-list">
        {orders.map((order) => {
          const status = getDeliveryStatus(order.createdAt)
          const activeStep = DELIVERY_STEPS.findIndex((step) => step.key === status)
          const eligibleUntil = getReturnByDate(order.createdAt)
          const eligible = isReturnEligible(order.createdAt)

          return (
            <article key={order.id} className="order-card">
              <header className="order-head">
                <div>
                  <h3>{order.id}</h3>
                  <p>{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div className="order-total">{formatINR(order.summary.total)}</div>
              </header>

              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item-card" key={`${order.id}-${item.id}`}>
                    <div className="order-item">
                      <Link to={`/products/${item.id}`} className="order-item-link-image" aria-label={`Open ${item.name}`}>
                        <img src={item.images?.[0]} alt={item.name} onError={applyImageFallback} />
                      </Link>
                      <div className="order-item-info">
                        <Link to={`/products/${item.id}`} className="title">{item.name}</Link>
                        <span className="meta">x{item.quantity}</span>
                      </div>
                      <span className="line-total">{formatINR(item.price * item.quantity)}</span>
                    </div>

                    <div className="order-item-actions">
                      {returnRequests.some((request) => request.orderId === order.id && request.productId === item.id) ? (
                        <span className="return-status-pill">Return Requested</span>
                      ) : !eligible ? (
                        <span className="return-status-pill expired">Return Closed</span>
                      ) : (
                        <button
                          className="return-link-btn"
                          onClick={() => {
                            const key = `${order.id}-${item.id}`
                            setActiveReturnKey((prev) => prev === key ? '' : key)
                            setReturnForm((prev) => ({ ...prev, email: user?.email || prev.email }))
                          }}
                        >
                          Request Return
                        </button>
                      )}
                    </div>

                    {activeReturnKey === `${order.id}-${item.id}` && (
                      <form
                        className="return-form"
                        onSubmit={(e) => {
                          e.preventDefault()
                          const submitted = submitReturnRequest(order, item, returnForm)
                          if (submitted) {
                            setActiveReturnKey('')
                            setReturnForm({
                              reason: 'Damaged item',
                              comment: '',
                              refundMethod: 'Original payment method',
                              pickupPreference: 'Pickup from my address',
                              email: user?.email || '',
                              proofImage: '',
                            })
                          }
                        }}
                      >
                        <h4>Return Request for {item.name}</h4>
                        <p className="return-policy-copy">Beauty-style returns work best when you mention exact shade, texture, or packaging concern.</p>
                        <p className={`return-window-copy ${eligible ? '' : 'expired'}`}>
                          {eligible ? `Eligible until ${eligibleUntil.toLocaleDateString()}` : `Return window closed on ${eligibleUntil.toLocaleDateString()}`}
                        </p>
                        <div className="return-form-grid">
                          <select value={returnForm.reason} onChange={(e) => setReturnForm((prev) => ({ ...prev, reason: e.target.value }))}>
                            {['Damaged item', 'Wrong shade', 'Wrong item delivered', 'Changed my mind', 'Not satisfied with quality'].map((option) => <option key={option}>{option}</option>)}
                          </select>
                          <select value={returnForm.refundMethod} onChange={(e) => setReturnForm((prev) => ({ ...prev, refundMethod: e.target.value }))}>
                            {['Original payment method', 'Store credit wallet', 'Bank transfer'].map((option) => <option key={option}>{option}</option>)}
                          </select>
                        </div>
                        <select value={returnForm.pickupPreference} onChange={(e) => setReturnForm((prev) => ({ ...prev, pickupPreference: e.target.value }))}>
                          {['Pickup from my address', 'I will self-ship to warehouse'].map((option) => <option key={option}>{option}</option>)}
                        </select>
                        <input
                          type="email"
                          placeholder="Contact email"
                          value={returnForm.email}
                          onChange={(e) => setReturnForm((prev) => ({ ...prev, email: e.target.value }))}
                          required
                        />
                        <textarea
                          rows={3}
                          placeholder="Optional note for return team"
                          value={returnForm.comment}
                          onChange={(e) => setReturnForm((prev) => ({ ...prev, comment: e.target.value }))}
                        />
                        <label className="return-upload-field">
                          <span>Upload proof image</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files?.[0]
                              if (!file) return
                              const reader = new FileReader()
                              reader.onload = () => setReturnForm((prev) => ({ ...prev, proofImage: String(reader.result || '') }))
                              reader.readAsDataURL(file)
                            }}
                          />
                        </label>
                        {returnForm.proofImage && <img className="return-proof-preview" src={returnForm.proofImage} alt="Return proof" />}
                        <div className="return-form-actions">
                          <Link className="return-support-link" to="/support">Support Center</Link>
                          <button className="btn btn-outline" type="button" onClick={() => setActiveReturnKey('')}>Cancel</button>
                          <button className="btn btn-primary" type="submit">Submit Return</button>
                        </div>
                      </form>
                    )}
                  </div>
                ))}
              </div>

              <div className="delivery-track" aria-label="Delivery status">
                {DELIVERY_STEPS.map((step, index) => (
                  <div key={step.key} className={`track-step ${index <= activeStep ? 'active' : ''}`}>
                    <span className="dot" />
                    <small>{step.label}</small>
                  </div>
                ))}
              </div>

              <p className={`order-return-window ${eligible ? '' : 'expired'}`}>
                {eligible ? `Return window open until ${eligibleUntil.toLocaleDateString()}` : `Return window ended on ${eligibleUntil.toLocaleDateString()}`}
              </p>

              <div className="order-actions">
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    order.items.forEach((item) => {
                      for (let count = 0; count < item.quantity; count += 1) addToCart(item)
                    })
                  }}
                >
                  Reorder
                </button>
                <Link className="btn btn-outline" to="/support">Support Center</Link>
                <Link className="btn btn-primary" to="/cart">Go To Cart</Link>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
