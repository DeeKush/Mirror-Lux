import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs } from 'firebase/firestore'
import { Star, TrendUp, TrendDown, ChartBar } from '@phosphor-icons/react'

export default function ReviewAnalytics() {
  const [stats, setStats] = useState({
    avgRating: 0,
    totalReviews: 0,
    mostReviewed: null,
    lowestRated: null
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchReviewStats() {
      setLoading(true)
      try {
        if (!db) return
        const snapshot = await getDocs(collection(db, 'products'))
        let totalSum = 0
        let totalCount = 0
        let mostRevProduct = null
        let lowestProduct = null

        snapshot.forEach(doc => {
          const p = { id: doc.id, ...doc.data() }
          const revs = Number(p.reviews) || 0
          const rate = Number(p.rating) || 0

          if (revs > 0) {
            totalCount += revs
            totalSum += (rate * revs)

            if (!mostRevProduct || revs > mostRevProduct.reviews) mostRevProduct = p
            if (!lowestProduct || rate < lowestProduct.rating) lowestProduct = p
          }
        })

        setStats({
          avgRating: totalCount ? (totalSum / totalCount).toFixed(1) : 0,
          totalReviews: totalCount,
          mostReviewed: mostRevProduct,
          lowestRated: lowestProduct
        })

      } catch (err) {
        console.error("Error fetching review analytics", err)
      } finally {
        setLoading(false)
      }
    }
    fetchReviewStats()
  }, [])

  if (loading) return <p>Loading analytics...</p>

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Review Analytics</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#fff8e1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Star size={24} color="#ffb300" weight="fill" />
          </div>
          <div>
            <h4 style={{ margin: 0, color: '#666', fontSize: '14px', fontWeight: '500' }}>Store Avg Rating</h4>
            <p style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#111' }}>{stats.avgRating} / 5.0</p>
          </div>
        </div>

        <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#e3f2fd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChartBar size={24} color="#1e88e5" weight="bold" />
          </div>
          <div>
            <h4 style={{ margin: 0, color: '#666', fontSize: '14px', fontWeight: '500' }}>Total Reviews</h4>
            <p style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#111' }}>{stats.totalReviews}</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#008060' }}>
            <TrendUp size={24} weight="bold" />
            <h3 style={{ margin: 0, fontSize: '18px' }}>Most Reviewed Product</h3>
          </div>
          {stats.mostReviewed ? (
            <div>
              <p style={{ fontWeight: '600', fontSize: '16px', margin: '0 0 8px' }}>{stats.mostReviewed.name}</p>
              <p style={{ color: '#666', margin: 0 }}>{stats.mostReviewed.reviews} Total Reviews</p>
              <p style={{ color: '#ffb300', fontWeight: '600', margin: '4px 0 0' }}>⭐ {Number(stats.mostReviewed.rating).toFixed(1)} Rating</p>
            </div>
          ) : <p style={{ color: '#666' }}>No review data.</p>}
        </div>

        <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#ef4444' }}>
            <TrendDown size={24} weight="bold" />
            <h3 style={{ margin: 0, fontSize: '18px' }}>Lowest Rated Product</h3>
          </div>
          {stats.lowestRated ? (
            <div>
              <p style={{ fontWeight: '600', fontSize: '16px', margin: '0 0 8px' }}>{stats.lowestRated.name}</p>
              <p style={{ color: '#ffb300', fontWeight: '600', margin: '0 0 4px' }}>⭐ {Number(stats.lowestRated.rating).toFixed(1)} Rating</p>
              <p style={{ color: '#666', margin: 0 }}>Based on {stats.lowestRated.reviews} reviews</p>
            </div>
          ) : <p style={{ color: '#666' }}>No review data.</p>}
        </div>
      </div>
    </div>
  )
}
