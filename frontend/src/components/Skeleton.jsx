import './Skeleton.css'

/* ─── Base Skeleton Block ─── */
export function Skeleton({ width = '100%', height = '1rem', borderRadius = '6px', style = {} }) {
  return (
    <span
      className="skeleton-shimmer"
      style={{ display: 'block', width, height, borderRadius, ...style }}
      aria-hidden="true"
    />
  )
}

/* ─── Product Card Skeleton ─── */
export function ProductCardSkeleton() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton-card__image">
        <span className="skeleton-shimmer" style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>
      <div className="skeleton-card__body">
        <Skeleton height="0.7rem" width="45%" borderRadius="4px" style={{ marginBottom: '8px' }} />
        <Skeleton height="1rem" width="80%" borderRadius="4px" style={{ marginBottom: '6px' }} />
        <Skeleton height="0.8rem" width="55%" borderRadius="4px" style={{ marginBottom: '14px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Skeleton height="1.1rem" width="35%" borderRadius="4px" />
          <Skeleton height="2rem" width="2rem" borderRadius="50%" />
        </div>
      </div>
    </div>
  )
}

/* ─── Product Grid Skeleton — renders N cards ─── */
export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="products-grid" aria-label="Loading products...">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

/* ─── Product Detail Skeleton ─── */
export function ProductDetailSkeleton() {
  return (
    <div className="skeleton-detail" aria-hidden="true">
      <div className="skeleton-detail__image">
        <span className="skeleton-shimmer" style={{ display: 'block', width: '100%', height: '100%' }} />
      </div>
      <div className="skeleton-detail__info">
        <Skeleton height="0.8rem" width="30%" style={{ marginBottom: '12px' }} />
        <Skeleton height="2rem" width="75%" style={{ marginBottom: '8px' }} />
        <Skeleton height="1rem" width="40%" style={{ marginBottom: '20px' }} />
        <Skeleton height="1rem" width="100%" style={{ marginBottom: '6px' }} />
        <Skeleton height="1rem" width="90%" style={{ marginBottom: '6px' }} />
        <Skeleton height="1rem" width="70%" style={{ marginBottom: '24px' }} />
        <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
          {[1, 2, 3, 4].map(i => (
            <Skeleton key={i} height="2rem" width="2rem" borderRadius="50%" />
          ))}
        </div>
        <Skeleton height="3rem" width="100%" borderRadius="32px" />
      </div>
    </div>
  )
}

/* ─── Table Rows Skeleton (Admin) ─── */
export function TableRowsSkeleton({ cols = 4, rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} style={{ borderBottom: '1px solid #eee' }}>
          {Array.from({ length: cols }).map((_, c) => (
            <td key={c} style={{ padding: '14px 12px' }}>
              <Skeleton height="0.85rem" width={c === 0 ? '60%' : '40%'} />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

/* ─── Order List Skeleton ─── */
export function OrdersSkeleton({ count = 3 }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
            <Skeleton height="1rem" width="30%" />
            <Skeleton height="1rem" width="15%" />
          </div>
          <Skeleton height="0.8rem" width="50%" style={{ marginBottom: '8px' }} />
          <Skeleton height="0.8rem" width="35%" />
        </div>
      ))}
    </div>
  )
}

/* ─── Full Page Spinner ─── */
export function PageSpinner({ message = 'Loading...' }) {
  return (
    <div className="page-spinner" role="status" aria-label={message}>
      <div className="page-spinner__ring" />
      <p className="page-spinner__text">{message}</p>
    </div>
  )
}

/* ─── Inline Spinner (button / small area) ─── */
export function Spinner({ size = 20, color = 'var(--pink-dark)' }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      style={{ animation: 'spin 0.75s linear infinite', display: 'block' }}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" opacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </svg>
  )
}
