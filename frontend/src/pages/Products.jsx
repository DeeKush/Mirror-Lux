import { useState, useMemo, useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import { ProductGridSkeleton } from '../components/Skeleton'
import { useStore } from '../context/StoreContext'
import { formatINR } from '../utils/currency'
import { applyImageFallback } from '../utils/media'
import './Products.css'

const SORT_OPTIONS = [
  { value: 'default',      label: 'Featured' },
  { value: 'price-asc',   label: 'Price: Low to High' },
  { value: 'price-desc',  label: 'Price: High to Low' },
  { value: 'rating',      label: 'Top Rated' },
  { value: 'newest',      label: 'New Arrivals' },
]

const PRICE_RANGES = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under ₹2,000',  min: 0, max: 20 },
  { label: '₹2,000 – ₹4,000',  min: 20, max: 40 },
  { label: '₹4,000 – ₹6,000',  min: 40, max: 60 },
  { label: 'Over ₹6,000',   min: 60, max: Infinity },
]

const correctionMap = {
  lipstik: 'lipstick',
  parfum: 'perfume',
  fondation: 'foundation',
  moustrizer: 'moisturizer',
}

const PRODUCTS_PER_PAGE = 16

function normalizeSearchTerm(term) {
  const normalized = term.trim().toLowerCase().replace(/\s+/g, ' ')
  return correctionMap[normalized] || normalized
}

