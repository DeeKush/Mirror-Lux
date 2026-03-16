import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Contact.css'

const FAQS = [
  {
    q: 'How do I track my order?',
    a: 'Once your order is dispatched, you will receive an SMS and email with your tracking details. You can also visit our Track Order page.',
  },
  {
    q: 'What is your return policy?',
    a: 'We accept returns within 7 days of delivery for unopened, undamaged products. Please visit our Returns & Refunds page for full details.',
  },
  {
    q: 'Are all products 100% authentic?',
    a: 'Yes. Every product on ZaraBeauty is sourced directly from authorised distributors and is 100% genuine.',
  },
  {
    q: 'How long does shipping take?',
    a: 'Standard delivery within India typically takes 4–7 business days. Orders to metro cities may arrive sooner.',
  },
  {
    q: 'Do you offer Cash on Delivery?',
    a: 'Yes, Cash on Delivery (COD) is available for eligible orders across India. Payment options are shown at checkout.',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    // In production, connect to a backend or email service.
    setSent(true)
  }

  return (
    <div className="contact-page">

      {/* ── Hero ── */}
      <section className="contact-hero">
        <div className="container">
          <span className="badge badge-gold">We're Here to Help</span>
          <h1>Contact Us</h1>
          <p>
            Have a question about your order, a product, or just want to say hello? Our team is
            available Monday to Saturday and will get back to you as quickly as possible.
          </p>
        </div>
      </section>

      <div className="container contact-grid">

        {/* ── Form ── */}
        <section className="contact-form-section" aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading">Send Us a Message</h2>
          <p className="contact-form-sub">
            Fill in the form below and we'll respond within 1–2 business days.
          </p>

          {sent ? (
            <div className="contact-success" role="status">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <h3>Message Received!</h3>
              <p>Thank you for reaching out. Our team will get back to you within 1–2 business days.</p>
              <button className="btn btn-outline" onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }) }}>
                Send Another Message
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name <span aria-hidden="true">*</span></label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address <span aria-hidden="true">*</span></label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <select id="subject" name="subject" value={form.subject} onChange={handleChange}>
                  <option value="">Select a topic</option>
                  <option value="order">Order or Delivery</option>
                  <option value="return">Return or Refund</option>
                  <option value="product">Product Question</option>
                  <option value="payment">Payment Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="message">Message <span aria-hidden="true">*</span></label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Please describe how we can help you..."
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary contact-submit">Send Message</button>
            </form>
          )}
        </section>

        {/* ── Info sidebar ── */}
        <aside className="contact-info">

          <div className="contact-info-card">
            <h3>Contact Information</h3>
            <ul className="contact-details">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>301, Rahila Apartment, Nana Taiwad<br />Near Masjid, Valsad, Gujarat — 396001</span>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.84l3-.02a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.4a16 16 0 0 0 6.29 6.29l.18-1.18a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:+919913987517">+91 99139 87517</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href="mailto:shop.zarabeauty@gmail.com">shop.zarabeauty@gmail.com</a>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>Mon–Sat, 10:00 AM – 7:00 PM IST</span>
              </li>
            </ul>
          </div>

          <div className="contact-info-card contact-quick-links">
            <h3>Quick Help</h3>
            <ul>
              <li><Link to="/track-order">Track your order →</Link></li>
              <li><Link to="/refund-policy">Returns & Refunds →</Link></li>
              <li><Link to="/shipping-policy">Shipping information →</Link></li>
              <li><Link to="/support">Support Center →</Link></li>
            </ul>
          </div>

        </aside>
      </div>

      {/* ── FAQ ── */}
      <section className="contact-faq container" aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently Asked Questions</h2>
        <p className="contact-faq-sub">Quick answers to the questions we hear most often.</p>
        <div className="faq-list">
          {FAQS.map((item, i) => (
            <div
              key={i}
              className={`faq-item${openFaq === i ? ' open' : ''}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                aria-expanded={openFaq === i}
              >
                <span>{item.q}</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {openFaq === i && <p className="faq-answer">{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

    </div>
  )
}
