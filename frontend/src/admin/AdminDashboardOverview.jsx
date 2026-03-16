import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore'
import { Package, Users, Tag, CurrencyDollar, WarningCircle } from '@phosphor-icons/react'

function StatCard({ title, value, icon, color }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      padding: '24px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
      display: 'flex',
      alignItems: 'center',
      gap: '16px'
    }}>
      <div style={{
        width: '50px', height: '50px',
        borderRadius: '50%',
        backgroundColor: color || '#f0f0f0',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        {icon}
      </div>
      <div>
        <h4 style={{ margin: 0, color: '#666', fontSize: '14px', fontWeight: '500' }}>{title}</h4>
        <p style={{ margin: 0, fontSize: '24px', fontWeight: '700', color: '#111' }}>{value}</p>
      </div>
    </div>
  )
}

export default function AdminDashboardOverview() {
  const [stats, setStats] = useState({
    products: 0, orders: 0, users: 0, revenue: 0, lowStock: 0, recentOrders: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      if (!db) return setLoading(false)
      try {
        // Fetch users
        const usersSnap = await getDocs(collection(db, 'users'))
        const usersCount = usersSnap.size

        // Fetch products
        const productsSnap = await getDocs(collection(db, 'products'))
        let productsCount = productsSnap.size
        let lowStockCount = 0
        productsSnap.forEach(doc => {
          if (doc.data().stock <= 5) lowStockCount++
        })

        // Fetch orders
        const ordersQuery = query(collection(db, 'orders'), orderBy('createdAt', 'desc'))
        const ordersSnap = await getDocs(ordersQuery)
        const ordersCount = ordersSnap.size
        let totalRevenue = 0
        const recentOrders = []
        
        ordersSnap.forEach((doc) => {
          const data = doc.data()
          totalRevenue += data.totalPrice || 0
          if (recentOrders.length < 5) {
            recentOrders.push({ id: doc.id, ...data })
          }
        })

        setStats({
          products: productsCount,
          users: usersCount,
          orders: ordersCount,
          revenue: totalRevenue,
          lowStock: lowStockCount,
          recentOrders
        })
      } catch (err) {
        console.error("Error fetching overview stats", err)
      } finally {
        setLoading(false)
      }
    }
    fetchStats()
  }, [])

  if (loading) return <p>Loading dashboard...</p>
  if (!db) return <p>Firebase not connected. Check .env config.</p>

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>Dashboard Overview</h2>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <StatCard title="Total Revenue" value={`$${stats.revenue.toFixed(2)}`} icon={<CurrencyDollar size={24} color="#008060" />} color="#e0f2f1" />
        <StatCard title="Total Orders" value={stats.orders} icon={<Package size={24} color="#2b52d6" />} color="#e8effc" />
        <StatCard title="Total Users" value={stats.users} icon={<Users size={24} color="#8338ec" />} color="#f3e8fc" />
        <StatCard title="Total Products" value={stats.products} icon={<Tag size={24} color="#ff006e" />} color="#ffe5ec" />
        <StatCard title="Low Stock Alerts" value={stats.lowStock} icon={<WarningCircle size={24} color="#f59e0b" />} color="#fef3c7" />
      </div>

      <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginBottom: '16px' }}>Recent Orders</h3>
        {stats.recentOrders.length === 0 ? <p>No orders yet.</p> : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eaeaea' }}>
                <th style={{ padding: '12px 8px' }}>Order ID</th>
                <th style={{ padding: '12px 8px' }}>Status</th>
                <th style={{ padding: '12px 8px' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentOrders.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '12px 8px' }}>{order.id}</td>
                  <td style={{ padding: '12px 8px' }}>
                    <span style={{ 
                      padding: '4px 10px', 
                      borderRadius: '12px', 
                      backgroundColor: 'var(--gray-200)', 
                      fontSize: '12px', 
                      fontWeight: 600 
                    }}>
                      {order.orderStatus || 'Pending'}
                    </span>
                  </td>
                  <td style={{ padding: '12px 8px', fontWeight: 600 }}>${(order.totalPrice || 0).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
