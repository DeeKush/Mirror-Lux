import { Link } from 'react-router-dom'
import './About.css'

const VALUES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Quality First',
    desc: 'Every product we carry is selected with rigorous attention to ingredient quality, formulation safety, and efficacy.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    ),
    title: 'Trust & Authenticity',
    desc: 'We source directly from authorised distributors. Every product sold on ZaraBeauty is 100% genuine.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    ),
    title: 'Transparency',
    desc: 'Clear ingredient lists, honest product descriptions, and straightforward policies — no hidden surprises.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ),
    title: 'Customer Delight',
    desc: 'From curated product discovery to prompt support, we measure success by how our customers feel.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
      </svg>
    ),
    title: 'Inclusivity',
    desc: 'Beauty has no single definition. We celebrate diverse skin types, tones, and routines.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
    ),
    title: 'Responsible Curation',
    desc: 'We prioritise dermatologically-tested, cruelty-free options and are continually expanding our conscious beauty range.',
  },
]

const OFFERS = [
  { title: 'Skincare', desc: 'Serums, moisturisers, cleansers, sunscreens, and targeted treatments for every skin concern.' },
  { title: 'Makeup', desc: 'Foundations, lip colours, eye essentials, and more — from everyday staples to special-occasion looks.' },
  { title: 'Hair Care', desc: 'Shampoos, conditioners, masks, and treatments that nourish from root to tip.' },
  { title: 'Body Care', desc: 'Lotions, scrubs, shower essentials, and body oils for head-to-toe care.' },
  { title: 'Fragrances', desc: 'Perfumes and body mists that leave a lasting, elegant impression.' },
  { title: 'Wellness & Self-Care', desc: 'Tools, accessories, and wellness products to complete your beauty ritual.' },
]

const TRUST = [
  { label: '100% Authentic', sub: 'Products sourced from authorised distributors only.' },
  { label: 'Secure Payments', sub: 'SSL-encrypted checkout with multiple trusted payment options.' },
  { label: 'Easy Returns', sub: 'Hassle-free return process with clear eligibility guidelines.' },
  { label: 'Dermatologist Tested', sub: 'We prioritise brands that back their claims with clinical testing.' },
  { label: 'Dedicated Support', sub: 'Real humans available Mon–Sat, 10 AM – 7 PM IST.' },
]

export default function About() {
  return (
    <div className="about-page">

      {/* ── Hero ── */}
      <section className="about-hero">
        <div className="container about-hero-inner">
          <div className="about-hero-text">
            <span className="badge badge-gold">Our Story</span>
            <h1>About ZaraBeauty</h1>
            <p className="about-hero-sub">
              Luxury skincare for radiant confidence. We believe that premium beauty products
              should be accessible, authentic, and curated with care for every Indian skincare journey.
            </p>
            <div className="about-hero-actions">
              <Link to="/products" className="btn btn-primary">Explore Products</Link>
              <Link to="/contact" className="btn btn-outline">Get in Touch</Link>
            </div>
          </div>
          <div className="about-hero-card">
            <div className="about-stat-grid">
              <div className="about-stat"><span>100%</span><p>Authentic Products</p></div>
              <div className="about-stat"><span>5★</span><p>Customer Satisfaction</p></div>
              <div className="about-stat"><span>PAN India</span><p>Delivery Network</p></div>
              <div className="about-stat"><span>Mon–Sat</span><p>Dedicated Support</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="about-section container">
        <div className="about-story-grid">
          <div>
            <span className="about-eyebrow">Our Story</span>
            <h2>Where It All Began</h2>
            <p>
              ZaraBeauty was founded on a simple but powerful belief — that every person deserves access
              to genuinely effective, premium beauty products without compromise. Based in Valsad, Gujarat,
              we set out to bridge the gap between luxury beauty and everyday accessibility in India.
            </p>
            <p>
              What started as a passion for curating the finest skincare and beauty essentials has grown
              into a trusted destination for customers across the country. We work closely with
              authorised distributors and established brands to ensure that every product on our platform
              meets the highest standards of quality and authenticity.
            </p>
            <p>
              Our team is made up of beauty enthusiasts, skincare advocates, and customer-first professionals
              who understand that beauty is deeply personal. We are here to make your journey to radiant,
              confident skin as seamless and enjoyable as possible.
            </p>
          </div>
          <div className="about-story-aside">
            <div className="about-quote-card">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/>
                <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>
              </svg>
              <blockquote>
                "We don't just sell beauty products — we curate confidence. Every product we stock
                is one we'd recommend to a friend."
              </blockquote>
              <cite>— ZaraBeauty Team</cite>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="about-mission-section">
        <div className="container about-mission-grid">
          <div className="about-mission-card">
            <div className="about-mission-icon" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>
              To make premium, authentic beauty products accessible to every customer across India —
              delivered with care, transparency, and a commitment to your skin's wellbeing.
            </p>
          </div>
          <div className="about-mission-card">
            <div className="about-mission-icon" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <h3>Our Vision</h3>
            <p>
              To be India's most trusted beauty destination — a platform where every customer finds
              products that genuinely work, backed by honest information and exceptional service.
            </p>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="about-section container">
        <div className="about-section-header">
          <span className="about-eyebrow">What We Stand For</span>
          <h2>Our Core Values</h2>
          <p>These principles guide every decision we make — from which products we stock to how we serve our customers.</p>
        </div>
        <div className="about-values-grid">
          {VALUES.map(v => (
            <div key={v.title} className="about-value-card">
              <div className="about-value-icon" aria-hidden="true">{v.icon}</div>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── What We Offer ── */}
      <section className="about-offer-section">
        <div className="container">
          <div className="about-section-header">
            <span className="about-eyebrow">Product Range</span>
            <h2>What We Offer</h2>
            <p>A thoughtfully curated selection spanning every category of your beauty routine.</p>
          </div>
          <div className="about-offer-grid">
            {OFFERS.map(o => (
              <div key={o.title} className="about-offer-card">
                <h4>{o.title}</h4>
                <p>{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust & Safety ── */}
      <section className="about-section container">
        <div className="about-section-header">
          <span className="about-eyebrow">Your Assurance</span>
          <h2>Trust & Safety Commitment</h2>
          <p>Shopping with ZaraBeauty means choosing a platform that puts your confidence first.</p>
        </div>
        <div className="about-trust-list">
          {TRUST.map(t => (
            <div key={t.label} className="about-trust-item">
              <div className="about-trust-check" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
              <div>
                <strong>{t.label}</strong>
                <p>{t.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about-cta-section">
        <div className="container about-cta-inner">
          <h2>Ready to Start Your Beauty Journey?</h2>
          <p>Explore our curated range of premium skincare and beauty essentials, or reach out — we're here to help.</p>
          <div className="about-cta-actions">
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
            <Link to="/contact" className="btn btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>Contact Us</Link>
          </div>
        </div>
      </section>

    </div>
  )
}