export default function Products() {
  const {
    compareList,
    toggleCompare,
    clearCompare,
    isInCompare,
    searchHistory,
    addSearchHistory,
    clearSearchHistory,
    customProducts,
  } = useStore()
  const [searchParams, setSearchParams] = useSearchParams()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showDifferencesOnly, setShowDifferencesOnly] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const productsTopRef = useRef(null)
  const compareTableRef = useRef(null)

  const catalog = useMemo(() => [...products, ...customProducts], [customProducts])

  const [filters, setFilters] = useState({
    category: searchParams.get('category') || 'all',
    priceRange: 0,
    minRating: 0,
    tags: [],
    sort: 'default',
    search: searchParams.get('search') || '',
    brand: 'all',
    inStockOnly: false,
  })

  // Sync category from URL
  useEffect(() => {
    const cat = searchParams.get('category') || 'all'
    const search = searchParams.get('search') || ''
    const tag = searchParams.get('tag') || ''
    setFilters(f => ({
      ...f,
      category: cat,
      search,
      tags: tag ? [tag] : f.tags,
    }))
  }, [searchParams])

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [sidebarOpen])

  useEffect(() => {
    if (filters.search.trim().length >= 2) {
      const id = window.setTimeout(() => {
        addSearchHistory(normalizeSearchTerm(filters.search))
      }, 450)
      return () => window.clearTimeout(id)
    }
  }, [filters.search, addSearchHistory])

  useEffect(() => {
    setCurrentPage(1)
  }, [filters])

  const setFilter = (key, value) => {
    setFilters(f => ({ ...f, [key]: value }))
  }

  const availableBrands = useMemo(() => ['all', ...new Set(catalog.map((item) => item.brand))], [catalog])

  const filtered = useMemo(() => {
    let list = [...catalog]

    if (filters.category !== 'all') {
      list = list.filter(p => p.category === filters.category)
    }
    if (filters.search) {
      const q = normalizeSearchTerm(filters.search)
      if (q) {
        list = list.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some(tag => tag.toLowerCase().includes(q))
        )
      }
    }

    if (filters.brand !== 'all') {
      list = list.filter((product) => product.brand === filters.brand)
    }

    if (filters.inStockOnly) {
      list = list.filter((product) => product.stock > 0)
    }
    if (filters.tags.length > 0) {
      list = list.filter(p => filters.tags.some(t => p.tags.includes(t)))
    }
    const pr = PRICE_RANGES[filters.priceRange]
    list = list.filter(p => p.price >= pr.min && p.price < pr.max)

    if (filters.minRating > 0) {
      list = list.filter(p => p.rating >= filters.minRating)
    }

    switch (filters.sort) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break
      case 'price-desc': list.sort((a, b) => b.price - a.price); break
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break
      case 'newest':     list = list.filter(p => p.tags.includes('new')).concat(list.filter(p => !p.tags.includes('new'))); break
    }

    return list
  }, [filters, catalog])

  const compareRows = useMemo(() => {
    const rows = [
      { key: 'price', label: 'Price', values: compareList.map((item) => item.price), render: (value) => formatINR(value), winner: 'min' },
      { key: 'rating', label: 'Rating', values: compareList.map((item) => item.rating), render: (value) => `${value} ⭐`, winner: 'max' },
      { key: 'category', label: 'Category', values: compareList.map((item) => item.category), render: (value) => value },
      { key: 'stock', label: 'Stock', values: compareList.map((item) => item.stock), render: (value) => `${value}`, winner: 'max' },
    ]

    return rows.filter((row) => {
      if (!showDifferencesOnly) return true
      const first = String(row.values[0])
      return row.values.some((value) => String(value) !== first)
    })
  }, [compareList, showDifferencesOnly])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PRODUCTS_PER_PAGE))

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  useEffect(() => {
    // On pagination change, jump instantly to top as requested.
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [currentPage])

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE
    return filtered.slice(start, start + PRODUCTS_PER_PAGE)
  }, [filtered, currentPage])

  const visiblePages = useMemo(() => {
    const pages = []
    const start = Math.max(1, currentPage - 2)
    const end = Math.min(totalPages, start + 4)

    for (let page = start; page <= end; page += 1) {
      pages.push(page)
    }

    return pages
  }, [currentPage, totalPages])

  const clearFilters = () => {
    setFilters({
      category: 'all',
      priceRange: 0,
      minRating: 0,
      tags: [],
      sort: 'default',
      search: '',
      brand: 'all',
      inStockOnly: false,
    })
    setSearchParams({})
  }

  const handleHistorySearch = (term) => {
    const normalized = normalizeSearchTerm(term)
    setFilter('search', normalized)
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      next.set('search', normalized)
      return next
    })
  }

  const handleCompareFocus = () => {
    if (compareTableRef.current) {
      compareTableRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })
  }

  const hasActiveFilters = filters.category !== 'all' || filters.priceRange !== 0 || filters.minRating !== 0 || filters.tags.length > 0 || filters.search || filters.brand !== 'all' || filters.inStockOnly

  return (
    <div className="products-page">
      {/* Header */}
      <div className="products-header">
        <div className="container products-header-inner">
          <div>
            <h1
              style={{ cursor: 'pointer', textDecoration: 'underline' }}
              onClick={() => setCurrentPage(1)}
            >
              {filters.category !== 'all'
                ? categories.find(c => c.id === filters.category)?.label || 'Products'
                : 'All Products'}
            </h1>
            <p>{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>
          </div>
          <div className="header-controls">
            {/* Search */}
            <div className="inline-search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input
                type="text"
                placeholder="Search..."
                value={filters.search}
                onChange={e => setFilter('search', e.target.value)}
              />
            </div>
            {/* Sort */}
            <select className="sort-select" value={filters.sort} onChange={e => setFilter('sort', e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            {/* Mobile filter toggle */}
            <button className="filter-toggle-btn" onClick={() => setSidebarOpen(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/>
              </svg>
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="products-content-block">
        {searchHistory.length > 0 && (
          <div className="container search-history-row">
            <div className="history-label">Recent Searches:</div>
            <div className="history-chips">
              {searchHistory.slice(0, 6).map((term) => (
                <button key={term} className="history-chip" onClick={() => handleHistorySearch(term)}>
                  {term}
                </button>
              ))}
              <button className="history-clear" onClick={clearSearchHistory}>Clear</button>
            </div>
          </div>
        )}

        <div className="container products-body" ref={productsTopRef}>
        {/* Sidebar */}
        <aside className={`filters-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <h3>Filters</h3>
            <div className="sidebar-header-actions">
              {hasActiveFilters && <button className="clear-btn" onClick={clearFilters}>Clear All</button>}
              <button className="close-sidebar" onClick={() => setSidebarOpen(false)} aria-label="Close">✕</button>
            </div>
          </div>

          {/* Category */}
          <div className="filter-group">
            <h4>Category</h4>
            <div className="filter-options">
              <label className={`filter-option ${filters.category === 'all' ? 'active' : ''}`}>
                <input type="radio" name="cat" value="all" checked={filters.category === 'all'} onChange={() => setFilter('category', 'all')} />
                All Categories
              </label>
              {categories.map(cat => (
                <label key={cat.id} className={`filter-option ${filters.category === cat.id ? 'active' : ''}`}>
                  <input type="radio" name="cat" value={cat.id} checked={filters.category === cat.id} onChange={() => setFilter('category', cat.id)} />
                  {cat.icon} {cat.label}
                </label>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="filter-group">
            <h4>Price Range</h4>
            <div className="filter-options">
              {PRICE_RANGES.map((pr, i) => (
                <label key={i} className={`filter-option ${filters.priceRange === i ? 'active' : ''}`}>
                  <input type="radio" name="price" value={i} checked={filters.priceRange === i} onChange={() => setFilter('priceRange', i)} />
                  {pr.label}
                </label>
              ))}
            </div>
          </div>

          {/* Rating */}
          <div className="filter-group">
            <h4>Minimum Rating</h4>
            <div className="filter-options">
              {[0, 3, 3.5, 4, 4.5].map(r => (
                <label key={r} className={`filter-option ${filters.minRating === r ? 'active' : ''}`}>
                  <input type="radio" name="rating" value={r} checked={filters.minRating === r} onChange={() => setFilter('minRating', r)} />
                  {r === 0 ? 'All Ratings' : `${r}+ ⭐`}
                </label>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div className="filter-group">
            <h4>Tags</h4>
            <div className="tags-filter">
              {['bestseller','new','luxury'].map(tag => (
                <button
                  key={tag}
                  className={`tag-btn ${filters.tags.includes(tag) ? 'active' : ''}`}
                  onClick={() => {
                    setFilters(f => ({
                      ...f,
                      tags: f.tags.includes(tag) ? f.tags.filter(t => t !== tag) : [...f.tags, tag]
                    }))
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Brand</h4>
            <div className="filter-options">
              {availableBrands.map((brand) => (
                <label key={brand} className={`filter-option ${filters.brand === brand ? 'active' : ''}`}>
                  <input type="radio" name="brand" value={brand} checked={filters.brand === brand} onChange={() => setFilter('brand', brand)} />
                  {brand === 'all' ? 'All Brands' : brand}
                </label>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <h4>Availability</h4>
            <label className={`filter-option ${filters.inStockOnly ? 'active' : ''}`}>
              <input type="checkbox" checked={filters.inStockOnly} onChange={(e) => setFilter('inStockOnly', e.target.checked)} />
              In Stock Only
            </label>
          </div>

          <button className="btn btn-primary apply-btn" onClick={() => setSidebarOpen(false)}>
            Apply Filters ({filtered.length})
          </button>
        </aside>

        {/* Overlay */}
        {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />}

        {/* Grid */}
        <div className="products-main">
          {filtered.length > 0 ? (
            <>
              <div className="products-grid">
              {paginatedProducts.map((p, i) => (
                <div key={p.id} className="product-with-compare" style={{ animationDelay: `${i * 0.05}s` }}>
                  <ProductCard product={p} />
                  <button
                    className={`compare-btn ${isInCompare(p.id) ? 'active' : ''}`}
                    onClick={() => toggleCompare(p)}
                    aria-pressed={isInCompare(p.id)}
                  >
                    {isInCompare(p.id) ? '✓ Added to Compare' : '+ Add to Compare'}
                  </button>
                </div>
              ))}
              </div>

              {totalPages > 1 && (
                <nav className="pagination" aria-label="Products pagination">
                  <button className="pagination-btn" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1}>
                    Previous
                  </button>

                  <div className="pagination-pages">
                    {visiblePages.map((page) => (
                      <button
                        key={page}
                        className={`pagination-page ${page === currentPage ? 'active' : ''}`}
                        onClick={() => setCurrentPage(page)}
                        aria-current={page === currentPage ? 'page' : undefined}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button className="pagination-btn" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages}>
                    Next
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
            </div>
          )}
        </div>
        </div>
      </div>

      {compareList.length > 0 && (
        <aside className="compare-bar">
          <div className="container compare-bar-inner">
            <div className="compare-summary">
              <span className="compare-summary-kicker">Compare Tray</span>
              <strong>{compareList.length} of 3 products selected</strong>
              <p>Select at least 2 products to review differences.</p>
            </div>
            <div className="compare-items">
              {compareList.map((item) => (
                <article className="compare-item" key={item.id}>
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    onError={(event) => applyImageFallback(event, item.images[1])}
                  />
                  <div className="compare-item-copy">
                    <h4>{item.name}</h4>
                    <p>{item.brand}</p>
                    <span>{formatINR(item.price)}</span>
                  </div>
                  <button
                    type="button"
                    className="compare-remove"
                    onClick={() => toggleCompare(item)}
                    aria-label={`Remove ${item.name} from compare`}
                  >
                    ✕
                  </button>
                </article>
              ))}
            </div>
            <div className="compare-actions">
              <button className="btn btn-outline" onClick={clearCompare}>Clear</button>
              <button className="btn btn-primary compare-review-btn" onClick={handleCompareFocus} disabled={compareList.length < 2}>
                View Compare {compareList.length}/3
              </button>
            </div>
          </div>

          {compareList.length >= 2 && (
            <div className="container compare-table-wrap" ref={compareTableRef}>
              <label className="compare-toggle">
                <input
                  type="checkbox"
                  checked={showDifferencesOnly}
                  onChange={(event) => setShowDifferencesOnly(event.target.checked)}
                />
                Show differences only
              </label>
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Criteria</th>
                    {compareList.map((item) => <th key={`head-${item.id}`}>{item.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => {
                    const max = row.winner === 'max' ? Math.max(...row.values) : null
                    const min = row.winner === 'min' ? Math.min(...row.values) : null

                    return (
                      <tr key={row.key}>
                        <td>{row.label}</td>
                        {row.values.map((value, index) => {
                          const isWinner = (row.winner === 'max' && value === max) || (row.winner === 'min' && value === min)

                          return (
                            <td key={`${row.key}-${compareList[index].id}`} className={isWinner ? 'winner' : ''}>
                              {row.render(value)}
                            </td>
                          )
                        })}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </aside>
      )}
    </div>
  )
}
