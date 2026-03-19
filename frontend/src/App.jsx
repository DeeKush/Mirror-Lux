import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import { lazy, Suspense, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import MobileBottomNav from './components/MobileBottomNav'
import { PageSpinner } from './components/Skeleton'

// ── Lazy-loaded pages (code-split per route) ──────────────────────────
const Home           = lazy(() => import('./pages/Home'))
const Products       = lazy(() => import('./pages/Products'))
const ProductDetail  = lazy(() => import('./pages/ProductDetail'))
const Cart           = lazy(() => import('./pages/Cart'))
const Wishlist       = lazy(() => import('./pages/Wishlist'))
const Login          = lazy(() => import('./pages/Login'))
const BeautyJournal  = lazy(() => import('./pages/BeautyJournal'))
const ArticleDetail  = lazy(() => import('./pages/ArticleDetail'))
const Checkout       = lazy(() => import('./pages/Checkout'))
const BeautyQuiz     = lazy(() => import('./pages/BeautyQuiz'))
const OrderHistory   = lazy(() => import('./pages/OrderHistory'))
const Account        = lazy(() => import('./pages/Account'))
const Notifications  = lazy(() => import('./pages/Notifications'))
const SupportCenter  = lazy(() => import('./pages/SupportCenter'))
const About          = lazy(() => import('./pages/About'))
const Contact        = lazy(() => import('./pages/Contact'))
const TrackOrder     = lazy(() => import('./pages/TrackOrder'))
const ShippingPolicy = lazy(() => import('./pages/ShippingPolicy'))
const RefundPolicy   = lazy(() => import('./pages/RefundPolicy'))
const Policies       = lazy(() => import('./pages/Policies'))
const PrivacyPolicy  = lazy(() => import('./pages/PrivacyPolicy'))
const Terms          = lazy(() => import('./pages/Terms'))
const AdminLayout    = lazy(() => import('./admin/AdminLayout'))

// ── Scroll to top on route change ─────────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// ── Standard page layout: Navbar + Footer ─────────────────────────────
function Layout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">{children}</main>
      <Footer />
      <Toast />
      <MobileBottomNav />
    </div>
  )
}

// ── Admin layout: Navbar only (no consumer Footer) ────────────────────
function AdminShell({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">{children}</main>
      <Toast />
    </div>
  )
}

// ── Helper: wrap a lazy page with Suspense ────────────────────────────
function Page({ el: El }) {
  return (
    <Suspense fallback={<PageSpinner />}>
      <El />
    </Suspense>
  )
}

function AdminPage() {
  return (
    <Suspense fallback={<PageSpinner message="Loading admin dashboard..." />}>
      <AdminLayout />
    </Suspense>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Login — full-page layout */}
          <Route path="/login" element={<Page el={Login} />} />

          {/* Consumer pages — Navbar + Footer */}
          <Route path="/"                element={<Layout><Page el={Home} /></Layout>} />
          <Route path="/products"        element={<Layout><Page el={Products} /></Layout>} />
          <Route path="/products/:id"    element={<Layout><Page el={ProductDetail} /></Layout>} />
          <Route path="/cart"            element={<Layout><Page el={Cart} /></Layout>} />
          <Route path="/checkout"        element={<Layout><Page el={Checkout} /></Layout>} />
          <Route path="/wishlist"        element={<Layout><Page el={Wishlist} /></Layout>} />
          <Route path="/orders"          element={<Layout><Page el={OrderHistory} /></Layout>} />
          <Route path="/account"         element={<Layout><Page el={Account} /></Layout>} />
          <Route path="/notifications"   element={<Layout><Page el={Notifications} /></Layout>} />
          <Route path="/support"         element={<Layout><Page el={SupportCenter} /></Layout>} />
          <Route path="/beauty-quiz"     element={<Layout><Page el={BeautyQuiz} /></Layout>} />
          <Route path="/beauty-journal"  element={<Layout><Page el={BeautyJournal} /></Layout>} />
          <Route path="/beauty-journal/:slug" element={<Layout><Page el={ArticleDetail} /></Layout>} />
          <Route path="/about"           element={<Layout><Page el={About} /></Layout>} />
          <Route path="/contact"         element={<Layout><Page el={Contact} /></Layout>} />
          <Route path="/track-order"     element={<Layout><Page el={TrackOrder} /></Layout>} />
          <Route path="/shipping-policy" element={<Layout><Page el={ShippingPolicy} /></Layout>} />
          <Route path="/refund-policy"   element={<Layout><Page el={RefundPolicy} /></Layout>} />
          <Route path="/policies"        element={<Layout><Page el={Policies} /></Layout>} />
          <Route path="/privacy-policy"  element={<Layout><Page el={PrivacyPolicy} /></Layout>} />
          <Route path="/terms"           element={<Layout><Page el={Terms} /></Layout>} />

          {/* Admin — Navbar only */}
          <Route
            path="/admin/*"
            element={
              <AdminShell>
                <AdminPage />
              </AdminShell>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <Layout>
                <div style={{ textAlign: 'center', padding: '6rem 2rem', minHeight: '50vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <h1 style={{ fontSize: 'clamp(3rem, 12vw, 6rem)', color: 'var(--pink-dark)', lineHeight: 1 }}>404</h1>
                  <p style={{ fontSize: '1.1rem', color: 'var(--gray-600)', margin: '1rem 0 2rem' }}>
                    Oops! This page doesn't exist.
                  </p>
                  <Link to="/" className="btn btn-primary">Back to Home</Link>
                </div>
              </Layout>
            }
          />
        </Routes>
      </BrowserRouter>
    </StoreProvider>
  )
}
