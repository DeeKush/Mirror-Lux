import { useMemo, useState } from 'react'
import { useStore } from '../context/StoreContext'
import './LiveAdvisor.css'

const quickReplies = [
  'Build me a morning skincare routine',
  'Suggest a lipstick for warm undertone',
  'What should I use for dry skin?',
]

function generateReply(message) {
  const text = message.toLowerCase()
  if (text.includes('dry')) return 'For dry skin, layer a hydrating serum, ceramide moisturizer, and SPF in the morning. At night, add a nourishing overnight mask 2-3 times weekly.'
  if (text.includes('oily')) return 'For oily skin, use a gentle foaming cleanser, niacinamide serum, lightweight gel moisturizer, and broad-spectrum SPF. Keep exfoliation to 2-3 nights/week.'
  if (text.includes('lipstick') || text.includes('undertone')) return 'For warm undertones, try peachy nudes, terracotta rose, or caramel browns. Pair with a warm-toned liner for longer wear.'
  if (text.includes('routine')) return 'Start simple: cleanser, treatment serum, moisturizer, SPF (day) and cleanser, treatment, moisturizer (night). Add one active at a time.'
  return 'Great question. Share your skin type and concern, and I will suggest a focused 3-step routine from cleanser to treatment to finish.'
}

export default function LiveAdvisor() {
  const { addNotification } = useStore()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [messages, setMessages] = useState(() => ([
    { id: 1, from: 'advisor', text: 'Hi, I am your Zara Beauty Advisor. Tell me your skin concern and I will build a quick routine.' },
  ]))

  const disabled = useMemo(() => !text.trim(), [text])

  const sendMessage = (messageText) => {
    const outgoing = messageText.trim()
    if (!outgoing) return
    const userMsg = { id: Date.now(), from: 'user', text: outgoing }
    const replyMsg = { id: Date.now() + 1, from: 'advisor', text: generateReply(outgoing) }
    setMessages((prev) => [...prev, userMsg, replyMsg])
    setText('')
    addNotification('Advisor suggestion ready', 'Your beauty advisor shared a personalized recommendation.', 'info')
  }

  return (
    <div className={`advisor-wrap ${open ? 'open' : ''}`}>
      {open && (
        <section className="advisor-panel" aria-label="Live beauty advisor chat">
          <header>
            <div>
              <strong>Live Beauty Advisor</strong>
              <p>Average response time: under 30 seconds</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close advisor">✕</button>
          </header>

          <div className="advisor-messages">
            {messages.map((msg) => (
              <article key={msg.id} className={`advisor-msg ${msg.from}`}>
                <p>{msg.text}</p>
              </article>
            ))}
          </div>

          <div className="advisor-quick-replies">
            {quickReplies.map((item) => (
              <button key={item} onClick={() => sendMessage(item)}>{item}</button>
            ))}
          </div>

          <form
            className="advisor-input"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(text)
            }}
          >
            <input
              type="text"
              placeholder="Ask about skin, shade, or routine..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" disabled={disabled}>Send</button>
          </form>
        </section>
      )}

      <button className="advisor-fab" onClick={() => setOpen((prev) => !prev)} aria-label="Open live advisor">
        {open ? 'Close Chat' : 'Chat with Advisor'}
      </button>
    </div>
  )
}
