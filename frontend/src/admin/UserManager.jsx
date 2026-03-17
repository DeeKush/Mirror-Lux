import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'

function RoleBadge({ role }) {
  const isAdmin = role === 'admin'
  return (
    <span style={{
      padding: '4px 10px',
      borderRadius: '12px',
      backgroundColor: isAdmin ? '#f3e8fc' : '#e0f2f1',
      color: isAdmin ? '#8338ec' : '#008060',
      fontSize: '12px',
      fontWeight: 700,
    }}>
      {role || 'user'}
    </span>
  )
}

export default function UserManager() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUsers() {
      setLoading(true)
      try {
        if (!db) return
        const snapshot = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc')))
        const items = []
        snapshot.forEach(doc => items.push({ id: doc.id, ...doc.data() }))
        setUsers(items)
      } catch (err) {
        console.error('Error fetching users', err)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  if (loading) return <p>Loading users...</p>

  return (
    <div>
      <h2 style={{ marginBottom: '24px' }}>User Management</h2>

      {/* ─── DESKTOP: Table View ─── */}
      <div className="desktop-only" style={{ backgroundColor: '#fff', borderRadius: '12px', overflowX: 'auto', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ minWidth: '600px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: '#f9f9f9', borderBottom: '2px solid #eaeaea' }}>
              <tr>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Name</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Email</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Role</th>
                <th style={{ padding: '16px 20px', color: '#666', fontWeight: '600' }}>Join Date</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan="4" style={{ padding: '20px', textAlign: 'center' }}>No users found.</td></tr>
              ) : users.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid #eaeaea' }}>
                  <td style={{ padding: '16px 20px', fontWeight: 600 }}>{user.name || 'Guest'}</td>
                  <td style={{ padding: '16px 20px', color: '#666' }}>{user.email || 'N/A'}</td>
                  <td style={{ padding: '16px 20px' }}>
                    <RoleBadge role={user.role} />
                  </td>
                  <td style={{ padding: '16px 20px', color: '#666', fontSize: '13px' }}>
                    {user.createdAt ? new Date(user.createdAt.seconds * 1000).toLocaleDateString() : 'Unknown'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── MOBILE: Card View ─── */}
      <div className="mobile-only" style={{ flexDirection: 'column' }}>
        {users.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '24px' }}>No users found.</p>
        ) : users.map(user => (
          <div key={user.id} className="admin-mobile-card">
            <div className="admin-mobile-card-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--pink-dark), var(--gold))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontSize: '16px',
                  fontWeight: 700,
                  flexShrink: 0,
                }}>
                  {String(user.name || user.email || 'G')[0].toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '15px' }}>{user.name || 'Guest'}</div>
                  <div style={{ fontSize: '12px', color: '#888', marginTop: '2px' }}>{user.email || 'N/A'}</div>
                </div>
              </div>
              <RoleBadge role={user.role} />
            </div>
            <div className="admin-mobile-card-row">
              <span className="admin-mobile-card-label">Joined</span>
              <span style={{ fontSize: '13px', color: '#555' }}>
                {user.createdAt ? new Date(user.createdAt.seconds * 1000).toLocaleDateString() : 'Unknown'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
