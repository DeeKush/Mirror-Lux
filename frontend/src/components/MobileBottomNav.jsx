import { Link, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { House, ShoppingBag, Sparkle, Heart, ShoppingCart } from '@phosphor-icons/react'
import './MobileBottomNav.css'

export default function MobileBottomNav() {
  const location = useLocation()
  const { cartCount, wishlist } = useStore()

  const items = [
    { to: '/', label: 'Home', icon: <House size={22} weight="duotone" /> },
    { to: '/products', label: 'Shop', icon: <ShoppingBag size={22} weight="duotone" /> },
    { to: '/beauty-quiz', label: 'Quiz', icon: <Sparkle size={22} weight="duotone" /> },
    { to: '/wishlist', label: 'Wish', icon: <Heart size={22} weight="duotone" />, count: wishlist.length },
    { to: '/cart', label: 'Cart', icon: <ShoppingCart size={22} weight="duotone" />, count: cartCount },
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
