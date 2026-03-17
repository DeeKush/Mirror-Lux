import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { bannerSlides, categories, products, testimonials } from '../data/products'
import ProductCard from '../components/ProductCard'
import { ProductGridSkeleton } from '../components/Skeleton'
import { useStore } from '../context/StoreContext'
import { Truck, Leaf, Gift, Star, Sparkle, Wind, Palette, Drop, HandHeart, Quotes } from '@phosphor-icons/react'
import './Home.css'

const IconMap = { Sparkle, Wind, Palette, Drop, HandHeart }

export default function Home() {
  const { customProducts, recentlyViewed, orders, membership, user, getAllProductReviews } = useStore()
  const [activeSlide, setActiveSlide] = useState(0)
  const [loading, setLoading] = useState(true)

  const catalog = useMemo(() => Object.values([...products, ...customProducts].reduce((acc, p) => { acc[p.id?.toString()] = p; return acc; }, {})), [customProducts])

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

  const combinedTestimonials = useMemo(() => {
    const allUserReviews = getAllProductReviews()
    const bestUserReviews = allUserReviews
      .filter(review => review.rating === 5 && review.text && review.text.length > 10)
      .map((review, index) => {
        const product = catalog.find(p => p.id === review.productId)
        return {
          id: `user-review-${review.id || index}`,
          name: review.userName || 'Verified Buyer',
          city: 'Verified Purchase',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80', // generic nice avatar
          rating: review.rating,
          text: review.text,
          product: product ? product.name : 'ZaraBeauty Care',
        }
      })
      .slice(0, 4) // max 4 real reviews

    // Deduplicate or just prepend
    return [...bestUserReviews, ...testimonials].slice(0, 4)
  }, [getAllProductReviews, catalog])

  useEffect(() => {
    const slideInterval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % bannerSlides.length)
    }, 6000)

    const loadingTimer = setTimeout(() => setLoading(false), 900)

    return () => {
      window.clearInterval(slideInterval)
      clearTimeout(loadingTimer)
    }
  }, [])

  return (
    <main className="home-page">
      <section className="banner">
        {bannerSlides.map((slide, index) => (
          <div key={slide.id} className={`banner-slide ${index === activeSlide ? 'active' : ''}`}>
            <img src={slide.image} alt={slide.title} onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = slide.fallback || slide.image }} />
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
          {['Free shipping over ₹5,000', 'Formulated for Indian weather', 'Dermatologist tested', 'Exclusive app-only drops', 'Earn points on every order', 'Sahista\'s edits'].concat(['Free shipping over ₹5,000', 'Formulated for Indian weather', 'Dermatologist tested', 'Exclusive app-only drops', 'Earn points on every order', 'Sahista\'s edits']).map((item, index) => (
            <span key={`${item}-${index}`} className="marquee-item">{item}</span>
          ))}
        </div>
      </section>

      {/* Asymmetric Features Layout */}
      <section className="features-section">
        <div className="container features-layout">
          <article className="feature-card highlight">
            <span className="feat-icon"><Truck size={36} weight="duotone" color="var(--pink-dark)" /></span>
            <div>
              <h4>Fast Dispatch</h4>
              <p>Swift delivery straight to your door with premium, climate-controlled packaging across all major Indian cities.</p>
            </div>
          </article>
          <div className="features-secondary">
            <article className="feature-card sm">
              <span className="feat-icon"><Leaf size={24} weight="duotone" color="var(--pink-dark)" /></span>
              <div>
                <h4>Formula First</h4>
                <p>Gentle, weather-tested ingredients.</p>
              </div>
            </article>
            <article className="feature-card sm">
              <span className="feat-icon"><Gift size={24} weight="duotone" color="var(--pink-dark)" /></span>
              <div>
                <h4>Gift-Ready</h4>
                <p>Thoughtful unboxing experience.</p>
              </div>
            </article>
            <article className="feature-card sm">
              <span className="feat-icon"><Star size={24} weight="duotone" color="var(--pink-dark)" /></span>
              <div>
                <h4>Curated Luxe</h4>
                <p>Expertly chosen everyday essentials.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          {/* Split Heading Pattern */}
          <div className="categories-header split">
            <h2>Shop by Routine</h2>
            <p>From quick 5-minute morning prep to deep Sunday night recovery.</p>
          </div>
          <div className="categories-grid">
            {categories.map((category) => {
              const IconCmp = IconMap[category.iconName]
              return (
                <Link key={category.id} to={`/products?category=${category.id}`} className="cat-card" style={{ backgroundColor: category.color }}>
                  <div className="cat-img-wrap">
                    <img src={category.image} alt={category.label} />
                  </div>
                  <div className="cat-info">
                    <span className="cat-icon">{IconCmp && <IconCmp size={24} weight="duotone" />}</span>
                    <h3>{category.label}</h3>
                    <p>{category.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Founder Section - Brand Authenticity Signal */}
      <section className="founder-section">
        <div className="container founder-grid">
          <div className="founder-image">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" alt="Sahista, Founder" />
          </div>
          <div className="founder-content">
            <span className="badge badge-gold">Founder's Note</span>
            <h2>"I built ZaraBeauty because I couldn't find skincare that felt luxurious but was still gentle enough for Indian weather."</h2>
            <p>Most premium products I tried either melted off in the humidity or stripped my skin barrier. I wanted textures that actually sink in, active ingredients that perform without irritation, and scents that feel like a ritual. Everything here is tested, loved, and approved by our team before it reaches your vanity.</p>
            <div className="founder-sig">
              <span className="sig-name">Sahista</span>
              <span className="sig-title">Founder, ZaraBeauty</span>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          {/* Classic Centered Header */}
          <div className="section-title">
            <h2>The Bestsellers</h2>
            <p className="subtitle">The formulas our community keeps repurchasing.</p>
            <div className="title-divider" />
          </div>
          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : (
            <div className="products-grid">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          <div className="view-all-wrap">
            <Link to="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      <section className="personalized-section">
        <div className="container">
          {/* Mini Header Pattern Without Divider */}
          <div className="section-title mini">
            <h2>Your Custom Edit{user?.name ? `, ${user.name.split(' ')[0]}` : ''}</h2>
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
              <h2>Top Up Your Shelf</h2>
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
            <h2>Fresh drops for the new season</h2>
            <p>We've been quietly working on these behind the scenes. From lightweight sun-protection to deep hydration masks, meet the newest members of our lineup.</p>
            <Link to="/products?tag=new" className="btn btn-primary">Shop New Arrivals</Link>
          </div>
          <div className="nab-image">
            <img src={recentArrivals[0]?.images?.[0] || bannerSlides[0].image} alt="New arrivals" />
          </div>
        </div>
      </section>

      {/* Asymmetric Testimonials Layout */}
      <section className="testimonials-section">
        <div className="container">
          {/* Left Aligned Header Pattern */}
          <div className="section-title left-aligned">
            <h2>Real routines, real results.</h2>
            <p className="subtitle">What the community is saying</p>
          </div>

          <div className="products-grid">
            {combinedTestimonials.map((item) => (
              <article key={item.id} className="testimonial-card small" style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '1rem' }}>
                <div className="stars" style={{ color: '#D8A48F', letterSpacing: '1px', marginBottom: '0.25rem', fontSize: '0.75rem' }}>
                  {'★'.repeat(Math.round(item.rating))}{'☆'.repeat(5 - Math.round(item.rating))}
                </div>
                <p className="tcard-text" style={{ flex: 1, fontSize: '0.8rem', lineHeight: 1.45, color: 'var(--gray-700)', fontStyle: 'italic', margin: '0.25rem 0 0.75rem' }}>"{item.text}"</p>
                <div className="tcard-user-info" style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--pink-light)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <img className="tcard-avatar" src={item.avatar} alt={item.name} style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <h3 className="tcard-name" style={{ margin: 0, fontSize: '0.8rem', fontWeight: 600, color: 'var(--black)' }}>{item.name}</h3>
                    <span className="tcard-city" style={{ fontSize: '0.7rem', color: 'var(--gray-500)' }}>{item.city}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
