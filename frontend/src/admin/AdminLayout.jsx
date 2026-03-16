import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import AdminSidebar from './AdminSidebar'
import AdminDashboardOverview from './AdminDashboardOverview'
import ProductManager from './ProductManager'
import AddProductForm from './AddProductForm'
import EditProductForm from './EditProductForm'
import OrderManager from './OrderManager'
import UserManager from './UserManager'
import ReviewAnalytics from './ReviewAnalytics'
import CouponManager from './CouponManager'

export default function AdminLayout() {
  const { user } = useStore()

  // Protection: Only allow if user is logged in and has role 'admin'
  if (!user || user.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', padding: '100px 20px', minHeight: '60vh' }}>
        <h2 style={{ fontSize: '2rem', color: 'var(--pink-dark)' }}>Access Denied</h2>
        <p style={{ marginTop: '10px', color: '#666' }}>You do not have permission to view this page.</p>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '20px' }}>Return to Home</Link>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 70px)' }}>
      <AdminSidebar />
      <div style={{ flex: 1, padding: '30px', backgroundColor: '#f9f9f9', overflowY: 'auto' }}>
        <Routes>
          <Route path="/" element={<AdminDashboardOverview />} />
          <Route path="products" element={<ProductManager />} />
          <Route path="products/add" element={<AddProductForm />} />
          <Route path="products/edit/:id" element={<EditProductForm />} />
          <Route path="orders" element={<OrderManager />} />
          <Route path="users" element={<UserManager />} />
          <Route path="reviews" element={<ReviewAnalytics />} />
          <Route path="coupons" element={<CouponManager />} />
          <Route path="*" element={<Navigate to="/admin" />} />
        </Routes>
      </div>
    </div>
  )
}
