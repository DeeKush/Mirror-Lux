import { useState } from 'react'
import { Link } from 'react-router-dom'
import './TrackOrder.css'

export default function TrackOrder() {
  const [form, setForm] = useState({ orderId: '', identifier: '' })
  const [searched, setSearched] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSearched(true)
  }

  return (
    <div className="track-page">

      {/* ── Hero ── */}
      <section className="track-hero">
        <div className="container">
          <span className="badge badge-gold">Order Updates</span>
          <h1>Track Your Order</h1>
          <p>Enter your Order ID and registered email or phone number to get the latest status on your delivery.</p>
        </div>
      </section>

      <div className="container track-body">

        {/* ── Form ── */}
        <section className="track-form-card" aria-labelledby="track-heading">
          <h2 id="track-heading">Enter Tracking Details</h2>

          <form className="track-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="orderId">
                Order ID <span aria-hidden="true">*</span>
              </label>
              <input
                id="orderId"
                name="orderId"
                type="text"
                value={form.orderId}
                onChange={handleChange}
                placeholder="e.g. ZB-2024-00123"
                required
                autoComplete="off"
              />
            </div>
            <div className="form-group">
              <label htmlFor="identifier">
                Registered Email or Phone <span aria-hidden="true">*</span>
              </label>
              <input
                id="identifier"
                name="identifier"
                type="text"
                value={form.identifier}
                onChange={handleChange}
                placeholder="Email address or 10-digit phone number"
                required
                autoComplete="off"
              />
            </div>
            <button type="submit" className="btn btn-primary track-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              Track Order
            </button>
          </form>

          {searched && (
            <div className="track-result" role="status">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <h3>No tracking information found</h3>
              <p>
                We couldn't locate an order matching those details. Please double-check your Order ID
                and the email or phone used at checkout.
              </p>
              <p>
                If you believe this is an error, please{' '}
                <Link to="/contact">contact our support team</Link> with your order confirmation.
              </p>
              <button className="btn btn-outline" onClick={() => setSearched(false)}>Try Again</button>
            </div>
          )}
        </section>

        {/* ── Help panel ── */}
        <aside className="track-help">

          <div className="track-help-card">
            <h3>Where is my Order ID?</h3>
            <ul className="track-help-steps">
              <li>
                <span className="step-num" aria-hidden="true">1</span>
                <span>Check the <strong>order confirmation email</strong> sent when you placed your order.</span>
              </li>
              <li>
                <span className="step-num" aria-hidden="true">2</span>
                <span>Log into your account and go to <strong>Orders</strong> to find your Order ID.</span>
              </li>
              <li>
                <span className="step-num" aria-hidden="true">3</span>
                <span>If you checked out as a guest, check your <strong>SMS confirmation</strong> from ZaraBeauty.</span>
              </li>
            </ul>
          </div>

          <div className="track-help-card track-help-support">
            <h3>Need More Help?</h3>
            <p>
              If your tracking isn't updating or you have delivery concerns, our support team is
              ready to assist.
            </p>
            <div className="track-help-contact">
              <div>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.84l3-.02a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.4a16 16 0 0 0 6.29 6.29l.18-1.18a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:+919913987517">+91 99139 87517</a>
              </div>
              <div>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href="mailto:shop.zarabeauty@gmail.com">shop.zarabeauty@gmail.com</a>
              </div>
              <div>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>Mon–Sat, 10 AM – 7 PM IST</span>
              </div>
            </div>
            <Link to="/contact" className="btn btn-outline" style={{ marginTop: '1rem', display: 'inline-block' }}>
              Contact Support
            </Link>
          </div>

        </aside>
      </div>

    </div>
  )
}
