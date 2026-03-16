import { Link } from 'react-router-dom'
import './PolicyShared.css'

const TOC = [
  { id: 'processing', label: 'Order Processing' },
  { id: 'timelines', label: 'Delivery Timelines' },
  { id: 'charges', label: 'Shipping Charges' },
  { id: 'delays', label: 'Delays & Exceptions' },
  { id: 'address', label: 'Address Accuracy' },
  { id: 'tracking', label: 'Tracking Your Order' },
  { id: 'contact', label: 'Contact Us' },
]

export default function ShippingPolicy() {
  return (
    <div className="policy-page">
      <section className="policy-hero">
        <div className="container">
          <span className="badge badge-gold">Shipping Information</span>
          <h1>Shipping Policy</h1>
          <p>Everything you need to know about how and when your ZaraBeauty order will reach you.</p>
          <p className="policy-hero-meta">Last updated: January 2025</p>
        </div>
      </section>

      <div className="container policy-body">
        <article className="policy-content">

          <div className="policy-section" id="processing">
            <span className="policy-section-num">01 — Order Processing</span>
            <h2>Order Processing Time</h2>
            <p>
              Orders placed on ZaraBeauty are typically processed within <strong>1–2 business days</strong> of
              payment confirmation. Orders placed on Sundays or public holidays will be processed on the
              next available business day.
            </p>
            <p>
              You will receive an order confirmation via email and SMS shortly after placing your order.
              Once your order is dispatched, a second notification with tracking details will be sent.
            </p>
          </div>

          <div className="policy-section" id="timelines">
            <span className="policy-section-num">02 — Delivery Timelines</span>
            <h2>Estimated Delivery Times (Within India)</h2>
            <ul>
              <li><strong>Metro Cities</strong> (Mumbai, Delhi, Bangalore, Chennai, Hyderabad, Kolkata): 3–5 business days</li>
              <li><strong>Tier 2 &amp; Tier 3 Cities:</strong> 5–7 business days</li>
              <li><strong>Remote Areas &amp; Certain Pin Codes:</strong> 7–10 business days</li>
            </ul>
            <p>
              These are estimated timelines and may vary depending on courier availability, weather
              conditions, or other factors. ZaraBeauty currently ships to most serviceable pin codes
              across India.
            </p>
            <p>
              We do not offer international shipping at this time. All deliveries are within India only.
            </p>
          </div>

          <div className="policy-section" id="charges">
            <span className="policy-section-num">03 — Shipping Charges</span>
            <h2>Shipping Fees</h2>
            <p>
              Shipping charges, if applicable, are calculated based on the order value and delivery location,
              and will be clearly displayed at checkout before you complete your purchase.
            </p>
            <p>
              We periodically offer free shipping promotions on orders above a minimum order value.
              Any applicable free shipping threshold will be communicated on the website or at checkout.
            </p>
            <p>
              Cash on Delivery (COD) orders may incur a nominal handling fee, which will be disclosed
              at checkout.
            </p>
          </div>

          <div className="policy-section" id="delays">
            <span className="policy-section-num">04 — Delays & Exceptions</span>
            <h2>Delays &amp; Unforeseen Circumstances</h2>
            <p>
              While we strive to meet estimated delivery timelines, ZaraBeauty is not responsible for
              delays caused by:
            </p>
            <ul>
              <li>Natural disasters, severe weather, or national emergencies</li>
              <li>Courier or logistics partner delays</li>
              <li>Incorrect or incomplete shipping address provided by the customer</li>
              <li>Customs restrictions or local regulations</li>
              <li>Strikes, lockdowns, or events beyond our reasonable control</li>
            </ul>
            <p>
              If your order is significantly delayed beyond the estimated delivery window, please
              contact our support team and we will investigate promptly.
            </p>
          </div>

          <div className="policy-section" id="address">
            <span className="policy-section-num">05 — Address Accuracy</span>
            <h2>Responsibility for Shipping Address</h2>
            <p>
              It is the customer's responsibility to ensure that the shipping address provided at
              checkout is complete, accurate, and accessible for delivery.
            </p>
            <p>
              ZaraBeauty is not liable for failed deliveries, returned packages, or additional
              shipping costs resulting from an incorrect or incomplete address. If you need to
              update your delivery address after placing an order, please contact us immediately at
              <a href="mailto:shop.zarabeauty@gmail.com"> shop.zarabeauty@gmail.com</a>. Address changes
              can only be accommodated before the order is dispatched.
            </p>
          </div>

          <div className="policy-section" id="tracking">
            <span className="policy-section-num">06 — Tracking Your Order</span>
            <h2>Order Tracking</h2>
            <p>
              Once your order is shipped, you will receive a tracking number via email and SMS.
              You can use this tracking number on our <Link to="/track-order">Track Order page</Link> or
              directly on the courier partner's website.
            </p>
            <p>
              Tracking information may take up to <strong>24 hours</strong> to become active after the
              dispatch notification is sent.
            </p>
          </div>

          <div className="policy-section" id="contact">
            <span className="policy-section-num">07 — Contact Us</span>
            <h2>Shipping Queries</h2>
            <p>For any shipping-related questions or concerns, please reach out to us:</p>
            <div className="policy-contact-box">
              <p><strong>Email:</strong> <a href="mailto:shop.zarabeauty@gmail.com">shop.zarabeauty@gmail.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+919913987517">+91 99139 87517</a></p>
              <p><strong>Hours:</strong> Monday to Saturday, 10:00 AM – 7:00 PM IST</p>
            </div>
          </div>

        </article>

        <aside>
          <nav className="policy-toc" aria-label="Table of contents">
            <h3>Contents</h3>
            <ul>
              {TOC.map(t => (
                <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  )
}
