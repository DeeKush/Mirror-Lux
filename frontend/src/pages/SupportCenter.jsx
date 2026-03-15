import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { applyImageFallback } from '../utils/media'
import './SupportCenter.css'

const returnSteps = ['Request submitted', 'Quality check review', 'Pickup or self-ship', 'Refund confirmation']
const issueTips = [
  'Share the batch, shade, or texture concern clearly.',
  'Add when you first noticed the issue.',
  'If needed, our advisor can guide you before a return.',
]

export default function SupportCenter() {
  const { issueReports, returnRequests, orders } = useStore()
  const [activeRecord, setActiveRecord] = useState(null)

  return (
    <section className="support-page">
      <div className="support-hero container">
        <div>
          <span className="badge badge-gold">Premium Customer Care</span>
          <h1>Support Center</h1>
          <p>
            Need help with a product, shade match, damaged delivery, or return? This space brings together
            guided issue reporting, return tracking, and beauty-advisor style support.
          </p>
          <div className="support-hero-actions">
            <Link className="btn btn-primary" to="/orders">Manage Returns</Link>
            <Link className="btn btn-outline" to="/products">Browse Products</Link>
          </div>
        </div>

        <div className="support-hero-card">
          <h3>How We Handle It</h3>
          <div className="support-mini-grid">
            <article>
              <strong>Issue review</strong>
              <p>Open reports are reviewed and marked with clear status.</p>
            </article>
            <article>
              <strong>Easy returns</strong>
              <p>Request pickup or self-ship directly from your orders.</p>
            </article>
            <article>
              <strong>Beauty guidance</strong>
              <p>Use Live Advisor for routine and shade help before returning.</p>
            </article>
          </div>
        </div>
      </div>

      <div className="support-grid container">
        <article className="support-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Product Care</span>
              <h2>Before Reporting an Issue</h2>
            </div>
            <span className="support-count">{issueReports.length} reports</span>
          </div>
          <ul className="support-tips">
            {issueTips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
          <div className="support-links">
            <Link to="/products" className="support-inline-link">Open a product page to report an issue</Link>
            <Link to="/notifications" className="support-inline-link">Check recent support notifications</Link>
          </div>
          <div className="support-history">
            {issueReports.length ? issueReports.slice(0, 5).map((item) => (
              <button className="history-card clickable-card" key={item.id} onClick={() => setActiveRecord({ ...item, kind: 'issue' })}>
                <img src={item.productImage} alt={item.productName} onError={applyImageFallback} />
                <div>
                  <strong>{item.productName}</strong>
                  <p>{item.issueType}</p>
                  <small className="history-excerpt">{item.details}</small>
                  <small>{new Date(item.createdAt).toLocaleDateString()}</small>
                </div>
                <span className="history-status warm">{item.status}</span>
              </button>
            )) : <p className="empty-state">No issue reports yet.</p>}
          </div>
        </article>

        <article className="support-panel luxe-panel">
          <div className="panel-head">
            <div>
              <span className="eyebrow">Returns</span>
              <h2>Return Journey</h2>
            </div>
            <span className="support-count">{returnRequests.length} requests</span>
          </div>
          <div className="return-stepper">
            {returnSteps.map((step, index) => (
              <div className="return-step" key={step}>
                <span>{index + 1}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <div className="policy-note">
            <strong>Return standards</strong>
            <p>Keep the product and original packaging in reviewable condition. For shade or texture concerns, mention the exact issue for faster resolution.</p>
          </div>
          <div className="support-history">
            {returnRequests.length ? returnRequests.slice(0, 5).map((item) => (
              <button className="history-card clickable-card" key={item.id} onClick={() => setActiveRecord({ ...item, kind: 'return' })}>
                <img src={item.productImage} alt={item.productName} onError={applyImageFallback} />
                <div>
                  <strong>{item.productName}</strong>
                  <p>{item.reason}</p>
                  <small className="history-excerpt">{item.comment || 'No extra note added.'}</small>
                  <small>{item.orderId}</small>
                </div>
                <span className="history-status cool">{item.status}</span>
              </button>
            )) : <p className="empty-state">No return requests yet.</p>}
          </div>
        </article>
      </div>

      <div className="support-bottom container">
        <article className="support-bottom-card">
          <h3>Common Help Paths</h3>
          <div className="help-links-grid">
            <Link to="/orders">Start a return from your order history</Link>
            <Link to="/account">View issue and return summaries</Link>
            <Link to="/notifications">Read support updates</Link>
            <Link to="/products?category=makeup">Check shade-friendly makeup picks</Link>
          </div>
        </article>
        <article className="support-bottom-card stats-card">
          <h3>Your Support Snapshot</h3>
          <div className="snapshot-grid">
            <div>
              <strong>{orders.length}</strong>
              <span>Orders placed</span>
            </div>
            <div>
              <strong>{issueReports.length}</strong>
              <span>Issue reports</span>
            </div>
            <div>
              <strong>{returnRequests.length}</strong>
              <span>Return requests</span>
            </div>
          </div>
        </article>
      </div>

      {activeRecord && (
        <div className="support-drawer-backdrop" onClick={() => setActiveRecord(null)}>
          <aside className="support-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="support-drawer-head">
              <div>
                <span className="eyebrow">{activeRecord.kind === 'issue' ? 'Issue Details' : 'Return Details'}</span>
                <h2>{activeRecord.productName}</h2>
              </div>
              <button onClick={() => setActiveRecord(null)} aria-label="Close support details">✕</button>
            </div>

            <div className="support-drawer-body">
              <img src={activeRecord.productImage} alt={activeRecord.productName} onError={applyImageFallback} />
              <div className="drawer-meta-grid">
                <div>
                  <strong>Status</strong>
                  <span>{activeRecord.status}</span>
                </div>
                <div>
                  <strong>{activeRecord.kind === 'issue' ? 'Issue Type' : 'Return Reason'}</strong>
                  <span>{activeRecord.kind === 'issue' ? activeRecord.issueType : activeRecord.reason}</span>
                </div>
                <div>
                  <strong>Email</strong>
                  <span>{activeRecord.email || 'Not provided'}</span>
                </div>
                <div>
                  <strong>{activeRecord.kind === 'issue' ? 'Reported On' : 'Eligible Until'}</strong>
                  <span>
                    {activeRecord.kind === 'issue'
                      ? new Date(activeRecord.createdAt).toLocaleString()
                      : new Date(activeRecord.eligibleUntil).toLocaleDateString()}
                  </span>
                </div>
              </div>

              <div className="drawer-copy-block">
                <strong>{activeRecord.kind === 'issue' ? 'What you wrote' : 'Your return note'}</strong>
                <p>{activeRecord.kind === 'issue' ? activeRecord.details : activeRecord.comment || 'No extra note provided.'}</p>
              </div>

              {activeRecord.kind === 'return' && (
                <div className="drawer-meta-grid secondary">
                  <div>
                    <strong>Refund Method</strong>
                    <span>{activeRecord.refundMethod}</span>
                  </div>
                  <div>
                    <strong>Pickup Preference</strong>
                    <span>{activeRecord.pickupPreference}</span>
                  </div>
                </div>
              )}

              {activeRecord.proofImage && (
                <div className="drawer-proof-block">
                  <strong>Uploaded Proof</strong>
                  <img src={activeRecord.proofImage} alt="Support proof" />
                </div>
              )}

              <div className="drawer-actions">
                <Link className="btn btn-outline" to={`/products/${activeRecord.productId}`}>Open Product</Link>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => {
                    setActiveRecord(null)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  Back to Support Overview
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
