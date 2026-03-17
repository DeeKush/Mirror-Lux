import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useStore } from '../context/StoreContext'
import './BeautyQuiz.css'

const steps = [
  {
    key: 'skinType',
    title: 'What is your skin type?',
    options: ['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'],
  },
  {
    key: 'hairType',
    title: 'What best describes your hair?',
    options: ['Dry & Damaged', 'Frizzy', 'Curly', 'Straight', 'Color-treated'],
  },
  {
    key: 'goal',
    title: 'Primary beauty goal?',
    options: ['Hydration', 'Brightening', 'Anti-Aging', 'Repair', 'Luxury Routine'],
  },
  {
    key: 'budget',
    title: 'Your usual beauty budget?',
    options: ['Under ₹2,000', '₹2,000 - ₹5,000', '₹5,000 - ₹8,000', '₹8,000+'],
  },
]

export default function BeautyQuiz() {
  const { quizProfile, saveQuizProfile, customProducts } = useStore()
  const [stepIndex, setStepIndex] = useState(0)
  const [answers, setAnswers] = useState(() =>
    quizProfile || {
      skinType: '',
      hairType: '',
      goal: '',
      budget: '',
    },
  )
  const [isCompleted, setIsCompleted] = useState(Boolean(quizProfile))

  const currentStep = steps[stepIndex]

  const recommendations = useMemo(() => {
    if (!isCompleted) return []

    // Skin type → preferred subCategories
    const skinSubCatMap = {
      Dry:         ['moisturizers', 'serums', 'oils', 'masks'],
      Oily:        ['toners', 'serums', 'cleansers', 'suncare'],
      Combination: ['toners', 'serums', 'moisturizers'],
      Sensitive:   ['moisturizers', 'serums', 'cleansers'],
      Normal:      ['serums', 'moisturizers', 'toners'],
    }

    // Hair type → preferred subCategories
    const hairSubCatMap = {
      'Dry & Damaged':  ['masks', 'oils', 'conditioner'],
      Frizzy:           ['shampoo', 'masks', 'styling', 'serums'],
      Curly:            ['conditioner', 'masks', 'styling'],
      Straight:         ['shampoo', 'conditioner', 'styling'],
      'Color-treated':  ['masks', 'conditioner', 'shampoo'],
    }

    // Goal → primary categories + tag boost + subCategory boost
    const goalMap = {
      Hydration:        { categories: ['skincare', 'body'],       tags: ['bestseller'], subCats: ['moisturizers', 'serums', 'masks'] },
      Brightening:      { categories: ['skincare', 'makeup'],     tags: ['new'],        subCats: ['serums', 'toners', 'foundation'] },
      'Anti-Aging':     { categories: ['skincare'],               tags: ['luxury'],     subCats: ['serums', 'eye care', 'moisturizers'] },
      Repair:           { categories: ['haircare', 'skincare'],   tags: [],             subCats: ['masks', 'serums', 'conditioner', 'shampoo'] },
      'Luxury Routine': { categories: ['fragrance', 'skincare'],  tags: ['luxury'],     subCats: ['perfume', 'serums', 'eye care'] },
    }

    // Budget: price in data represents hundreds (price 42 = ₹4,200)
    const budgetMax =
      answers.budget === 'Under ₹2,000'      ? 20
      : answers.budget === '₹2,000 - ₹5,000' ? 50
      : answers.budget === '₹5,000 - ₹8,000' ? 80
      : Infinity

    const goalData          = goalMap[answers.goal]              || { categories: [], tags: [], subCats: [] }
    const skinSubCats       = skinSubCatMap[answers.skinType]    || []
    const hairSubCats       = hairSubCatMap[answers.hairType]    || []

    const catalog = [...products, ...customProducts]

    const ranked = catalog
      .filter((p) => p.price <= budgetMax) // hard exclude above-budget
      .map((product) => {
        let score = 0

        // Primary category match from goal (+4)
        if (goalData.categories.includes(product.category)) score += 4

        // SubCategory match from skin type (+5 — most specific signal)
        if (skinSubCats.includes(product.subCategory)) score += 5

        // SubCategory match from hair type (+5)
        if (hairSubCats.includes(product.subCategory)) score += 5

        // SubCategory match from goal (+3)
        if (goalData.subCats.includes(product.subCategory)) score += 3

        // Tag match from goal (+3)
        if (goalData.tags.some((tag) => product.tags.includes(tag))) score += 3

        // Budget fit — prefer items that use the budget well (+2)
        const budgetMid = budgetMax === Infinity ? 100 : budgetMax
        if (product.price >= budgetMid * 0.5) score += 2

        // Quality signals
        score += product.rating / 2                          // up to ~2.5
        score += Math.min(product.reviews / 200, 1)         // up to 1

        return { product, score }
      })
      .sort((a, b) => b.score - a.score)

    // Pick top 6 with max 3 per category (diversity)
    const selected = []
    const catCount = {}

    for (const { product } of ranked) {
      if (selected.length >= 6) break
      catCount[product.category] = (catCount[product.category] || 0) + 1
      if (catCount[product.category] <= 3) selected.push(product)
    }

    // Fill remaining slots if < 6
    if (selected.length < 6) {
      for (const { product } of ranked) {
        if (selected.length >= 6) break
        if (!selected.some((p) => p.id === product.id)) selected.push(product)
      }
    }

    return selected
  }, [answers, isCompleted, customProducts])

  const pickOption = (option) => {
    setAnswers((prev) => ({ ...prev, [currentStep.key]: option }))
  }

  const nextStep = () => {
    if (stepIndex === steps.length - 1) {
      setIsCompleted(true)
      saveQuizProfile(answers)
      return
    }
    setStepIndex((prev) => prev + 1)
  }

  const prevStep = () => setStepIndex((prev) => Math.max(0, prev - 1))

  const restart = () => {
    setStepIndex(0)
    setIsCompleted(false)
    setAnswers({ skinType: '', hairType: '', goal: '', budget: '' })
  }

  return (
    <div className="beauty-quiz-page">
      <section className="quiz-hero">
        <div className="container">
          <span className="badge badge-gold">AI-Inspired Beauty Match</span>
          <h1>Find Your Personalized Routine</h1>
          <p>Answer a few questions and get curated ZaraBeauty recommendations in under a minute.</p>
        </div>
      </section>

      <section className="container quiz-grid">
        <article className="quiz-card">
          {!isCompleted ? (
            <>
              <div className="quiz-progress">
                <span>Step {stepIndex + 1} of {steps.length}</span>
                <div className="bar"><div style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} /></div>
              </div>
              <h2>{currentStep.title}</h2>
              <div className="quiz-options">
                {currentStep.options.map((option) => (
                  <button
                    key={option}
                    className={`quiz-option ${answers[currentStep.key] === option ? 'active' : ''}`}
                    onClick={() => pickOption(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="quiz-actions">
                <button className="btn btn-outline" onClick={prevStep} disabled={stepIndex === 0}>Back</button>
                <button className="btn btn-primary" onClick={nextStep} disabled={!answers[currentStep.key]}>
                  {stepIndex === steps.length - 1 ? 'See Results' : 'Continue'}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="profile-header">
                <span className="profile-emoji">✨</span>
                <div>
                  <h2>Your Beauty Profile</h2>
                  <p className="profile-subtitle">Personalized picks are ready for you</p>
                </div>
              </div>
              <ul className="profile-list">
                <li>
                  <span className="profile-icon">🌿</span>
                  <span className="profile-label">Skin Type</span>
                  <span className="profile-chip">{answers.skinType}</span>
                </li>
                <li>
                  <span className="profile-icon">💆</span>
                  <span className="profile-label">Hair Type</span>
                  <span className="profile-chip">{answers.hairType}</span>
                </li>
                <li>
                  <span className="profile-icon">🎯</span>
                  <span className="profile-label">Goal</span>
                  <span className="profile-chip profile-chip--goal">{answers.goal}</span>
                </li>
                <li>
                  <span className="profile-icon">💰</span>
                  <span className="profile-label">Budget</span>
                  <span className="profile-chip profile-chip--budget">{answers.budget}</span>
                </li>
              </ul>
              <div className="quiz-actions">
                <button className="btn btn-outline" onClick={restart}>Retake Quiz</button>
                <Link className="btn btn-primary" to="/products">Browse Full Catalog</Link>
              </div>
            </>
          )}
        </article>

        <article className="results-card">
          <div className="section-title">
            <h2>Recommended For You</h2>
            <p className="subtitle">Tailored picks based on your beauty profile</p>
            <div className="title-divider" />
          </div>

          {!isCompleted ? (
            <div className="results-placeholder">
              Complete the quiz to unlock personalized picks.
            </div>
          ) : (
            <div className="products-grid quiz-products-grid">
              {recommendations.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </article>
      </section>
    </div>
  )
}
