import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import {
  Flower,
  Sun,
  Moon,
  Heart,
  ShoppingCart,
  Package,
  ChatCircle,
  UserCircle,
  Bell,
} from '@phosphor-icons/react'
import './Navbar.css'

// Levenshtein distance for fuzzy typo matching
function levenshtein(a, b) {
  const m = a.length, n = b.length
  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)))
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])
  return dp[m][n]
}

function fuzzyNormalize(term, candidates) {
  const q = term.trim().toLowerCase().replace(/\s+/g, ' ')
  if (!q) return q
  // Check exact / prefix match first
  const exactMatch = candidates.find(c => c.toLowerCase().startsWith(q))
  if (exactMatch) return q
  // Find best fuzzy match within threshold
  let best = q, bestScore = Infinity
  for (const c of candidates) {
    const cLow = c.toLowerCase()
    const words = cLow.split(' ')
    for (const word of words) {
      const dist = levenshtein(q, word)
      const threshold = q.length <= 4 ? 1 : q.length <= 7 ? 2 : 3
      if (dist < bestScore && dist <= threshold) {
        bestScore = dist
        best = cLow
      }
    }
  }
  return best
}

export default function Navbar() {
  const {
    cartCount,
    wishlist,
    user,
    logout,
    notifications,
    customProducts,
    theme,
    toggleTheme,
    searchHistory,
    addSearchHistory,
    clearSearchHistory,
  } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [searchSuggestionsOpen, setSearchSuggestionsOpen] = useState(false)
  const searchRef = useRef(null)
  const userMenuRef = useRef(null)
  const navigate = useNavigate()
  const catalog = [...customProducts]
  const trendingSearches = ['hydrating serum', 'luxury fragrance', 'best seller', 'new makeup']
  const allSearchCandidates = [...catalog.map(p => p.name), ...trendingSearches]

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus()
  }, [searchOpen])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (searchRef.current && !searchRef.current.closest('.search-wrapper')?.contains(event.target)) {
        setSearchSuggestionsOpen(false)
        if (!searchQuery) setSearchOpen(false)
      }

      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    return () => document.removeEventListener('mousedown', handlePointerDown)
  }, [searchQuery])

  const runSearch = (value) => {
    const corrected = fuzzyNormalize(value, allSearchCandidates)
    if (!corrected) return
    addSearchHistory(corrected)
    navigate(`/products?search=${encodeURIComponent(corrected)}`)
    setSearchQuery('')
    setSearchOpen(false)
    setSearchSuggestionsOpen(false)
    setMenuOpen(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    runSearch(searchQuery)
  }

  const suggestions = [
    ...trendingSearches,
    ...catalog.map((item) => item.name),
  ]
    .filter((entry, index, arr) => arr.findIndex((item) => item.toLowerCase() === entry.toLowerCase()) === index)
    .filter((entry) => {
      if (!searchQuery) return true
      const q = searchQuery.toLowerCase()
      const e = entry.toLowerCase()
      if (e.includes(q)) return true
      // fuzzy: any word in entry within threshold distance
      const threshold = q.length <= 4 ? 1 : q.length <= 7 ? 2 : 3
      return e.split(' ').some(word => levenshtein(q, word) <= threshold)
    })
    .slice(0, 6)

  const recentSuggestions = searchHistory.slice(0, 4)
  const discoverySuggestions = searchQuery ? suggestions : trendingSearches.slice(0, 4)

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Shop' },
    { to: '/beauty-quiz', label: 'Beauty Quiz' },
    { to: '/orders', label: 'Orders' },
    { to: '/support', label: 'Support' },
    { to: '/beauty-journal', label: 'Journal' },
    { to: '/products?category=skincare', label: 'Skincare' },
    { to: '/products?category=makeup', label: 'Makeup' },
    { to: '/products?category=haircare', label: 'Hair Care' },
  ]

  const userInitial = typeof user?.name === 'string' && user.name.trim()
    ? user.name.trim()[0].toUpperCase()
    : 'U'

  const location = useLocation()

  const handleLogoClick = (e) => {
    setMenuOpen(false)
    if (location.pathname === '/') {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner container">

        {/* Logo */}
        <Link to="/" className="navbar-logo" onClick={handleLogoClick}>
          <Flower size={28} weight="duotone" className="logo-icon" color="#D8A48F" />
          <span className="logo-text">ZaraBeauty</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar-links">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          {/* Search */}
          <div className={`search-wrapper ${searchOpen ? 'open' : ''}`}>
            <form onSubmit={handleSearch} className="search-form">
              <input
                ref={searchRef}
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onFocus={() => setSearchSuggestionsOpen(true)}
                onBlur={() => {
                  window.setTimeout(() => {
                    if (!searchQuery) setSearchOpen(false)
                    setSearchSuggestionsOpen(false)
                  }, 120)
                }}
              />
              <button type="submit" className="search-submit" aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            </form>
            {searchSuggestionsOpen && (recentSuggestions.length > 0 || discoverySuggestions.length > 0) && (
              <div className="search-suggestions">
                {recentSuggestions.length > 0 && !searchQuery && (
                  <>
                    <div className="search-group-label">Recent Searches</div>
                    {recentSuggestions.map((entry) => (
                      <button
                        key={`recent-${entry}`}
                        type="button"
                        className="search-suggestion recent"
                        onMouseDown={() => runSearch(entry)}
                      >
                        {entry}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="search-clear-history"
                      onMouseDown={() => clearSearchHistory()}
                    >
                      Clear recent searches
                    </button>
                  </>
                )}
                {discoverySuggestions.length > 0 && (
                  <>
                    <div className="search-group-label">{searchQuery ? 'Suggestions' : 'Trending Searches'}</div>
                    {discoverySuggestions.map((entry) => (
                      <button
                        key={`suggestion-${entry}`}
                        type="button"
                        className="search-suggestion"
                        onMouseDown={() => runSearch(entry)}
                      >
                        {entry}
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
            <button className="icon-btn" onClick={() => setSearchOpen(v => !v)} aria-label="Toggle search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>
          </div>

          {/* Theme Toggle
          <button className="icon-btn theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <Sun size={20} weight="duotone" /> : <Moon size={20} weight="duotone" />}
          </button>
          */}

          {/* Wishlist */}
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
          </Link>

          {/* Cart */}
          <Link to="/cart" className="icon-btn" aria-label="Cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && <span className="badge-count">{cartCount}</span>}
          </Link>

          {/* User */}
          <div className="user-menu-wrapper" ref={userMenuRef}>
            <button
              className="icon-btn"
              onClick={() => { setUserMenuOpen(v => !v); setMenuOpen(false) }}
              aria-label="Account"
            >
              {user
                ? <span className="user-avatar">{userInitial}</span>
                : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                )
              }
            </button>
            {userMenuOpen && (
              <div className="user-dropdown" onMouseLeave={() => setUserMenuOpen(false)}>
                {user ? (
                  <>
                    <div className="dropdown-header">
                      <span className="user-avatar lg">{userInitial}</span>
                      <div>
                        <p className="name">{user.name}</p>
                        <p className="email">{user.email}</p>
                      </div>
                    </div>
                    <Link to="/wishlist" className="dropdown-item" onClick={() => setUserMenuOpen(false)}><Heart size={16} weight="duotone" /> My Wishlist</Link>
                    <Link to="/cart" className="dropdown-item" onClick={() => setUserMenuOpen(false)}><ShoppingCart size={16} weight="duotone" /> My Cart</Link>
                    <Link to="/orders" className="dropdown-item" onClick={() => setUserMenuOpen(false)}><Package size={16} weight="duotone" /> My Orders</Link>
                    <Link to="/support" className="dropdown-item" onClick={() => setUserMenuOpen(false)}><ChatCircle size={16} weight="duotone" /> Support Center</Link>
                    <Link to="/account" className="dropdown-item" onClick={() => setUserMenuOpen(false)}><UserCircle size={16} weight="duotone" /> Account</Link>
                    <Link to="/notifications" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                      <Bell size={16} weight="duotone" /> Notifications {notifications.some((note) => !note.read) ? '•' : ''}
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="dropdown-item" onClick={() => setUserMenuOpen(false)} style={{ color: 'var(--pink-dark)', fontWeight: 600 }}>
                        🛡️ Admin Dashboard
                      </Link>
                    )}
                    <div className="dropdown-divider" />
                    <button className="dropdown-item danger" onClick={() => { logout(); setUserMenuOpen(false) }}>Sign Out</button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>Sign In</Link>
                    <Link to="/login?mode=signup" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>Create Account</Link>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {user && (
          <div className="mobile-menu-profile">
            <span className="user-avatar lg">{userInitial}</span>
            <div>
              <p className="mobile-user-name">{user.name}</p>
              <p className="mobile-user-email">{user.email}</p>
            </div>
          </div>
        )}

        <div className="mobile-menu-section-label">Browse</div>
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}



        <div className="mobile-menu-footer">
          {user ? (
            <button className="btn btn-outline" onClick={() => { logout(); setMenuOpen(false) }}>Sign Out</button>
          ) : (
            <Link to="/login" className="btn btn-primary" onClick={() => setMenuOpen(false)}>Sign In</Link>
          )}
        </div>
      </div>
    </header>
  )
}
