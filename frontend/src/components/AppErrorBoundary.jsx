import React from 'react'

const STORAGE_KEY = 'zarabeauty-store'

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('App crashed:', error, info)
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
    window.location.reload()
  }

  handleClearData = () => {
    window.localStorage.removeItem(STORAGE_KEY)
    this.setState({ hasError: false, error: null })
    window.location.reload()
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '2rem', fontFamily: 'Poppins, sans-serif', background: '#f7f3f0', color: '#2f2a27' }}>
        <section style={{ width: 'min(620px, 100%)', background: '#fff', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 12px 40px rgba(0,0,0,0.08)' }}>
          <h1 style={{ margin: 0, fontSize: '1.6rem' }}>Something went wrong while loading ZaraBeauty.</h1>
          <p style={{ marginTop: '0.75rem', lineHeight: 1.5 }}>
            This is usually caused by stale cached data or a temporary runtime issue.
          </p>
          <p style={{ marginTop: '0.5rem', color: '#6d625b', fontSize: '0.95rem' }}>
            {this.state.error?.message ? `Error: ${this.state.error.message}` : 'Unknown runtime error'}
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            <button type="button" onClick={this.handleReset} style={{ border: 'none', borderRadius: '10px', padding: '0.7rem 1rem', background: '#2f2a27', color: '#fff', cursor: 'pointer' }}>
              Reload App
            </button>
            <button type="button" onClick={this.handleClearData} style={{ border: '1px solid #d8cbc2', borderRadius: '10px', padding: '0.7rem 1rem', background: '#fff', color: '#2f2a27', cursor: 'pointer' }}>
              Clear Local Data & Reload
            </button>
          </div>
        </section>
      </main>
    )
  }
}
