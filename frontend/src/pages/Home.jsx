import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { bannerSlides, categories, products, testimonials } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import './Home.css'

export default function Home() {
  const { customProducts, recentlyViewed, orders, membership, user } = useStore()
  const [activeSlide, setActiveSlide] = useState(0)
  const catalog = useMemo(() => [...products, ...customProducts], [customProducts])

  const featured = useMemo(() => catalog.filter((product) => product.tags.includes('bestseller')).slice(0, 8), [catalog])
  const recentArrivals = useMemo(() => catalog.filter((product) => product.tags.includes('new')).slice(0, 4), [catalog])
  const personalized = useMemo(() => {
    const source = recentlyViewed[0] || orders[0]?.items?.[0]
    if (!source) return featured.slice(0, 4)
    return catalog
      .filter((item) => item.category === source.category && item.id !== source.id)
      .slice(0, 4)
  }, [catalog, featured, recentlyViewed, orders])

  const reorderPicks = useMemo(() => {
    return (orders[0]?.items || []).slice(0, 4)
  }, [orders])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % bannerSlides.length)
    }, 5000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <main className="home-page">
      <section className="banner">
        {bannerSlides.map((slide, index) => (
          <div key={slide.id} className={`banner-slide ${index === activeSlide ? 'active' : ''}`}>
            <img src={slide.image} alt={slide.title} />
          </div>
        ))}
        <div className="banner-overlay" />
        <div className="banner-content container">
          <div className="banner-badge">
            <span className="badge badge-gold">{bannerSlides[activeSlide].badge}</span>
          </div>
          <p className="banner-sub">{bannerSlides[activeSlide].subtitle}</p>
          <h1 className="banner-title">{bannerSlides[activeSlide].title}</h1>
          <p className="banner-desc">{bannerSlides[activeSlide].description}</p>
          <div className="banner-actions">
            <Link to={bannerSlides[activeSlide].ctaLink} className="btn btn-primary">{bannerSlides[activeSlide].cta}</Link>
            <Link to="/beauty-journal" className="btn-outline-white">Beauty Journal</Link>
          </div>
        </div>
        <button className="banner-arrow prev" onClick={() => setActiveSlide((activeSlide - 1 + bannerSlides.length) % bannerSlides.length)} aria-label="Previous slide">‹</button>
        <button className="banner-arrow next" onClick={() => setActiveSlide((activeSlide + 1) % bannerSlides.length)} aria-label="Next slide">›</button>
        <div className="banner-dots">
          {bannerSlides.map((slide, index) => (
            <button key={slide.id} className={`dot ${index === activeSlide ? 'active' : ''}`} onClick={() => setActiveSlide(index)} aria-label={`Go to slide ${index + 1}`} />
          ))}
        </div>
      </section>

      <section className="marquee-strip">
        <div className="marquee-track">
          {['Free shipping over ₹5,000', 'Luxury skincare rituals', 'Exclusive members-only offers', 'Cruelty-free formulas', 'New arrivals every week', 'Glow starts here'].concat(['Free shipping over ₹5,000', 'Luxury skincare rituals', 'Exclusive members-only offers', 'Cruelty-free formulas', 'New arrivals every week', 'Glow starts here']).map((item, index) => (
            <span key={`${item}-${index}`} className="marquee-item">{item}</span>
          ))}
        </div>
      </section>

      <section className="features-section">
        <div className="container features-grid">
          <article className="feature-card">
            <span className="feat-icon">🚚</span>
            <div>
              <h4>Fast Shipping</h4>
              <p>Swift dispatch with premium packaging.</p>
            </div>
          </article>
          <article className="feature-card">
            <span className="feat-icon">🌿</span>
            <div>
              <h4>Clean Formulas</h4>
              <p>Skincare that feels as good as it looks.</p>
            </div>
          </article>
          <article className="feature-card">
            <span className="feat-icon">🎁</span>
            <div>
              <h4>Gift-Ready</h4>
              <p>Thoughtful presentation for every order.</p>
            </div>
          </article>
          <article className="feature-card">
            <span className="feat-icon">✨</span>
            <div>
              <h4>Curated Luxe</h4>
              <p>Editor-approved beauty across every category.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="section-title">
            <h2>Shop by Category</h2>
            <p className="subtitle">Discover rituals, icons, and everyday indulgence</p>
            <div className="title-divider" />
          </div>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link key={category.id} to={`/products?category=${category.id}`} className="cat-card" style={{ backgroundColor: category.color }}>
                <div className="cat-img-wrap">
                  <img src={category.image} alt={category.label} />
                </div>
                <div className="cat-info">
                  <span className="cat-icon">{category.icon}</span>
                  <h3>{category.label}</h3>
                  <p>{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-title">
            <h2>Featured Products</h2>
            <p className="subtitle">Our bestselling beauty picks, chosen for glow and performance</p>
            <div className="title-divider" />
          </div>
          <div className="products-grid">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="view-all-wrap">
            <Link to="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      <section className="personalized-section">
        <div className="container">
          <div className="section-title">
            <h2>Just For You{user?.name ? `, ${user.name.split(' ')[0]}` : ''}</h2>
            <p className="subtitle">Personalized picks based on your recent beauty journey</p>
            <div className="title-divider" />
          </div>

          <div className="insider-strip">
            <span className="badge badge-gold">Beauty Insider {membership?.tier || 'Silver'}</span>
            <p>{membership?.points || 0} points available for your next reward unlock.</p>
          </div>

          <div className="products-grid">
            {personalized.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {reorderPicks.length > 0 && (
        <section className="reorder-section">
          <div className="container">
            <div className="section-title">
              <h2>Reorder Your Favorites</h2>
              <p className="subtitle">Your last order picks are one tap away</p>
              <div className="title-divider" />
            </div>
            <div className="products-grid">
              {reorderPicks.map((p) => <ProductCard key={`reorder-${p.id}`} product={p} />)}
            </div>
          </div>
        </section>
      )}

      <section className="new-arrivals-banner">
        <div className="container nab-inner">
          <div className="nab-text">
            <span className="badge badge-pink">Just Landed</span>
            <h2>Fresh formulas for your next ritual</h2>
            <p>From luminous eye care to restorative hair masks, our newest launches are designed to elevate everyday beauty into something indulgent.</p>
            <Link to="/products?tag=new" className="btn btn-primary">Shop New Arrivals</Link>
          </div>
          <div className="nab-image">
            <img src={recentArrivals[0]?.images?.[0] || bannerSlides[0].image} alt="New arrivals" />
          </div>
        </div>
      </section>

      <section className="testimonials-section">
        <div className="container">
          <div className="section-title">
            <h2>What Our Customers Say</h2>
            <p className="subtitle">Real routines, real glow, real results</p>
            <div className="title-divider" />
          </div>
          <div className="testimonials-grid">
            {testimonials.map((item) => (
              <article key={item.id} className="testimonial-card">
                <div className="tcard-header">
                  <img className="tcard-avatar" src={item.avatar} alt={item.name} />
                  <div>
                    <h3 className="tcard-name">{item.name}</h3>
                    <div className="stars">{'★'.repeat(item.rating)}</div>
                  </div>
                </div>
                <p className="tcard-text">“{item.text}”</p>
                <p className="tcard-product">Loved: {item.product}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
