import './PolicyShared.css'

const TOC = [
  { id: 'acceptance', label: 'Acceptance of Terms' },
  { id: 'usage', label: 'Website Usage' },
  { id: 'account', label: 'Account Responsibility' },
  { id: 'products', label: 'Product Information' },
  { id: 'pricing', label: 'Pricing & Availability' },
  { id: 'orders', label: 'Orders & Cancellation' },
  { id: 'ip', label: 'Intellectual Property' },
  { id: 'liability', label: 'Limitation of Liability' },
  { id: 'indemnity', label: 'Indemnification' },
  { id: 'governing', label: 'Governing Law' },
  { id: 'changes', label: 'Changes to Terms' },
  { id: 'contact', label: 'Contact Us' },
]

export default function Terms() {
  return (
    <div className="policy-page">
      <section className="policy-hero">
        <div className="container">
          <span className="badge badge-gold">Legal Information</span>
          <h1>Terms &amp; Conditions</h1>
          <p>Please read these terms carefully before using the ZaraBeauty website or placing an order.</p>
          <p className="policy-hero-meta">Last updated: January 2025</p>
        </div>
      </section>

      <div className="container policy-body">
        <article className="policy-content">

          <div className="policy-section">
            <p>
              These Terms and Conditions ("Terms") govern your access to and use of the ZaraBeauty
              website and the purchase of products from us. By accessing our website or placing an
              order, you agree to be bound by these Terms.
            </p>
            <p>
              If you do not agree with any part of these Terms, please do not use our website or
              services. These Terms are governed by the laws of India.
            </p>
          </div>

          <div className="policy-section" id="acceptance">
            <span className="policy-section-num">01 — Acceptance</span>
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing, browsing, or using the ZaraBeauty website, you confirm that you are at
              least 18 years of age, have the legal capacity to enter into binding contracts, and
              agree to comply with these Terms and all applicable laws and regulations.
            </p>
          </div>

          <div className="policy-section" id="usage">
            <span className="policy-section-num">02 — Website Usage</span>
            <h2>Permitted Website Use</h2>
            <p>You may use this website for lawful purposes only. You agree <strong>not</strong> to:</p>
            <ul>
              <li>Use the website in any way that violates applicable laws or regulations</li>
              <li>Transmit unsolicited advertising, spam, or harmful content</li>
              <li>Attempt to gain unauthorised access to any part of the website or its systems</li>
              <li>Scrape, crawl, or extract data from the website without our express written consent</li>
              <li>Use the website to impersonate any person or entity</li>
              <li>Introduce viruses, malware, or other technologically harmful material</li>
              <li>Interfere with or disrupt the integrity or performance of the website</li>
            </ul>
            <p>We reserve the right to terminate or restrict access to the website for breach of these conditions.</p>
          </div>

          <div className="policy-section" id="account">
            <span className="policy-section-num">03 — Account Responsibility</span>
            <h2>User Account Responsibility</h2>
            <p>
              When you create an account on ZaraBeauty, you are responsible for maintaining the
              confidentiality of your login credentials and for all activities that occur under
              your account.
            </p>
            <p>
              You agree to notify us immediately at
              <a href="mailto:shop.zarabeauty@gmail.com"> shop.zarabeauty@gmail.com</a> if you suspect
              unauthorised use of your account. ZaraBeauty is not liable for any loss or damage
              arising from your failure to protect your account credentials.
            </p>
            <p>
              You agree to provide accurate, current, and complete information when creating your
              account and to update this information as necessary.
            </p>
          </div>

          <div className="policy-section" id="products">
            <span className="policy-section-num">04 — Product Information</span>
            <h2>Product Information Disclaimer</h2>
            <p>
              We endeavour to ensure that product descriptions, images, and specifications on our
              website are as accurate as possible. However, we do not warrant that product
              descriptions or other content are complete, accurate, reliable, or error-free.
            </p>
            <p>
              Product colours and shades may appear slightly different on screen due to display
              settings and monitor calibration. If a product you receive differs materially from
              its description, you may be eligible for a return as per our Returns Policy.
            </p>
            <p>
              Product claims and ingredient information are provided by the respective manufacturers.
              ZaraBeauty does not make independent medical or dermatological claims about the
              products we sell.
            </p>
          </div>

          <div className="policy-section" id="pricing">
            <span className="policy-section-num">05 — Pricing & Availability</span>
            <h2>Pricing &amp; Product Availability</h2>
            <p>
              All prices displayed on ZaraBeauty are in Indian Rupees (INR) and are inclusive of
              applicable taxes unless otherwise stated. Shipping charges, if any, are displayed
              separately at checkout.
            </p>
            <p>
              We reserve the right to change prices at any time without prior notice. However, the
              price displayed at the time of checkout will apply to your order.
            </p>
            <p>
              Product availability is subject to stock levels. We reserve the right to cancel or
              limit orders for products that are out of stock or where pricing errors have occurred.
              In such cases, affected customers will be notified and fully refunded.
            </p>
          </div>

          <div className="policy-section" id="orders">
            <span className="policy-section-num">06 — Orders & Cancellation</span>
            <h2>Order Acceptance &amp; Cancellation</h2>
            <p>
              Placing an order on ZaraBeauty constitutes an offer to purchase. An order is confirmed
              once you receive an order confirmation email from us. We reserve the right to refuse
              or cancel any order at our discretion, including in cases of:
            </p>
            <ul>
              <li>Suspected fraud or unauthorised transactions</li>
              <li>Pricing errors or technical issues on the website</li>
              <li>Product unavailability or supply constraints</li>
              <li>Non-verification of payment</li>
            </ul>
            <p>
              Customer-initiated cancellations are accepted before the order is dispatched. Once an
              order has been shipped, it cannot be cancelled — you may initiate a return as per our
              Returns Policy after delivery.
            </p>
          </div>

          <div className="policy-section" id="ip">
            <span className="policy-section-num">07 — Intellectual Property</span>
            <h2>Intellectual Property</h2>
            <p>
              All content on the ZaraBeauty website — including but not limited to text, images,
              logos, graphics, icons, product descriptions, and the website design — is the property
              of ZaraBeauty or its respective content suppliers and is protected under applicable
              Indian and international intellectual property laws.
            </p>
            <p>
              You may not reproduce, distribute, modify, republish, or commercially exploit any
              content from this website without our prior written permission. Unauthorised use may
              result in legal action.
            </p>
          </div>

          <div className="policy-section" id="liability">
            <span className="policy-section-num">08 — Limitation of Liability</span>
            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, ZaraBeauty shall not be liable for
              any indirect, incidental, special, consequential, or punitive damages arising from:
            </p>
            <ul>
              <li>Your use of or inability to use our website or services</li>
              <li>Any errors or omissions in website content</li>
              <li>Unauthorised access to or alteration of your data</li>
              <li>Delivery delays caused by third-party logistics providers</li>
              <li>Product misuse or reactions resulting from failure to follow product instructions</li>
            </ul>
            <p>
              Our total liability to you for any claim arising out of or related to your use of our
              services shall not exceed the total amount paid by you for the specific order(s) giving
              rise to the claim.
            </p>
          </div>

          <div className="policy-section" id="indemnity">
            <span className="policy-section-num">09 — Indemnification</span>
            <h2>Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless ZaraBeauty, its officers, directors,
              employees, and agents from any claims, damages, losses, liabilities, and expenses
              (including legal fees) arising out of your use of the website, violation of these Terms,
              or infringement of any third-party rights.
            </p>
          </div>

          <div className="policy-section" id="governing">
            <span className="policy-section-num">10 — Governing Law</span>
            <h2>Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms and Conditions are governed by and construed in accordance with the laws of
              India. Any disputes arising in connection with these Terms shall be subject to the
              exclusive jurisdiction of the courts in Valsad, Gujarat, India.
            </p>
          </div>

          <div className="policy-section" id="changes">
            <span className="policy-section-num">11 — Changes to Terms</span>
            <h2>Changes to These Terms</h2>
            <p>
              ZaraBeauty reserves the right to modify these Terms at any time. We will update the
              "Last updated" date on this page when changes are made. Continued use of our website
              after any such changes constitutes your acceptance of the revised Terms. We recommend
              reviewing this page periodically.
            </p>
          </div>

          <div className="policy-section" id="contact">
            <span className="policy-section-num">12 — Contact Us</span>
            <h2>Contact Information</h2>
            <p>For any queries related to these Terms, please contact us:</p>
            <div className="policy-contact-box">
              <p><strong>Email:</strong> <a href="mailto:shop.zarabeauty@gmail.com">shop.zarabeauty@gmail.com</a></p>
              <p><strong>Phone:</strong> <a href="tel:+919913987517">+91 99139 87517</a></p>
              <p><strong>Address:</strong> 301, Rahila Apartment, Nana Taiwad, Near Masjid, Valsad, Gujarat — 396001, India</p>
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
