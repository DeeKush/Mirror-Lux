import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithPopup,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  updateProfile
} from 'firebase/auth'
import { auth, googleProvider, db } from '../lib/firebase'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'
import { Sparkle, Eye, EyeSlash, Envelope, Lock, User, Phone, ShieldCheck, Gift, Truck, Lightning } from '@phosphor-icons/react'
import './Login.css'

export default function Login() {
  const [searchParams] = useSearchParams()
  const initialMode = searchParams.get('mode') === 'signup' ? 'signup' : 'login'
  const [mode, setMode] = useState(initialMode)

  const [loginData, setLoginData] = useState({ email: localStorage.getItem('zb_remember_email') || '', password: '' })
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '', confirm: '' })
  const [rememberMe, setRememberMe] = useState(!!localStorage.getItem('zb_remember_email'))
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [phoneMode, setPhoneMode] = useState(false)
  const [confirmationResult, setConfirmationResult] = useState(null)

  const [errors, setErrors] = useState({})
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [showSignupPassword, setShowSignupPassword] = useState(false)
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authInfo, setAuthInfo] = useState('')

  const { login, user, addNotification } = useStore()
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
    if (!termsAccepted) e.terms = 'You must agree to the Terms & Privacy Policy'
    return e
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthInfo('')
    if (!auth) { setAuthError('Authentication service is unavailable. Please try again later.'); return }
    const errs = validateLogin()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    try {
      const userCredential = await signInWithEmailAndPassword(auth, loginData.email, loginData.password)
      const u = userCredential.user
      if (rememberMe) {
        localStorage.setItem('zb_remember_email', loginData.email)
      } else {
        localStorage.removeItem('zb_remember_email')
      }
      // Fetch role from Firestore
      let role = 'user'
      if (db) {
        const snap = await getDoc(doc(db, 'users', u.uid))
        if (snap.exists()) role = snap.data().role || 'user'
      }
      login({
        name: u.displayName || u.email.split('@')[0],
        email: u.email,
        uid: u.uid,
        role
      })
      navigate('/')
    } catch (err) {
      console.error(err)
      setAuthError(err.code === 'auth/user-not-found' ? 'Account not found' : 'Invalid email or password')
    } finally {
      setLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthInfo('')
    if (!auth) { setAuthError('Authentication service is unavailable. Please try again later.'); return }
    const errs = validateSignup()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, signupData.email, signupData.password)
      const u = userCredential.user
      await updateProfile(u, { displayName: signupData.name })
      // Create user doc with default 'user' role
      if (db) {
        await setDoc(doc(db, 'users', u.uid), {
          name: signupData.name,
          email: u.email,
          role: 'user',
          createdAt: serverTimestamp()
        }, { merge: true })
      }
      login({
        name: signupData.name,
        email: u.email,
        uid: u.uid,
        role: 'user'
      })
      navigate('/')
    } catch (err) {
      console.error(err)
      if (err.code === 'auth/email-already-in-use') {
        setAuthError('email-in-use')
      } else {
        setAuthError('Failed to create account')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setAuthError('')
    setAuthInfo('')
    if (!auth || !googleProvider) {
      setAuthError('Authentication service is unavailable. Please try again later.')
      return
    }
    setLoading(true)
    try {
      const result = await signInWithPopup(auth, googleProvider)
      const u = result.user
      // Fetch or create role from Firestore
      let role = 'user'
      if (db) {
        const userRef = doc(db, 'users', u.uid)
        const snap = await getDoc(userRef)
        if (snap.exists()) {
          role = snap.data().role || 'user'
        } else {
          await setDoc(userRef, { name: u.displayName || u.email?.split('@')[0] || 'User', email: u.email, role: 'user', createdAt: serverTimestamp() })
        }
      }
      login({
        name: u.displayName || u.email?.split('@')[0] || 'User',
        email: u.email,
        avatar: u.photoURL,
        uid: u.uid,
        role
      })
      navigate('/')
    } catch (err) {
      console.error(err)
      const code = err?.code || ''
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        // user closed the popup — no error shown
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups for this site and try again.')
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError('This domain is not authorised for Google sign-in. Please contact support.')
      } else if (code === 'auth/network-request-failed') {
        setAuthError('Network error. Check your internet connection and try again.')
      } else {
        setAuthError('Google sign in failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const setupRecaptcha = () => {
    if (!auth || window.recaptchaVerifier) return
    window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
      size: 'invisible',
      callback: () => { }
    })
  }

  const handleSendOtp = async (e) => {
    e.preventDefault()
    if (!auth) { setAuthError('Authentication service is unavailable. Please try again later.'); return }
    if (!phone) { setAuthError('Phone number required'); return }
    setLoading(true)
    setAuthError('')
    setAuthInfo('')
    try {
      setupRecaptcha()
      const confirmation = await signInWithPhoneNumber(auth, phone, window.recaptchaVerifier)
      setConfirmationResult(confirmation)
      setOtpSent(true)
      addNotification('OTP Sent', `A verification code has been sent to ${phone}`, 'info')
    } catch (err) {
      console.error(err)
      setAuthError('Failed to send OTP. Ensure number is in international format (e.g., +91...)')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    if (!otp) { setAuthError('OTP required'); return }
    setLoading(true)
    setAuthInfo('')
    try {
      const result = await confirmationResult.confirm(otp)
      const u = result.user
      let role = 'user'
      if (db) {
        const snap = await getDoc(doc(db, 'users', u.uid))
        if (snap.exists()) role = snap.data().role || 'user'
      }
      login({
        name: u.phoneNumber,
        email: '',
        uid: u.uid,
        role
      })
      navigate('/')
    } catch (err) {
      console.error(err)
      setAuthError('Invalid OTP code')
    } finally {
      setLoading(false)
    }
  }

  const switchMode = (m) => {
    setMode(m)
    setErrors({})
    setAuthError('')
    setAuthInfo('')
  }

  const handleForgotPassword = async () => {
    setAuthError('')
    setAuthInfo('')
    if (!auth) {
      setAuthError('Authentication service is unavailable. Please try again later.')
      return
    }

    const email = loginData.email.trim()
    if (!email) {
      setAuthError('Please enter your email first, then tap Forgot password.')
      return
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setAuthError('Please enter a valid email address.')
      return
    }

    setLoading(true)
    try {
      await sendPasswordResetEmail(auth, email)
      setAuthInfo(`Password reset link sent to ${email}`)
    } catch (err) {
      console.error(err)
      if (err.code === 'auth/user-not-found') {
        setAuthError('No account found with this email.')
      } else {
        setAuthError('Unable to send reset link right now. Please try again.')
      }
    } finally {
      setLoading(false)
    }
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
            <Sparkle size={28} weight="duotone" color="var(--white)" />
            <span>ZaraBeauty</span>
          </Link>
          <h2>Luxury Beauty,<br />Delivered to You</h2>
          <p>Join thousands of beauty enthusiasts who trust ZaraBeauty for their skincare, haircare, and makeup needs.</p>
          <div className="lv-perks">
            <div className="lv-perk"><Sparkle size={18} weight="duotone" /> Exclusive member discounts</div>
            <div className="lv-perk"><Gift size={18} weight="duotone" /> Free birthday gift every year</div>
            <div className="lv-perk"><Truck size={18} weight="duotone" /> Free shipping on orders over $50</div>
            <div className="lv-perk"><Lightning size={18} weight="duotone" /> Early access to new launches</div>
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
            <div className="auth-form-wrapper fade-up">
              {!phoneMode ? (
                <form className="auth-form" onSubmit={handleLogin} noValidate>
                  <div className="form-welcome">
                    <h2>Welcome Back!</h2>
                    <p>Sign in to your ZaraBeauty account</p>
                  </div>

                  {authInfo && <div className="auth-message auth-message-warning">{authInfo}</div>}
                  {authError && <div className="auth-message auth-message-error">{authError}</div>}

                  <div className="form-group">
                    <label>Email Address</label>
                    <div className="input-wrap">
                      <Envelope size={18} weight="duotone" />
                      <input
                        type="email"
                        placeholder="hello@example.com"
                        autoComplete="email"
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
                      <Lock size={18} weight="duotone" />
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        value={loginData.password}
                        onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                        className={errors.password ? 'error' : ''}
                        style={{ paddingRight: '2.75rem' }}
                      />
                      <button type="button" className="toggle-pw" onClick={() => setShowLoginPassword(v => !v)}>
                        {showLoginPassword ? <Eye size={20} /> : <EyeSlash size={20} />}
                      </button>
                    </div>
                    {errors.password && <span className="field-error">{errors.password}</span>}
                  </div>

                  <div className="form-row">
                    <label className="checkbox-label">
                      <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)} /> Remember me
                    </label>
                    <button type="button" className="forgot-link" onClick={handleForgotPassword} disabled={loading}>Forgot password?</button>
                  </div>

                  <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                    {loading ? <span className="spinner" /> : 'Sign In'}
                  </button>

                  <div className="phone-toggle">
                    <button type="button" onClick={() => setPhoneMode(true)}>Sign in with Phone Number</button>
                  </div>

                  <div className="auth-divider">
                    <span>Or continue with</span>
                  </div>

                  <div className="social-login">
                    <button type="button" className="google-login-btn" onClick={handleGoogleLogin} disabled={loading}>
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="18px" height="18px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" /><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" /><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" /><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" /></svg>
                      Google
                    </button>
                  </div>
                </form>
              ) : (
                <form className="auth-form" onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} noValidate>
                  <div className="form-welcome">
                    <h2>Phone Sign In</h2>
                    <p>{otpSent ? 'Enter the code we sent to your phone' : 'Sign in with your mobile number'}</p>
                  </div>

                  {authError && <div className="auth-message auth-message-error">{authError}</div>}

                  <div className="form-group">
                    <label>Phone Number</label>
                    <div className="input-wrap">
                      <Phone size={18} weight="duotone" />
                      <input
                        type="tel"
                        placeholder="+91 9876543210"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        disabled={otpSent || loading}
                      />
                    </div>
                  </div>

                  {otpSent && (
                    <div className="form-group">
                      <label>Verification Code</label>
                      <div className="input-wrap">
                        <ShieldCheck size={18} weight="duotone" />
                        <input
                          type="text"
                          placeholder="6-digit code"
                          value={otp}
                          onChange={e => setOtp(e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  <div id="recaptcha-container"></div>

                  <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                    {loading ? <span className="spinner" /> : (otpSent ? 'Verify Code' : 'Send OTP')}
                  </button>

                  <div className="phone-toggle">
                    <button type="button" onClick={() => { setPhoneMode(false); setOtpSent(false); setAuthError(''); }}>Back to Email Sign In</button>
                  </div>
                </form>
              )}

              <p className="switch-hint">
                Don't have an account? <button type="button" onClick={() => switchMode('signup')}>Create one</button>
              </p>
            </div>
          )}

          {/* Signup Form */}
          {mode === 'signup' && (
            <form className="auth-form fade-up" onSubmit={handleSignup} noValidate>
              <div className="form-welcome">
                <h2>Join ZaraBeauty</h2>
                <p>Create your free account and start your glow journey</p>
              </div>

                  {authError === 'email-in-use' ? (
                    <div className="auth-message auth-message-error">
                      This email is already registered.{' '}
                      <button type="button" style={{ background: 'none', border: 'none', color: 'var(--pink-dark)', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }} onClick={() => switchMode('login')}>Sign In instead</button>
                    </div>
                  ) : authError ? (
                    <div className="auth-message auth-message-error">{authError}</div>
                  ) : null}

              <div className="form-group">
                <label>Full Name</label>
                <div className="input-wrap">
                  <User size={18} weight="duotone" />
                  <input
                    type="text"
                    placeholder="Your full name"
                    autoComplete="name"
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
                  <Envelope size={18} weight="duotone" />
                  <input
                    type="email"
                    placeholder="hello@example.com"
                    autoComplete="email"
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
                  <Lock size={18} weight="duotone" />
                  <input
                    type={showSignupPassword ? 'text' : 'password'}
                    placeholder="Create a password (min. 6 chars)"
                    autoComplete="new-password"
                    value={signupData.password}
                    onChange={e => setSignupData({ ...signupData, password: e.target.value })}
                    className={errors.password ? 'error' : ''}
                    style={{ paddingRight: '2.75rem' }}
                  />
                  <button type="button" className="toggle-pw" onClick={() => setShowSignupPassword(v => !v)}>
                    {showSignupPassword ? <Eye size={20} /> : <EyeSlash size={20} />}
                  </button>
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <div className="input-wrap">
                  <Lock size={18} weight="duotone" />
                  <input
                    type={showSignupConfirmPassword ? 'text' : 'password'}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    value={signupData.confirm}
                    onChange={e => setSignupData({ ...signupData, confirm: e.target.value })}
                    className={errors.confirm ? 'error' : ''}
                    style={{ paddingRight: '2.75rem' }}
                  />
                  <button type="button" className="toggle-pw" onClick={() => setShowSignupConfirmPassword(v => !v)}>
                    {showSignupConfirmPassword ? <Eye size={20} /> : <EyeSlash size={20} />}
                  </button>
                </div>
                {errors.confirm && <span className="field-error">{errors.confirm}</span>}
              </div>

              <label className="checkbox-label accept">
                <input type="checkbox" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} />
                I agree to the <Link to="/terms" target="_blank">Terms of Service</Link> and <Link to="/privacy-policy" target="_blank">Privacy Policy</Link>
              </label>
              {errors.terms && <span className="field-error" style={{ marginTop: '-.5rem', marginBottom: '.75rem', display: 'block' }}>{errors.terms}</span>}

              <button type="submit" className="btn btn-primary submit-btn" disabled={loading}>
                {loading ? <span className="spinner" /> : 'Create Account'}
              </button>

              <div className="auth-divider">
                <span>Or continue with</span>
              </div>

              <div className="social-login">
                <button type="button" className="google-login-btn" onClick={handleGoogleLogin} disabled={loading}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="18px" height="18px"><path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" /><path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" /><path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" /><path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z" /></svg>
                  Google
                </button>
              </div>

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
