import './PolicyShared.css'

const TOC = [
  { id: 'information', label: 'Information We Collect' },
  { id: 'usage', label: 'How We Use Information' },
  { id: 'payments', label: 'Payment Security' },
  { id: 'cookies', label: 'Cookies' },
  { id: 'sharing', label: 'Sharing of Information' },
  { id: 'third-party', label: 'Third-Party Services' },
  { id: 'retention', label: 'Data Retention' },
  { id: 'rights', label: 'Your Rights' },
  { id: 'changes', label: 'Policy Changes' },
  { id: 'contact', label: 'Contact Us' },
]

export default function PrivacyPolicy() {
  return (
    <div className="policy-page">
      <section className="policy-hero">
        <div className="container">
          <span className="badge badge-gold">Your Privacy Matters</span>
          <h1>Privacy Policy</h1>
          <p>This policy explains how ZaraBeauty collects, uses, and safeguards your personal information when you interact with our website and services.</p>
          <p className="policy-hero-meta">Last updated: January 2025</p>
        </div>
      </section>

      <div className="container policy-body">
        <article className="policy-content">

          <div className="policy-section">
            <p>
              ZaraBeauty ("we", "our", "us") is committed to protecting the privacy and security of
              your personal data. This Privacy Policy applies to all users of our website and
              describes how we handle personal information in accordance with applicable Indian laws,
              including the Information Technology Act, 2000 and applicable rules thereunder.
            </p>
            <p>
              By using our website or placing an order, you acknowledge that you have read and
              understood this Privacy Policy.
            </p>
          </div>

          <div className="policy-section" id="information">
            <span className="policy-section-num">01 — Information We Collect</span>
            <h2>Information We Collect</h2>
            <p>We collect the following categories of information when you use our services:</p>
            <ul>
              <li><strong>Identity &amp; Contact Data:</strong> Name, email address, phone number, and billing/shipping address collected when you register or place an order.</li>
              <li><strong>Transaction Data:</strong> Details about orders you have placed, including products purchased, order value, and payment method used (we do not store full card details).</li>
              <li><strong>Technical Data:</strong> IP address, browser type and version, device type, operating system, and pages visited, collected automatically when you browse our website.</li>
              <li><strong>Usage Data:</strong> Information about how you use our website, including browsing and purchase history.</li>
              <li><strong>Communications Data:</strong> Messages, feedback, or enquiries you submit to us via forms, email, or phone.</li>
            </ul>
          </div>

          <div className="policy-section" id="usage">
            <span className="policy-section-num">02 — How We Use Information</span>
            <h2>How We Use Your Information</h2>
            <p>We use your personal information for the following purposes:</p>
            <ul>
              <li>To process and fulfil your orders, including payment, shipping, and delivery</li>
              <li>To send order confirmations, tracking updates, and support communications</li>
              <li>To manage your account and provide customer service</li>
              <li>To respond to your queries, complaints, and return requests</li>
              <li>To send promotional emails and offers, with your consent (you may unsubscribe at any time)</li>
              <li>To improve our website, product catalogue, and customer experience</li>
              <li>To detect, prevent, and address fraud, security issues, and technical errors</li>
              <li>To comply with legal and regulatory obligations</li>
            </ul>
          </div>

          <div className="policy-section" id="payments">
            <span className="policy-section-num">03 — Payment Security</span>
            <h2>Payment Security</h2>
            <p>
              All payment transactions on ZaraBeauty are processed through secure, trusted payment
              gateways. We use SSL (Secure Socket Layer) encryption to protect data transmitted
              between your browser and our website.
            </p>
            <p>
              We do not store your full credit/debit card numbers or CVV details on our servers.
              Payment processing is handled by PCI-DSS compliant third-party payment processors.
            </p>
          </div>

          <div className="policy-section" id="cookies">
            <span className="policy-section-num">04 — Cookies</span>
            <h2>Cookies &amp; Tracking Technologies</h2>
            <p>
              Our website uses cookies and similar tracking technologies to enhance your browsing
              experience, remember your preferences, and understand how visitors use our site.
            </p>
            <p>We use the following types of cookies:</p>
            <ul>
              <li><strong>Strictly Necessary Cookies:</strong> Required for the website to function (e.g. session management, shopping cart).</li>
              <li><strong>Analytical Cookies:</strong> Used to understand how visitors interact with our website (e.g. Google Analytics).</li>
              <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements and measure campaign effectiveness.</li>
            </ul>
            <p>
              You can manage or disable cookies through your browser settings. Disabling certain cookies
              may affect the functionality of our website.
            </p>
          </div>

          <div className="policy-section" id="sharing">
            <span className="policy-section-num">05 — Sharing of Information</span>
            <h2>When We Share Your Information</h2>
            <p>
              We do not sell, rent, or trade your personal information to any third party for
              marketing purposes. We may share your information only in the following circumstances:
            </p>
            <ul>
              <li><strong>Logistics Partners:</strong> Shipping name, address, and contact number are shared with courier providers solely to fulfil your order.</li>
              <li><strong>Payment Processors:</strong> Necessary payment information is shared with our payment gateway partners for transaction processing.</li>
              <li><strong>Legal Compliance:</strong> We may disclose information when required by law, court order, or government authority.</li>
              <li><strong>Business Transfers:</strong> If ZaraBeauty undergoes a merger or acquisition, customer data may be transferred as part of that process, subject to equivalent privacy protections.</li>
            </ul>
          </div>

          <div className="policy-section" id="third-party">
            <span className="policy-section-num">06 — Third-Party Services</span>
            <h2>Third-Party Services</h2>
            <p>
              Our website may contain links to third-party websites or integrate with third-party
              services (e.g. payment gateways, analytics tools). These third parties operate under
              their own privacy policies, which we encourage you to review. ZaraBeauty is not
              responsible for the privacy practices of external websites.
            </p>
          </div>

          <div className="policy-section" id="retention">
            <span className="policy-section-num">07 — Data Retention</span>
            <h2>Data Retention</h2>
            <p>
              We retain your personal data for as long as necessary to fulfil the purposes outlined
              in this policy, including to satisfy legal, accounting, or reporting requirements.
              Transaction records and related data are typically retained for a minimum of 5 years
              in accordance with applicable Indian financial regulations.
            </p>
            <p>
              When your data is no longer needed, we securely delete or anonymise it.
            </p>
          </div>

          <div className="policy-section" id="rights">
            <span className="policy-section-num">08 — Your Rights</span>
            <h2>Your Rights as a Customer</h2>
            <p>You have the right to:</p>
            <ul>
              <li><strong>Access:</strong> Request a copy of the personal data we hold about you.</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data.</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data, subject to legal obligations.</li>
              <li><strong>Withdrawal of Consent:</strong> Withdraw consent for marketing communications at any time.</li>
              <li><strong>Portability:</strong> Request a copy of your data in a structured, machine-readable format where applicable.</li>
            </ul>
            <p>
              To exercise any of these rights, please contact us at
              <a href="mailto:shop.zarabeauty@gmail.com"> shop.zarabeauty@gmail.com</a>.
            </p>
          </div>

          <div className="policy-section" id="changes">
            <span className="policy-section-num">09 — Policy Changes</span>
            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our practices,
              technology, legal requirements, or other factors. We will update the "Last updated" date
              at the top of this page when changes are made. We encourage you to review this policy
              periodically.
            </p>
          </div>

          <div className="policy-section" id="contact">
            <span className="policy-section-num">10 — Contact Us</span>
            <h2>Privacy Queries</h2>
            <p>For any questions, concerns, or requests related to your privacy or this policy, please contact us:</p>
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
