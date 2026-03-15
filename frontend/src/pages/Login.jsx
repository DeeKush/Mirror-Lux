import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import './Login.css'

export default function Login() {
  const [searchParams] = useSearchParams()
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login'
  const [mode, setMode] = useState(initialMode)

  const [loginData, setLoginData] = useState({ email: '', password: '' })
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const { login, user } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (user) navigate('/')
  }, [user])

  const validateLogin = () => {
    const e = {}
    if (!loginData.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(loginData.email)) e.email = 'Invalid email'
    if (!loginData.password) e.password = 'Password is required'
    return e
  }

  const validateSignup = () => {
    const e = {}
    if (!signupData.name.trim()) e.name = 'Name is required'
    if (!signupData.email) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(signupData.email)) e.email = 'Invalid email'
    if (!signupData.password) e.password = 'Password is required'
    else if (signupData.password.length < 6) e.password = 'Minimum 6 characters'
    if (signupData.password !== signupData.confirm) e.confirm = 'Passwords do not match'
    return e
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    const errs = validateLogin()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    login({ name: loginData.email.split('@')[0], email: loginData.email })
    navigate('/')
    setLoading(false)
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    const errs = validateSignup()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    login({ name: signupData.name, email: signupData.email })
    navigate('/')
    setLoading(false)
  }

  const switchMode = (m) => {
    setMode(m)
    setErrors({})
  }

  return (
    <div className="login-page">
      {/* Left Panel */}
      <div className="login-visual">
        <div className="lv-overlay" />
        <img
          src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=80"
          alt="Beauty Visual"
        />
        <div className="lv-content">
          <Link to="/" className="lv-logo">
            <span>🌸</span>
            <span>ZaraBeauty</span>
          </Link>
          <h2>Luxury Beauty,<br />Delivered to You</h2>
          <p>Join thousands of beauty enthusiasts who trust ZaraBeauty for their skincare, haircare, and makeup needs.</p>
          <div className="lv-perks">
            <div className="lv-perk">✨ Exclusive member discounts</div>
            <div className="lv-perk">🎁 Free birthday gift every year</div>
            <div className="lv-perk">🚚 Free shipping on orders over $50</div>
            <div className="lv-perk">💄 Early access to new launches</div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="login-form-panel">
        <div className="form-container">
          {/* Tabs */}
          <div className="auth-tabs">
            <button className={`auth-tab ${mode === 'login' ? 'active' : ''}`} onClick={() => switchMode('login')}>Sign In</button>
            <button className={`auth-tab ${mode === 'signup' ? 'active' : ''}`} onClick={() => switchMode('signup')}>Create Account</button>
          </div>

          {/* Login Form */}
          {mode === 'login' && (
            <form className="auth-form fade-up" onSubmit={handleLogin} noValidate>
              <div className="form-welcome">
                <h2>Welcome Back! 🌸</h2>
                <p>Sign in to your ZaraBeauty account</p>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <input
                    type="email"
                    placeholder="hello@example.com"
                    value={loginData.email}
                    onChange={e => setLoginData({ ...loginData, email: e.target.value })}
                    className={errors.email ? 'error' : ''}
                  />
                </div>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                    className={errors.password ? 'error' : ''}
                  />
                  <button type="button" className="toggle-pw" onClick={() => setShowPassword(v => !v)}>
                    {showPassword ? '👁️' : '🙈'}
                  </button>
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className="form-row">
                <label className="checkbox-label">
                  <input type="checkbox" /> Remember me
                </label>
                <a href="#" className="forgot-link">Forgot password?</a>
              </div>

              <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                {loading ? <span className="spinner" /> : 'Sign In'}
              </button>

              <p className="switch-hint">
                Don't have an account? <button type="button" onClick={() => switchMode('signup')}>Create one</button>
              </p>
            </form>
          )}

          {/* Signup Form */}
          {mode === 'signup' && (
            <form className="auth-form fade-up" onSubmit={handleSignup} noValidate>
              <div className="form-welcome">
                <h2>Join ZaraBeauty 🌸</h2>
                <p>Create your free account and start your glow journey</p>
              </div>

              <div className="form-group">
                <label>Full Name</label>
                <div className="input-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  <input
                    type="text"
                    placeholder="Your full name"
                    value={signupData.name}
                    onChange={e => setSignupData({ ...signupData, name: e.target.value })}
                    className={errors.name ? 'error' : ''}
                  />
                </div>
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <input
                    type="email"
                    placeholder="hello@example.com"
                    value={signupData.email}
                    onChange={e => setSignupData({ ...signupData, email: e.target.value })}
                    className={errors.email ? 'error' : ''}
                  />
                </div>
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password (min. 6 chars)"
                    value={signupData.password}
                    onChange={e => setSignupData({ ...signupData, password: e.target.value })}
                    className={errors.password ? 'error' : ''}
                  />
                  <button type="button" className="toggle-pw" onClick={() => setShowPassword(v => !v)}>
                    {showPassword ? '👁️' : '🙈'}
                  </button>
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <div className="input-wrap">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                  <input
                    type="password"
                    placeholder="Repeat your password"
                    value={signupData.confirm}
                    onChange={e => setSignupData({ ...signupData, confirm: e.target.value })}
                    className={errors.confirm ? 'error' : ''}
                  />
                </div>
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </div>

              <label className="checkbox-label accept">
                <input type="checkbox" required />
                I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>
              </label>

              <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                {loading ? <span className="spinner" /> : 'Create Account'}
              </button>

              <p className="switch-hint">
                Already have an account? <button type="button" onClick={() => switchMode('login')}>Sign in</button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
