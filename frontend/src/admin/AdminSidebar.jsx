import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { ChartLineUp, Package, Tag, Users, Star, Ticket, List, X } from '@phosphor-icons/react'
import './AdminSidebar.css'

export default function AdminSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { to: '/admin',          label: 'Dashboard Overview', icon: <ChartLineUp size={20} />, end: true },
    { to: '/admin/products', label: 'Products',           icon: <Tag size={20} />,         end: false },
    { to: '/admin/orders',   label: 'Orders',             icon: <Package size={20} />,     end: false },
    { to: '/admin/users',    label: 'Users',              icon: <Users size={20} />,       end: false },
    { to: '/admin/reviews',  label: 'Reviews Analytics',  icon: <Star size={20} />,        end: false },
    { to: '/admin/coupons',  label: 'Coupons',            icon: <Ticket size={20} />,      end: false },
  ]

  const NavItems = () => (
    <nav className="admin-nav">
      {navItems.map(item => (
        <NavLink
          key={item.label}
          to={item.to}
          end={item.end}
          onClick={() => setMobileOpen(false)}
          className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
        >
          {item.icon}
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  )

  return (
    <>
      {/* ── Mobile hamburger trigger ── */}
      <button
        className="admin-sidebar-toggle"
        onClick={() => setMobileOpen(v => !v)}
        aria-label="Toggle admin menu"
      >
        <List size={22} />
      </button>

      {/* ── Mobile overlay ── */}
      {mobileOpen && (
        <div className="admin-sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* ── Desktop sidebar / Mobile drawer ── */}
      <aside className={`admin-sidebar ${mobileOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header">
          <p className="admin-sidebar-label">Admin Panel</p>
          <button
            className="admin-sidebar-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close admin menu"
          >
            <X size={18} />
          </button>
        </div>
        <NavItems />
      </aside>
    </>
  )
}
