import { useState, useMemo, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { articles, articleCategories, getRelatedArticles } from '../data/articles'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import './ArticleDetail.css'

function IngredientCard({ ingredient }) {
  return (
    <div className="ingredient-card">
      <div className="ingredient-card__name">{ingredient.name}</div>
      <p className="ingredient-card__benefit">{ingredient.benefit}</p>
      <span className="ingredient-card__safe">✅ Safe for: {ingredient.safeFor}</span>
    </div>
  )
}

function Checklist({ items }) {
  const [checked, setChecked] = useState({})
  return (
    <div className="article-checklist">
      {items.map(item => (
        <label key={item.step} className={`article-checklist__item ${checked[item.step] ? 'checked' : ''}`}>
          <input
            type="checkbox"
            checked={!!checked[item.step]}
            onChange={() => setChecked(p => ({ ...p, [item.step]: !p[item.step] }))}
          />
          <div className="article-checklist__content">
            <div className="article-checklist__step">
              <span className="step-num">{item.step}</span>
              <strong>{item.label}</strong>
            </div>
            <p>{item.tip}</p>
          </div>
        </label>
      ))}
    </div>
  )
}

function FAQ({ items }) {
  const [openIndex, setOpenIndex] = useState(null)
  return (
    <div className="article-faq">
      {items.map((item, i) => (
        <div key={i} className={`faq-item ${openIndex === i ? 'open' : ''}`}>
          <button className="faq-question" onClick={() => setOpenIndex(openIndex === i ? null : i)}>
            <span>{item.q}</span>
            <span className="faq-icon">{openIndex === i ? '−' : '+'}</span>
          </button>
          {openIndex === i && <div className="faq-answer"><p>{item.a}</p></div>}
        </div>
      ))}
    </div>
  )
}

function ArticleSection({ section }) {
  switch (section.type) {
    case 'text':
      return (
        <div className="article-section article-section--text">
          {section.heading && <h2>{section.heading}</h2>}
          <p>{section.content}</p>
        </div>
      )
    case 'checklist':
      return (
        <div className="article-section article-section--checklist">
          {section.heading && <h2>{section.heading}</h2>}
          <Checklist items={section.items} />
        </div>
      )
    case 'ingredient-card':
      return (
        <div className="article-section article-section--ingredients">
          {section.heading && <h2>{section.heading}</h2>}
          <div className="ingredient-grid">
            {section.ingredients.map(ing => <IngredientCard key={ing.name} ingredient={ing} />)}
          </div>
        </div>
      )
    case 'faq':
      return (
        <div className="article-section article-section--faq">
          {section.heading && <h2>{section.heading}</h2>}
          <FAQ items={section.items} />
        </div>
      )
    default:
      return null
  }
}

export default function ArticleDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { quizProfile } = useStore()
  const [aiQuestion, setAiQuestion] = useState('')
  const [aiAnswer, setAiAnswer] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [stickyVisible, setStickyVisible] = useState(false)

  const article = useMemo(() => articles.find(a => a.slug === slug), [slug])
  const relatedArticles = useMemo(() => article ? getRelatedArticles(article.id, article.category) : [], [article])
  const recommendedProducts = useMemo(() => {
    if (!article) return []
    return article.relatedProductIds
      .map(id => products.find(p => p.id === id))
      .filter(Boolean)
      .slice(0, 4)
  }, [article])

  useEffect(() => {
    if (!article) return
    document.title = article.metaTitle
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', article.metaDescription)
    const handleScroll = () => setStickyVisible(window.scrollY > 400)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [article])

  if (!article) {
    return (
      <div className="ad-not-found">
        <h1>Article not found</h1>
        <p>This article may have been moved or doesn't exist.</p>
        <Link to="/beauty-journal" className="btn btn-primary">← Back to Journal</Link>
      </div>
    )
  }

  const handleAskAI = (e) => {
    e.preventDefault()
    if (!aiQuestion.trim()) return
    // Friendly fallback response — quiz suggestion
    setAiAnswer(`Great question! For "${aiQuestion}", the best starting point depends on your skin type. ${quizProfile?.skinType ? `Based on your ${quizProfile.skinType} skin profile, consider focusing on ${quizProfile.skinType === 'Oily' ? 'non-comedogenic and lightweight formulas' : quizProfile.skinType === 'Dry' ? 'rich ceramide and hyaluronic acid products' : 'gentle, balancing formulations'}.` : 'Take our Beauty Quiz to get a personalized answer for your exact skin type →'}`)
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (emailInput) setSubscribed(true)
  }

  const categoryLabel = articleCategories.find(c => c.id === article.category)?.label || article.category

  return (
    <article className="ad-page" itemScope itemType="https://schema.org/Article">
      {/* JSON-LD Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": article.title,
        "description": article.metaDescription,
        "image": article.coverImage,
        "author": { "@type": "Person", "name": article.author.name },
        "publisher": { "@type": "Organization", "name": "ZaraBeauty Studio", "url": "https://zarabeautystudio.shop" },
        "datePublished": article.publishedAt,
        "mainEntityOfPage": `https://zarabeautystudio.shop/beauty-journal/${article.slug}`,
      })}} />

      {/* ── Breadcrumb ── */}
      <nav className="ad-breadcrumb container" aria-label="breadcrumb">
        <Link to="/">Home</Link>
        <span>›</span>
        <Link to="/beauty-journal">Beauty Journal</Link>
        <span>›</span>
        <span>{categoryLabel}</span>
      </nav>

      {/* ── Hero ── */}
      <header className="ad-hero">
        <div className="container ad-hero__inner">
          <span className="badge badge-pink">{categoryLabel}</span>
          <h1 className="ad-title" itemProp="headline">{article.title}</h1>
          <p className="ad-subtitle">{article.subtitle}</p>
          <div className="ad-meta">
            <img src={article.author.avatar} alt={article.author.name} className="ad-meta__avatar" loading="lazy" />
            <div>
              <strong itemProp="author">{article.author.name}</strong>
              <span>{article.author.title}</span>
            </div>
            <div className="ad-meta__divider" />
            <span>⏱ {article.readTime}</span>
            <span itemProp="datePublished">{new Date(article.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
        <div className="ad-hero__image">
          <img src={article.coverImage} alt={article.title} itemProp="image" loading="eager" />
        </div>
      </header>

      {/* ── Content + Sidebar ── */}
      <div className="container ad-layout">
        {/* Main Content */}
        <div className="ad-content" itemProp="articleBody">
          {/* Science-Backed Badge */}
          <div className="ad-science-badge">
            <span>🧬</span>
            <p>Science-backed content reviewed by our skincare formulation team. <strong>Last updated {new Date(article.publishedAt).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</strong></p>
          </div>

          {/* Article Sections */}
          {article.sections.map((section, i) => (
            <ArticleSection key={i} section={section} />
          ))}

          {/* ── Inline Shop This Routine ── */}
          {recommendedProducts.length > 0 && (
            <div className="ad-shop-routine">
              <div className="ad-shop-routine__header">
                <h2>🛍️ Shop the Products in This Routine</h2>
                <p>Everything mentioned in this article — tested by our team, loved by our community.</p>
              </div>
              <div className="ad-products-grid">
                {recommendedProducts.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
              <div className="ad-shop-routine__cta">
                <Link to="/products" className="btn btn-outline">View Full Catalog →</Link>
              </div>
            </div>
          )}

          {/* ── Quiz CTA ── */}
          {!quizProfile && (
            <div className="ad-quiz-cta">
              <span className="ad-quiz-cta__icon">✨</span>
              <div>
                <h3>Get a Routine Built for Your Skin</h3>
                <p>Everyone's skin is different. Take our 60-second Beauty Quiz and get a personalized routine — articles, products, and tips — based on your exact skin type.</p>
                <Link to="/beauty-quiz" className="btn btn-primary">Take the Free Beauty Quiz →</Link>
              </div>
            </div>
          )}

          {/* ── AI Beauty Advisor ── */}
          <div className="ad-ai-advisor">
            <div className="ad-ai-advisor__header">
              <span className="ad-ai-icon">🤖</span>
              <div>
                <h3>Ask ZaraBeauty AI</h3>
                <p>Have a question about this article or your skin? Ask below.</p>
              </div>
            </div>
            <form onSubmit={handleAskAI} className="ad-ai-form">
              <input
                type="text"
                value={aiQuestion}
                onChange={e => setAiQuestion(e.target.value)}
                placeholder="e.g. Can I use niacinamide with retinol?"
              />
              <button type="submit" className="btn btn-primary">Ask →</button>
            </form>
            {aiAnswer && (
              <div className="ad-ai-answer">
                <strong>ZaraBeauty AI:</strong>
                <p>{aiAnswer}</p>
                {!quizProfile && <Link to="/beauty-quiz" className="btn btn-outline" style={{ marginTop: '0.75rem' }}>Take the Beauty Quiz for Personalized Answers →</Link>}
              </div>
            )}
          </div>

          {/* ── Email Capture ── */}
          <div className="ad-email-capture">
            <h3>💌 Get This Routine Sent to Your Inbox</h3>
            <p>Save this routine for later and get weekly skincare tips — free, no spam.</p>
            {subscribed ? (
              <p className="ad-subscribed">✅ Done! Check your inbox.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="ad-email-form">
                <input type="email" placeholder="your@email.com" value={emailInput} onChange={e => setEmailInput(e.target.value)} required />
                <button type="submit" className="btn btn-primary">Send Me the Routine</button>
              </form>
            )}
          </div>
        </div>

        {/* ── Article Sidebar ── */}
        <aside className="ad-sidebar">
          {/* Author Card */}
          <div className="ad-author-card">
            <img src={article.author.avatar} alt={article.author.name} loading="lazy" />
            <div>
              <h4>{article.author.name}</h4>
              <p>{article.author.title}</p>
            </div>
            <p className="ad-author-bio">Sahista is the founder of ZaraBeauty Studio and a trained skincare formulator who has spent a decade studying what Indian skin actually needs.</p>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="ad-sidebar-card">
              <h3>📖 Related Articles</h3>
              {relatedArticles.map(a => (
                <Link key={a.id} to={`/beauty-journal/${a.slug}`} className="ad-related-item">
                  <img src={a.coverImage} alt={a.title} loading="lazy" />
                  <div>
                    <strong>{a.title}</strong>
                    <span>{a.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Products Sidebar */}
          {recommendedProducts.length > 0 && (
            <div className="ad-sidebar-card">
              <h3>⭐ Featured Products</h3>
              {recommendedProducts.slice(0, 3).map(p => (
                <Link key={p.id} to={`/products/${p.id}`} className="ad-sidebar-product">
                  <img src={p.images[0]} alt={p.name} loading="lazy" />
                  <div>
                    <strong>{p.name}</strong>
                    <span className="ad-sidebar-price">₹{(p.price * 85).toLocaleString('en-IN')}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Quiz CTA Sidebar */}
          {!quizProfile && (
            <div className="ad-sidebar-card ad-sidebar-quiz">
              <span style={{ fontSize: '2rem' }}>🌸</span>
              <h4>Personalize Your Routine</h4>
              <p>60-second quiz → custom product picks + article feed for your skin type.</p>
              <Link to="/beauty-quiz" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Take the Quiz</Link>
            </div>
          )}
        </aside>
      </div>

      {/* ── Related Articles Footer ── */}
      {relatedArticles.length > 0 && (
        <section className="ad-related-section">
          <div className="container">
            <h2>More in {categoryLabel}</h2>
            <div className="ad-related-grid">
              {relatedArticles.map(a => (
                <Link key={a.id} to={`/beauty-journal/${a.slug}`} className="ad-related-card">
                  <img src={a.coverImage} alt={a.title} loading="lazy" />
                  <div className="ad-related-card__body">
                    <span className="ad-related-card__time">{a.readTime}</span>
                    <h3>{a.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Sticky Mobile CTA ── */}
      {stickyVisible && (
        <div className="ad-sticky-cta">
          <Link to="/products" className="btn btn-primary">Shop This Routine</Link>
          {!quizProfile && <Link to="/beauty-quiz" className="btn btn-outline">Take Beauty Quiz</Link>}
        </div>
      )}
    </article>
  )
}
