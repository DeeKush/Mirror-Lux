import { Link } from 'react-router-dom'
import './PolicyShared.css'

const TOC = [
  { id: 'eligibility', label: 'Return Eligibility' },
  { id: 'window', label: 'Return Window' },
  { id: 'non-returnable', label: 'Non-Returnable Items' },
  { id: 'process', label: 'How to Initiate a Return' },
  { id: 'refund', label: 'Refund Process & Timeline' },
  { id: 'damaged', label: 'Damaged or Incorrect Items' },
  { id: 'contact', label: 'Contact Us' },
]

export default function RefundPolicy() {
  return (
    <div className="policy-page">
      <section className="policy-hero">
        <div className="container">
          <span className="badge badge-gold">Returns & Refunds</span>
          <h1>Returns &amp; Refunds Policy</h1>
          <p>We want you to feel confident every time you shop with ZaraBeauty. If something isn't right, we're here to help.</p>
          <p className="policy-hero-meta">Last updated: January 2025</p>
        </div>
      </section>

      <div className="container policy-body">
        <article className="policy-content">

          <div className="policy-section" id="eligibility">
            <span className="policy-section-num">01 — Eligibility</span>
            <h2>Return Eligibility Conditions</h2>
            <p>To be eligible for a return, the following conditions must be met:</p>
            <ul>
              <li>The return request is raised within <strong>7 days</strong> of the delivery date.</li>
              <li>The product is in its <strong>original, unused, and unopened condition</strong>.</li>
              <li>The product is in its original packaging with all seals, tags, and labels intact.</li>
              <li>The item was purchased directly from ZaraBeauty (zarabeauty.in or our official app).</li>
              <li>Proof of purchase (order ID or invoice) is available.</li>
            </ul>
          </div>

          <div className="policy-section" id="window">
            <span className="policy-section-num">02 — Return Window</span>
            <h2>Return Time Window</h2>
            <p>
              Return requests must be submitted within <strong>7 calendar days</strong> from the date of
              delivery. Requests raised after this window will not be accepted, except in cases of
              products that are damaged, defective, or incorrect (see Section 06).
            </p>
            <p>
              The return window begins on the date the order is marked as "Delivered" by our logistics
              partner, as evidenced by tracking records.
            </p>
          </div>

          <div className="policy-section" id="non-returnable">
            <span className="policy-section-num">03 — Non-Returnable Items</span>
            <h2>Items Not Eligible for Return</h2>
            <p>The following items are not eligible for return or exchange under any circumstances:</p>
            <ul>
              <li>Products that have been opened, used, or partially used</li>
              <li>Products with broken seals, removed tags, or tampered packaging</li>
              <li>Intimate care or hygiene products (e.g. lip products, mascaras) once opened</li>
              <li>Products purchased during special clearance or final-sale promotions marked as non-returnable</li>
              <li>Free gifts or promotional items</li>
              <li>Digital products, gift cards, or vouchers</li>
            </ul>
            <p>
              This policy is in place to ensure the hygiene and safety of all our customers.
            </p>
          </div>

          <div className="policy-section" id="process">
            <span className="policy-section-num">04 — Initiating a Return</span>
            <h2>How to Initiate a Return</h2>
            <p>To request a return, please follow these steps:</p>
            <ol>
              <li>Contact our support team via email at <a href="mailto:shop.zarabeauty@gmail.com">shop.zarabeauty@gmail.com</a> or call <a href="tel:+919913987517">+91 99139 87517</a>.</li>
              <li>Provide your <strong>Order ID</strong>, the item(s) you wish to return, and the reason for the return.</li>
              <li>Our team will review your request and respond within <strong>2 business days</strong>.</li>
              <li>If your return is approved, you will receive instructions for pickup or self-shipment, as applicable.</li>
              <li>Please ensure the product is securely packed in its original packaging before handing it over.</li>
            </ol>
            <p>
              We reserve the right to reject returns that do not meet our eligibility criteria
              or are received in a condition inconsistent with the stated reason for return.
            </p>
          </div>

          <div className="policy-section" id="refund">
            <span className="policy-section-num">05 — Refund Process</span>
            <h2>Refund Process &amp; Timeline</h2>
            <p>
              Once the returned product is received and inspected by our team, we will notify you of the
              outcome within <strong>2–3 business days</strong>.
            </p>
            <p>If the return is approved:</p>
            <ul>
              <li><strong>Prepaid orders:</strong> Refund will be credited to the original payment method within <strong>5–7 business days</strong> of approval.</li>
              <li><strong>COD orders:</strong> Refund will be processed via bank transfer (NEFT/IMPS) within <strong>7–10 business days</strong>. You will need to provide your bank account details.</li>
              <li><strong>Store credit</strong> option may also be offered and is typically processed faster.</li>
            </ul>
            <p>
              Shipping charges are non-refundable unless the return is due to an error on our part
              (e.g. wrong item shipped, damaged product).
            </p>
          </div>

          <div className="policy-section" id="damaged">
            <span className="policy-section-num">06 — Damaged or Incorrect Items</span>
            <h2>Damaged, Defective, or Incorrect Products</h2>
            <p>
              If you receive a product that is damaged in transit, defective, or different from what
              you ordered, please contact us within <strong>48 hours</strong> of delivery.
            </p>
            <p>To help us resolve your concern promptly, please share:</p>
            <ul>
              <li>Clear photographs of the damaged or incorrect item</li>
              <li>A photograph of the outer packaging</li>
              <li>Your Order ID and delivery date</li>
            </ul>
            <p>
              Upon verification, we will arrange a replacement or full refund at no additional cost to you,
              including the return shipping charge if applicable. These claims are handled as a priority.
            </p>
          </div>

          <div className="policy-section" id="contact">
            <span className="policy-section-num">07 — Contact Us</span>
            <h2>Returns &amp; Refund Queries</h2>
            <p>Our team is here to help you through every step of the return process.</p>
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
