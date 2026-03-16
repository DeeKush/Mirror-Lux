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

    const selected = []

    const preferredTags = []
    if (answers.goal === 'Luxury Routine') preferredTags.push('luxury')
    if (answers.goal === 'Brightening') preferredTags.push('new')
    if (answers.goal === 'Hydration') preferredTags.push('bestseller')

    const categoryBoost = []
    if (answers.goal === 'Repair' || answers.hairType) categoryBoost.push('haircare')
    if (answers.goal === 'Hydration' || answers.skinType) categoryBoost.push('skincare')
    if (answers.goal === 'Luxury Routine') categoryBoost.push('fragrance')

    const budgetMax =
      answers.budget === 'Under ₹2,000' ? 20
      : answers.budget === '₹2,000 - ₹5,000' ? 50
      : answers.budget === '₹5,000 - ₹8,000' ? 80
      : Infinity

    const catalog = Object.values([...products, ...customProducts].reduce((acc, p) => { acc[p.id?.toString()] = p; return acc; }, {}))

    const ranked = catalog
      .map((product) => {
        let score = 0
        if (categoryBoost.includes(product.category)) score += 3
        if (preferredTags.some((tag) => product.tags.includes(tag))) score += 2
        if (product.price <= budgetMax) score += 2
        score += product.rating / 2
        return { product, score }
      })
      .sort((a, b) => b.score - a.score)
      .map((item) => item.product)

    ranked.forEach((item) => {
      if (selected.length < 6 && !selected.some((p) => p.id === item.id)) {
        selected.push(item)
      }
    })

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
              <h2>Your Beauty Profile</h2>
              <ul className="profile-list">
                <li><strong>Skin:</strong> {answers.skinType}</li>
                <li><strong>Hair:</strong> {answers.hairType}</li>
                <li><strong>Goal:</strong> {answers.goal}</li>
                <li><strong>Budget:</strong> {answers.budget}</li>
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
