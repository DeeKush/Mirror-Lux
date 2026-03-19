import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { articles, articleCategories, featuredArticles, trendingArticles } from '../data/articles'
import './BeautyJournal.css'

function ArticleCard({ article, size = 'normal' }) {
  return (
    <Link to={`/beauty-journal/${article.slug}`} className={`article-card article-card--${size}`}>
      <div className="article-card__image">
        <img src={article.coverImage} alt={article.title} loading="lazy" />
        <span className="article-card__category">{articleCategories.find(c => c.id === article.category)?.label || article.category}</span>
      </div>
      <div className="article-card__body">
        <div className="article-card__meta">
          <span className="article-card__read-time">⏱ {article.readTime}</span>
          <span className="article-card__date">{new Date(article.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
        </div>
        <h3 className="article-card__title">{article.title}</h3>
        {size !== 'small' && <p className="article-card__excerpt">{article.excerpt}</p>}
        <div className="article-card__author">
          <img src={article.author.avatar} alt={article.author.name} loading="lazy" />
          <span>{article.author.name}</span>
        </div>
      </div>
    </Link>
  )
}

export default function BeautyJournal() {
  const { quizProfile } = useStore()
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filteredArticles = useMemo(() => {
    return articles.filter(a => {
      const matchCat = activeCategory === 'all' || a.category === activeCategory
      const matchSearch = !searchQuery ||
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  const personalizedArticles = useMemo(() => {
    if (!quizProfile?.skinType) return []
    return articles.filter(a =>
      a.skinTypes.includes(quizProfile.skinType) && a.isFeatured
    ).slice(0, 3)
  }, [quizProfile])

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (emailInput) setSubscribed(true)
  }

  return (
    <main className="bj-hub">
      {/* SEO Meta handled by document title */}

      {/* ── Hero ── */}
      <section className="bj-hub-hero">
        <div className="container bj-hub-hero__inner">
          <span className="badge badge-pink">Beauty Knowledge Hub</span>
          <h1>Your Expert Beauty Guide</h1>
          <p>Science-backed skincare routines, ingredient breakdowns, and dermatologist advice — curated for Indian skin.</p>
          <form className="bj-search-form" onSubmit={e => e.preventDefault()}>
            <input
              type="search"
              placeholder="Search routines, ingredients, concerns..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </section>

      {/* ── Personalized Banner ── */}
      {quizProfile?.skinType && personalizedArticles.length > 0 && (
        <section className="bj-personalized">
          <div className="container">
            <div className="bj-personalized__header">
              <span className="badge badge-gold">✨ Personalized for You</span>
              <p>Based on your <strong>{quizProfile.skinType}</strong> skin • <Link to="/beauty-quiz">Retake Quiz →</Link></p>
            </div>
            <div className="bj-personalized__grid">
              {personalizedArticles.map(a => <ArticleCard key={a.id} article={a} size="small" />)}
            </div>
          </div>
        </section>
      )}

      {/* ── Quiz CTA (if no quiz profile) ── */}
      {!quizProfile && (
        <section className="bj-quiz-cta">
          <div className="container bj-quiz-cta__inner">
            <div className="bj-quiz-cta__text">
              <span className="badge badge-gold">✨ Free Personalization</span>
              <h2>Unlock Your Personalized Routine</h2>
              <p>Take our 60-second Beauty Quiz and get article recommendations tailored to your exact skin type and concerns.</p>
              <Link to="/beauty-quiz" className="btn btn-primary">Take the Beauty Quiz →</Link>
            </div>
            <div className="bj-quiz-cta__visual">🌸</div>
          </div>
        </section>
      )}

      {/* ── Featured Articles ── */}
      {!searchQuery && activeCategory === 'all' && (
        <section className="bj-featured">
          <div className="container">
            <div className="bj-section-header">
              <h2>Featured Articles</h2>
              <p>Expert-written guides for your skin journey</p>
            </div>
            <div className="bj-featured__grid">
              {featuredArticles.slice(0, 1).map(a => <ArticleCard key={a.id} article={a} size="large" />)}
              <div className="bj-featured__sidebar">
                {featuredArticles.slice(1, 4).map(a => <ArticleCard key={a.id} article={a} size="small" />)}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Category Navigation ── */}
      <section className="bj-categories-nav">
        <div className="container">
          <div className="bj-category-pills">
            {articleCategories.map(cat => (
              <button
                key={cat.id}
                className={`bj-cat-pill ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── All Articles Grid ── */}
      <section className="bj-articles">
        <div className="container bj-articles__layout">
          <div className="bj-articles__main">
            {searchQuery && (
              <p className="bj-search-results">
                {filteredArticles.length} result{filteredArticles.length !== 1 ? 's' : ''} for "<strong>{searchQuery}</strong>"
              </p>
            )}
            {filteredArticles.length === 0 ? (
              <div className="bj-empty">
                <p>No articles found. <button onClick={() => { setSearchQuery(''); setActiveCategory('all') }}>Clear filters</button></p>
              </div>
            ) : (
              <div className="bj-articles__grid">
                {filteredArticles.map(a => <ArticleCard key={a.id} article={a} />)}
              </div>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="bj-sidebar">
            {/* Trending */}
            <div className="bj-sidebar-card">
              <h3>🔥 Trending Now</h3>
              <div className="bj-trending-list">
                {trendingArticles.slice(0, 4).map((a, i) => (
                  <Link key={a.id} to={`/beauty-journal/${a.slug}`} className="bj-trending-item">
                    <span className="bj-trending-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="bj-trending-title">{a.title}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="bj-sidebar-card bj-newsletter">
              <span className="bj-newsletter__icon">💌</span>
              <h3>Weekly Glow Notes</h3>
              <p>Get expert skin tips, new articles, and exclusive product drops every Tuesday.</p>
              {subscribed ? (
                <p className="bj-newsletter__success">✅ You're subscribed! Check your inbox.</p>
              ) : (
                <form onSubmit={handleSubscribe} className="bj-newsletter__form">
                  <input type="email" placeholder="your@email.com" value={emailInput} onChange={e => setEmailInput(e.target.value)} required />
                  <button type="submit" className="btn btn-primary">Subscribe</button>
                </form>
              )}
            </div>

            {/* Skin categories */}
            <div className="bj-sidebar-card">
              <h3>Browse by Concern</h3>
              <div className="bj-concern-links">
                {articleCategories.filter(c => c.id !== 'all').map(cat => (
                  <button
                    key={cat.id}
                    className="bj-concern-link"
                    onClick={() => { setActiveCategory(cat.id); window.scrollTo({ top: 400, behavior: 'smooth' }) }}
                  >
                    {cat.label} →
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* ── Bottom Newsletter Strip ── */}
      <section className="bj-newsletter-strip">
        <div className="container bj-newsletter-strip__inner">
          <div>
            <h2>Get Skincare Tips in Your Inbox</h2>
            <p>Join 10,000+ readers who read our weekly beauty insights. No spam, ever.</p>
          </div>
          {subscribed ? (
            <p className="bj-newsletter__success">✅ You're in! Welcome to the community.</p>
          ) : (
            <form onSubmit={handleSubscribe} className="bj-newsletter-strip__form">
              <input type="email" placeholder="Enter your email" value={emailInput} onChange={e => setEmailInput(e.target.value)} required />
              <button type="submit" className="btn btn-primary">Get Free Tips</button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
