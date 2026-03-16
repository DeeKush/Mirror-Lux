import { useEffect, useState } from 'react'
import { db } from '../lib/firebase'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'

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
        console.error("Error fetching users", err)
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

      <div style={{ backgroundColor: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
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
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '12px', 
                    backgroundColor: user.role === 'admin' ? '#f3e8fc' : '#e0f2f1', 
                    color: user.role === 'admin' ? '#8338ec' : '#008060',
                    fontSize: '12px', 
                    fontWeight: 600 
                  }}>
                    {user.role || 'user'}
                  </span>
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
  )
}
