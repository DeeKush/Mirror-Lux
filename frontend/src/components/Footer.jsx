import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

const TRUST_BADGES = [
  {
    label: '100% Authentic',
    svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
  },
  {
    label: 'Secure Payments',
    svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
  },
  {
    label: 'Easy Returns',
    svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.5"/></svg>
  },
  {
    label: 'Dermatologist Tested',
    svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2zm0 12c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
  },
  {
    label: 'Cruelty-Free',
    svg: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  },
]

const PAYMENT_METHODS = [
  { code: 'UPI', label: 'UPI' },
  { code: 'CARD', label: 'Cards' },
  { code: 'NB', label: 'Net Banking' },
  { code: 'WALLET', label: 'Wallets' },
  { code: 'COD', label: 'Cash on Delivery' },
]

export default function Footer() {
  const year = new Date().getFullYear()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="footer" aria-label="Site footer">

      {/* ── Newsletter top strip ── */}
      <div className="footer-nl-strip">
        <div className="container footer-nl-inner">
          <div className="footer-nl-copy">
            <p className="footer-nl-heading">Stay in the beauty loop</p>
            <p className="footer-nl-sub">Exclusive tips, early launches &amp; special offers — straight to your inbox.</p>
          </div>
          {subscribed ? (
            <p className="newsletter-success">✓ You&apos;re subscribed. Watch your inbox.</p>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe} aria-label="Newsletter signup">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Email address"
                required
                aria-label="Email address"
              />
              <button type="submit">Join</button>
            </form>
          )}
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="footer-top container">

        {/* 1. Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="ZaraBeauty home">
            <span className="logo-text-footer">ZaraBeauty</span>
          </Link>
          <p className="footer-tagline">Luxury skincare for radiant confidence.</p>
          <p className="footer-about">
            ZaraBeauty is your destination for luxury skincare and beauty essentials. We offer carefully
            curated, high-quality products designed to enhance your natural glow and confidence every day.
          </p>
        </div>

        {/* 2. Quick Links */}
        <nav className="footer-section" aria-label="Quick links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/track-order">Track Order</Link></li>
            <li><Link to="/shipping-policy">Shipping Policy</Link></li>
            <li><Link to="/refund-policy">Returns &amp; Refunds</Link></li>
          </ul>
        </nav>

        {/* 3. Customer Policies */}
        <nav className="footer-section" aria-label="Customer policies">
          <h4>Customer Policies</h4>
          <ul>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </nav>

        {/* 4. Contact */}
        <address className="footer-section footer-contact" aria-label="Contact information">
          <h4>Contact Us</h4>
          <ul className="contact-list">
            <li>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <span>301, Rahila Apartment, Nana Taiwad<br />Near Masjid, Valsad, Gujarat — 396001</span>
            </li>
            <li>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <a href="mailto:shop.zarabeauty@gmail.com">shop.zarabeauty@gmail.com</a>
            </li>
            <li>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.84l3-.02a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.4a16 16 0 0 0 6.29 6.29l1.18-1.18a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <a href="tel:+919913987517">+91 99139 87517</a>
            </li>
            <li>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Mon–Sat, 10:00 AM – 7:00 PM IST</span>
            </li>
          </ul>
        </address>
      </div>

      {/* ── Trust Badges strip ── */}
      <div className="footer-trust" role="list" aria-label="Trust badges">
        <div className="container footer-trust-inner">
          {TRUST_BADGES.map((badge, i) => (
            <>
              <div key={badge.label} className="trust-badge" role="listitem">
                <span className="trust-icon" aria-hidden="true">{badge.svg}</span>
                <span className="trust-label">{badge.label}</span>
              </div>
              {i < TRUST_BADGES.length - 1 && <span className="trust-divider" aria-hidden="true" />}
            </>
          ))}
        </div>
      </div>

      {/* ── Payments + Live Chat ── */}
      <div className="footer-mid">
        <div className="container footer-mid-inner">
          <div className="footer-payments" aria-label="Payment methods accepted">
            <span className="footer-mid-label">We Accept</span>
            <div className="payment-badges">
              {PAYMENT_METHODS.map((pm) => (
                <span key={pm.code} className="payment-badge">{pm.label}</span>
              ))}
            </div>
          </div>
          <div className="footer-livechat">
            Need help?{' '}
            <Link to="/support" className="livechat-link">Chat with our beauty experts 💬</Link>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} ZaraBeauty. All rights reserved.</p>
          <p className="footer-tagline-bottom">Luxury skincare for radiant confidence.</p>
        </div>
      </div>

    </footer>
  )
}
