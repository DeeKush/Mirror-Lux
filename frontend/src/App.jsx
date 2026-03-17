import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import { StoreProvider } from './context/StoreContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'
import MobileBottomNav from './components/MobileBottomNav'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Login from './pages/Login'
import BeautyJournal from './pages/BeautyJournal'
import Checkout from './pages/Checkout'
import BeautyQuiz from './pages/BeautyQuiz'
import OrderHistory from './pages/OrderHistory'
import Account from './pages/Account'
import Notifications from './pages/Notifications'
import SupportCenter from './pages/SupportCenter'
import About from './pages/About'
import Contact from './pages/Contact'
import TrackOrder from './pages/TrackOrder'
import ShippingPolicy from './pages/ShippingPolicy'
import RefundPolicy from './pages/RefundPolicy'
import Policies from './pages/Policies'
import PrivacyPolicy from './pages/PrivacyPolicy'
import Terms from './pages/Terms'
import AdminLayout from './admin/AdminLayout'
import { useEffect } from 'react'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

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

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {/* Login has its own full-page layout */}
          <Route path="/login" element={<Login />} />

          {/* All other pages share Navbar + Footer */}
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/products"
            element={
              <Layout>
                <Products />
              </Layout>
            }
          />
          <Route
            path="/products/:id"
            element={
              <Layout>
                <ProductDetail />
              </Layout>
            }
          />
          <Route
            path="/cart"
            element={
              <Layout>
                <Cart />
              </Layout>
            }
          />
          <Route
            path="/checkout"
            element={
              <Layout>
                <Checkout />
              </Layout>
            }
          />
          <Route
            path="/wishlist"
            element={
              <Layout>
                <Wishlist />
              </Layout>
            }
          />
          <Route
            path="/orders"
            element={
              <Layout>
                <OrderHistory />
              </Layout>
            }
          />
          <Route
            path="/account"
            element={
              <Layout>
                <Account />
              </Layout>
            }
          />
          <Route
            path="/notifications"
            element={
              <Layout>
                <Notifications />
              </Layout>
            }
          />
          <Route
            path="/support"
            element={
              <Layout>
                <SupportCenter />
              </Layout>
            }
          />
          <Route
            path="/beauty-quiz"
            element={
              <Layout>
                <BeautyQuiz />
              </Layout>
            }
          />
          <Route
            path="/beauty-journal"
            element={
              <Layout>
                <BeautyJournal />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <About />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <Contact />
              </Layout>
            }
          />
          <Route
            path="/track-order"
            element={
              <Layout>
                <TrackOrder />
              </Layout>
            }
          />
          <Route
            path="/shipping-policy"
            element={
              <Layout>
                <ShippingPolicy />
              </Layout>
            }
          />
          <Route
            path="/refund-policy"
            element={
              <Layout>
                <RefundPolicy />
              </Layout>
            }
          />
          <Route
            path="/policies"
            element={
              <Layout>
                <Policies />
              </Layout>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <Layout>
                <PrivacyPolicy />
              </Layout>
            }
          />
          <Route
            path="/terms"
            element={
              <Layout>
                <Terms />
              </Layout>
            }
          />

          <Route
            path="/admin"
            element={
              <AdminLayout>
                <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
                  <h1 style={{ fontSize: '5rem', color: 'var(--pink-dark)' }}>Admin Dashboard</h1>
                  <p style={{ fontSize: '1.2rem', color: 'var(--gray-600)', margin: '1rem 0 2rem' }}>
                    Welcome to the admin dashboard.
                  </p>
                  <Link to="/" className="btn btn-primary">Back to Home</Link>
                </div>
              </AdminLayout>
            }
          />
          <Route
            path="/admin/*"
            element={<AdminLayout />}
          />

          {/* 404 fallback */}
          <Route
            path="*"
            element={
              <Layout>
                <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
                  <h1 style={{ fontSize: '5rem', color: 'var(--pink-dark)' }}>404</h1>
                  <p style={{ fontSize: '1.2rem', color: 'var(--gray-600)', margin: '1rem 0 2rem' }}>
                    Oops! Page not found.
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
