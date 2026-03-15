import './BeautyJournal.css'

const routines = [
  {
    title: 'Morning Glow Routine',
    steps: ['Gentle cleanser', 'Vitamin C serum', 'Moisturizer', 'SPF 50'],
  },
  {
    title: 'Night Repair Routine',
    steps: ['Oil cleanser', 'Hydrating toner', 'Retinol treatment', 'Ceramide cream'],
  },
  {
    title: 'Weekend Reset Routine',
    steps: ['Exfoliating wash', 'Clay mask', 'Hydration mask', 'Face oil massage'],
  },
]

const inspirationalQuotes = [
  { id: 1, quote: 'Consistency is the real luxury in skincare.', author: 'ZaraBeauty Journal' },
  { id: 2, quote: 'Hydration first, makeup second.', author: 'Glow Notes' },
  { id: 3, quote: 'Healthy skin is always in style.', author: 'Beauty Principle' },
  { id: 4, quote: 'Protect your skin today, thank yourself tomorrow.', author: 'SPF Rituals' },
  { id: 5, quote: 'Less stress, more glow.', author: 'Self-Care Reminder' },
  { id: 6, quote: 'Your routine is a promise to yourself.', author: 'Daily Ritual' },
  { id: 7, quote: 'Small steps, radiant results.', author: 'Skin Journey' },
  { id: 8, quote: 'Night repair creates morning confidence.', author: 'Evening Notes' },
  { id: 9, quote: 'Gentle care beats harsh shortcuts.', author: 'Derm Wisdom' },
  { id: 10, quote: 'Glow grows with patience.', author: 'Beauty Journal' },
]

function getDailyQuotes() {
  const daySeed = new Date().getDate()
  const start = daySeed % inspirationalQuotes.length
  return [...inspirationalQuotes.slice(start), ...inspirationalQuotes.slice(0, start)].slice(0, 6)
}

export default function BeautyJournal() {
  const quotes = getDailyQuotes()

  return (
    <main className="beauty-journal-page">
      <section className="bj-hero">
        <div className="container bj-hero-inner">
          <p className="bj-kicker">Glow Guide</p>
          <h1>Beauty Journal</h1>
          <p>
            Skincare routines, weekly rituals, and a little motivation for your self-care journey.
          </p>
        </div>
      </section>

      <section className="bj-routines container">
        <div className="section-title">
          <h2>Signature Routines</h2>
          <p className="subtitle">Simple rituals for healthy and radiant skin</p>
          <div className="title-divider" />
        </div>
        <div className="bj-routines-grid">
          {routines.map((routine) => (
            <article key={routine.title} className="bj-routine-card">
              <h3>{routine.title}</h3>
              <ol>
                {routine.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </section>

      <section className="bj-quotes">
        <div className="container">
          <div className="section-title">
            <h2>Daily Inspiration</h2>
            <p className="subtitle">Words to brighten your day and your skin</p>
            <div className="title-divider" />
          </div>

          <div className="bj-quote-grid">
            {quotes.map((q) => (
              <blockquote key={q.id} className="bj-quote-card">
                <p>"{q.quote}"</p>
                <footer>- {q.author}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
