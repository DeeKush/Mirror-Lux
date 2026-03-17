import { NavLink } from 'react-router-dom'
import { ChartLineUp, Package, Tag, Users, Star, Ticket } from '@phosphor-icons/react'

export default function AdminSidebar() {
  const navItems = [
    { to: '/admin', label: 'Dashboard Overview', icon: <ChartLineUp size={20} />, end: true },
    { to: '/admin/products', label: 'Products', icon: <Tag size={20} />, end: false },
    { to: '/admin/orders', label: 'Orders', icon: <Package size={20} />, end: false },
    { to: '/admin/users', label: 'Users', icon: <Users size={20} />, end: false },
    { to: '/admin/reviews', label: 'Reviews Analytics', icon: <Star size={20} />, end: false },
    { to: '/admin/coupons', label: 'Coupons', icon: <Ticket size={20} />, end: false },
  ]

  return (
    <div style={{
      width: '250px',
      backgroundColor: '#fff',
      borderRight: '1px solid #eaeaea',
      padding: '20px 0',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h3 style={{
        padding: '16px 20px',
        marginBottom: '8px',
        fontSize: '11px',
        textTransform: 'uppercase',
        letterSpacing: '1.5px',
        color: '#aaa',
        fontWeight: 700
      }}>Admin Panel</h3>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {navItems.map(item => (
          <NavLink
            key={item.label}
            to={item.to}
            end={item.end}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 20px',
              textDecoration: 'none',
              color: isActive ? 'var(--pink-dark)' : '#333',
              backgroundColor: isActive ? 'var(--pink-light)' : 'transparent',
              fontWeight: isActive ? '600' : '400',
              borderRight: isActive ? '3px solid var(--pink-dark)' : '3px solid transparent'
            })}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
