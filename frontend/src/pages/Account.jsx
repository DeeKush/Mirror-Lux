import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import './Account.css'

export default function Account() {
  const {
    user,
    savedAddresses,
    paymentPreference,
    setPaymentPreference,
    saveAddress,
    quizProfile,
    membership,
    savedCards,
    addSavedCard,
    issueReports,
    returnRequests,
  } = useStore()

  const [address, setAddress] = useState({ line1: '', city: '', state: '', pinCode: '' })
  const [card, setCard] = useState({ holder: '', number: '', expiry: '', cvv: '' })

  return (
    <section className="account-page container">
      <h1>My Account</h1>
      <div className="account-grid">
        <article className="account-card membership-card">
          <h2>Beauty Insider</h2>
          <p><strong>Tier:</strong> {membership.tier}</p>
          <p><strong>Points:</strong> {membership.points}</p>
          <div className="tier-progress">
            <div style={{ width: `${Math.min((membership.points % 2000) / 20, 100)}%` }} />
          </div>
          <small>Gold starts at 2,000 points. Platinum starts at 5,000 points.</small>
        </article>

        <article className="account-card">
          <h2>Profile</h2>
          <p><strong>Name:</strong> {user?.name || 'Guest User'}</p>
          <p><strong>Email:</strong> {user?.email || 'Not signed in'}</p>
        </article>

        <article className="account-card">
          <h2>Saved Addresses</h2>
          <div className="address-form">
            <input placeholder="Address line" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
            <input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
            <input placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
            <input placeholder="PIN" value={address.pinCode} onChange={(e) => setAddress({ ...address, pinCode: e.target.value })} />
            <button className="btn btn-primary" onClick={() => saveAddress(address)}>Save Address</button>
          </div>
          <div className="address-list">
            {savedAddresses.map((item, index) => (
              <p key={`${item.line1}-${index}`}>{item.line1}, {item.city}, {item.state} - {item.pinCode}</p>
            ))}
          </div>
        </article>

        <article className="account-card">
          <h2>Payment Preference</h2>
          <select value={paymentPreference} onChange={(e) => setPaymentPreference(e.target.value)}>
            <option value="upi">UPI</option>
            <option value="card">Card</option>
            <option value="netbanking">NetBanking</option>
            <option value="cod">Cash on Delivery</option>
          </select>

          <h3 className="sub-title">Saved Cards</h3>
          <div className="address-form">
            <input placeholder="Card holder" value={card.holder} onChange={(e) => setCard({ ...card, holder: e.target.value })} />
            <input
              placeholder="Card number"
              value={card.number}
              onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, '').slice(0, 16) })}
            />
            <div className="split-inputs">
              <input placeholder="MM/YY" value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value.slice(0, 5) })} />
              <input placeholder="CVV" value={card.cvv} onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) })} />
            </div>
            <button className="btn btn-primary" onClick={() => addSavedCard(card)}>Save Card</button>
          </div>
          <div className="address-list">
            {savedCards.map((item) => (
              <p key={item.id}>{item.masked} • {item.holder || 'Card holder'}</p>
            ))}
          </div>
        </article>

        <article className="account-card">
          <h2>Beauty Profile</h2>
          {quizProfile ? (
            <div className="beauty-profile-grid">
              <div className="profile-trait">
                <span className="trait-label">Skin Type</span>
                <span className="trait-value">{quizProfile.skinType}</span>
              </div>
              <div className="profile-trait">
                <span className="trait-label">Hair Type</span>
                <span className="trait-value">{quizProfile.hairType}</span>
              </div>
              <div className="profile-trait">
                <span className="trait-label">Primary Goal</span>
                <span className="trait-value">{quizProfile.goal}</span>
              </div>
              <div className="profile-trait">
                <span className="trait-label">Monthly Budget</span>
                <span className="trait-value">{quizProfile.budget}</span>
              </div>
            </div>
          ) : (
            <div className="empty-profile">
              <p>No beauty profile saved yet. Complete the quiz to get personalized recommendations tailored specifically to your needs.</p>
              <Link to="/beauty-quiz" className="btn btn-outline" style={{ marginTop: '1rem', display: 'inline-flex' }}>Take the Quiz</Link>
            </div>
          )}
        </article>

        <article className="account-card support-card">
          <h2>Support & Returns</h2>
          <Link className="support-hub-link" to="/support">Open Support Center</Link>

          <h3 className="sub-title">Product Issue Reports</h3>
          <div className="support-list">
            {issueReports.length ? issueReports.slice(0, 3).map((item) => (
              <div className="support-row" key={item.id}>
                <div>
                  <strong>{item.productName}</strong>
                  <p>{item.issueType} • {item.details}</p>
                </div>
                <span className="support-status">{item.status}</span>
              </div>
            )) : <p>No issue reports yet.</p>}
          </div>

          <h3 className="sub-title">Return Requests</h3>
          <div className="support-list">
            {returnRequests.length ? returnRequests.slice(0, 3).map((item) => (
              <div className="support-row" key={item.id}>
                <div>
                  <strong>{item.productName}</strong>
                  <p>{item.reason} • {item.comment || 'No extra note added'}</p>
                </div>
                <span className="support-status return">{item.status}</span>
              </div>
            )) : <p>No return requests yet.</p>}
          </div>
        </article>
      </div>
    </section>
  )
}
