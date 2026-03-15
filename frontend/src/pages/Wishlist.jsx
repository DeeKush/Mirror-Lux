import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import ProductCard from '../components/ProductCard'
import './Wishlist.css'

export default function Wishlist() {
  const { wishlist, addToCart } = useStore()

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <div className="container">
          <h1>My Wishlist</h1>
          <p>{wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved</p>
        </div>
      </div>

      <div className="container wishlist-body">
        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <span>💔</span>
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favourite beauty finds here and never lose track of them.</p>
            <Link to="/products" className="btn btn-primary">Explore Products</Link>
          </div>
        ) : (
          <>
            <div className="wishlist-actions-bar">
              <span className="wl-hint">❤️ Items you love, all in one place</span>
              <button
                className="btn btn-outline"
                onClick={() => {
                  wishlist.forEach(p => addToCart(p))
                }}
              >
                Add All to Cart
              </button>
            </div>
            <div className="products-grid">
              {wishlist.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
