import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import './MobileBottomNav.css'

export default function MobileBottomNav() {
  const location = useLocation()
  const { cartCount, wishlist } = useStore()

  const items = [
    { to: '/', label: 'Home', icon: '🏠' },
    { to: '/products', label: 'Shop', icon: '🛍️' },
    { to: '/beauty-quiz', label: 'Quiz', icon: '✨' },
    { to: '/wishlist', label: 'Wish', icon: '❤️', count: wishlist.length },
    { to: '/cart', label: 'Cart', icon: '🧺', count: cartCount },
  ]

  if (location.pathname === '/login') {
    return null
  }

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile bottom navigation">
      {items.map((item) => {
        const active = item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
        return (
          <Link key={item.to} to={item.to} className={`mbn-item ${active ? 'active' : ''}`}>
            <span className="icon">{item.icon}</span>
            <span className="label">{item.label}</span>
            {!!item.count && <span className="count">{item.count}</span>}
          </Link>
        )
      })}
    </nav>
  )
}
