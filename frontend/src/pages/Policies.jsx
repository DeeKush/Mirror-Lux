import { Link } from 'react-router-dom'
import './Policies.css'

const POLICIES = [
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="1" y="3" width="15" height="13" rx="2"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    title: 'Shipping Policy',
    slug: '/shipping-policy',
    desc: 'Learn about our order processing times, estimated delivery windows across India, shipping charges, and what to do if your order is delayed.',
    cta: 'View Shipping Policy',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.5"/>
      </svg>
    ),
    title: 'Returns & Refunds',
    slug: '/refund-policy',
    desc: 'Understand our return eligibility conditions, the 7-day return window, non-returnable items, and how refunds are processed back to you.',
    cta: 'View Returns Policy',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: 'Privacy Policy',
    slug: '/privacy-policy',
    desc: 'Read how ZaraBeauty collects, uses, and protects your personal data, our cookie practices, third-party services, and your rights as a customer.',
    cta: 'View Privacy Policy',
  },
  {
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
      </svg>
    ),
    title: 'Terms & Conditions',
    slug: '/terms',
    desc: 'Our terms of use covering account responsibilities, product information, pricing, order acceptance, intellectual property, and governing law.',
    cta: 'View Terms & Conditions',
  },
]

export default function Policies() {
  return (
    <div className="policies-page">

      {/* ── Hero ── */}
      <section className="policies-hero">
        <div className="container">
          <span className="badge badge-gold">Transparency First</span>
          <h1>Customer Policies</h1>
          <p>
            At ZaraBeauty, we believe in clear, honest communication. Here you'll find all our
            policies — written in plain language so you always know where you stand.
          </p>
        </div>
      </section>

      {/* ── Policy Cards ── */}
      <section className="container policies-grid-section">
        <div className="policies-grid">
          {POLICIES.map(p => (
            <Link key={p.slug} to={p.slug} className="policy-card">
              <div className="policy-card-icon" aria-hidden="true">{p.icon}</div>
              <h2>{p.title}</h2>
              <p>{p.desc}</p>
              <span className="policy-card-cta">{p.cta} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── Contact prompt ── */}
      <section className="policies-contact container">
        <div className="policies-contact-inner">
          <div>
            <h3>Still have questions?</h3>
            <p>
              Our team is available Monday to Saturday, 10 AM – 7 PM IST. We're happy to clarify
              any aspect of our policies.
            </p>
          </div>
          <div className="policies-contact-actions">
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            <a href="mailto:shop.zarabeauty@gmail.com" className="btn btn-outline">Email Us</a>
          </div>
        </div>
      </section>

    </div>
  )
}
