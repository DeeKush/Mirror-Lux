import { createContext, useCallback, useContext, useEffect, useReducer, useState } from 'react'
import { loadJsonStorage, saveJsonStorage } from '../lib/storage'
import { createOrder } from '../services/orderService'
import { createReview, getReviewStats } from '../services/reviewService'
import { createIssueReport, createReturnRequest, isReturnEligible } from '../services/supportService'
import { BEAUTY_FALLBACK_IMAGE } from '../utils/media'
import { db } from '../lib/firebase'
import { collection, getDocs, setDoc, doc, serverTimestamp } from 'firebase/firestore'

const StoreContext = createContext(null)

const initialState = {
  cart: [],
  wishlist: [],
  user: null,
  recentlyViewed: [],
  orders: [],
  productReviews: {},
  compareList: [],
  quizProfile: null,
  searchHistory: [],
  notifications: [],
  usedCoupons: [],
  savedAddresses: [],
  paymentPreference: 'upi',
  customProducts: [],
  customPromos: [],
  membership: { points: 0, tier: 'Silver' },
  outOfStockAlerts: [],
  savedCards: [],
  issueReports: [],
  returnRequests: [],
  theme: 'light',
  toast: null,
}

const STORAGE_KEY = 'zarabeauty-store'

function normalizeUser(user) {
  if (!user || typeof user !== 'object') return null

  const safeName = typeof user.name === 'string' && user.name.trim()
    ? user.name.trim()
    : 'Guest User'
  const safeEmail = typeof user.email === 'string' ? user.email : ''

  return {
    ...user,
    name: safeName,
    email: safeEmail,
  }
}

function normalizeProduct(product, fallbackId) {
  if (!product || typeof product !== 'object') return null

  let safeImages = []
  if (Array.isArray(product.images)) {
    safeImages = product.images.filter((img) => typeof img === 'string' && img.trim())
  } else if (product.images && typeof product.images === 'object') {
    if (product.images.front) safeImages.push(product.images.front)
    if (product.images.back) safeImages.push(product.images.back)
    if (product.images.side) safeImages.push(product.images.side)
    if (Array.isArray(product.images.gallery)) safeImages.push(...product.images.gallery.filter(Boolean))
  } else if (typeof product.images === 'string' && product.images.trim()) {
    safeImages = [product.images.trim()]
  }

  const safeTags = Array.isArray(product.tags)
    ? product.tags.filter((tag) => typeof tag === 'string' && tag.trim())
    : []

  const safePrice = Number(product.price)
  const safeOriginalPrice = Number(product.originalPrice)
  const safeStock = Number(product.stock)
  const safeRating = Number(product.rating)
  const safeReviews = Number(product.reviews)

  return {
    ...product,
    id: product.id ?? fallbackId,
    name: typeof product.name === 'string' && product.name.trim() ? product.name.trim() : 'Custom Product',
    brand: typeof product.brand === 'string' && product.brand.trim() ? product.brand.trim() : 'ZaraBeauty',
    category: typeof product.category === 'string' && product.category.trim() ? product.category.trim() : 'skincare',
    price: Number.isFinite(safePrice) ? safePrice : 0,
    originalPrice: Number.isFinite(safeOriginalPrice)
      ? safeOriginalPrice
      : (Number.isFinite(safePrice) ? safePrice : 0),
    stock: Number.isFinite(safeStock) ? safeStock : 20,
    rating: Number.isFinite(safeRating) ? safeRating : 4.5,
    reviews: Number.isFinite(safeReviews) ? safeReviews : 0,
    tags: safeTags.length ? safeTags : ['new'],
    images: safeImages.length ? safeImages : [BEAUTY_FALLBACK_IMAGE],
  }
}

function loadInitialState() {
  const parsed = loadJsonStorage(STORAGE_KEY, null)
  if (!parsed) return initialState

  const normalizedProducts = (Array.isArray(parsed.customProducts) ? parsed.customProducts : [])
    .map((item, index) => normalizeProduct(item, `custom-${index + 1}`))
    .filter(Boolean)

  return {
    ...initialState,
    cart: Array.isArray(parsed.cart) ? parsed.cart : [],
    wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
    user: normalizeUser(parsed.user),
    recentlyViewed: Array.isArray(parsed.recentlyViewed) ? parsed.recentlyViewed : [],
    orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    productReviews: parsed.productReviews && typeof parsed.productReviews === 'object' ? parsed.productReviews : {},
    compareList: Array.isArray(parsed.compareList) ? parsed.compareList : [],
    quizProfile: parsed.quizProfile || null,
    searchHistory: Array.isArray(parsed.searchHistory) ? parsed.searchHistory : [],
    notifications: Array.isArray(parsed.notifications) ? parsed.notifications : [],
    usedCoupons: Array.isArray(parsed.usedCoupons) ? parsed.usedCoupons : [],
    savedAddresses: Array.isArray(parsed.savedAddresses) ? parsed.savedAddresses : [],
    paymentPreference: parsed.paymentPreference || 'upi',
    customProducts: normalizedProducts,
    customPromos: Array.isArray(parsed.customPromos) ? parsed.customPromos : [],
    membership: parsed.membership || { points: 0, tier: 'Silver' },
    outOfStockAlerts: Array.isArray(parsed.outOfStockAlerts) ? parsed.outOfStockAlerts : [],
    savedCards: Array.isArray(parsed.savedCards) ? parsed.savedCards : [],
    issueReports: Array.isArray(parsed.issueReports) ? parsed.issueReports : [],
    returnRequests: Array.isArray(parsed.returnRequests) ? parsed.returnRequests : [],
    theme: parsed.theme === 'dark' ? 'dark' : 'light',
  }
}

function getTier(points) {
  if (points >= 5000) return 'Platinum'
  if (points >= 2000) return 'Gold'
  return 'Silver'
}

function reducer(state, action) {
  switch (action.type) {

    // ── Cart ──
    case 'ADD_TO_CART': {
      const existing = state.cart.find(i => i.id === action.product.id)
      if (existing) {
        return {
          ...state,
          cart: state.cart.map(i =>
            i.id === action.product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        }
      }
      return { ...state, cart: [...state.cart, { ...action.product, quantity: 1 }] }
    }

    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.id !== action.id) }

    case 'UPDATE_QUANTITY': {
      if (action.quantity <= 0) {
        return { ...state, cart: state.cart.filter(i => i.id !== action.id) }
      }
      return {
        ...state,
        cart: state.cart.map(i =>
          i.id === action.id ? { ...i, quantity: action.quantity } : i
        ),
      }
    }

    case 'CLEAR_CART':
      return { ...state, cart: [] }

    // ── Wishlist ──
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.find(i => i.id === action.product.id)
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter(i => i.id !== action.product.id)
          : [...state.wishlist, action.product],
      }
    }

    // ── User ──
    case 'LOGIN':
      return { ...state, user: action.user }

    case 'LOGOUT':
      return { ...state, user: null }

    case 'ADD_RECENTLY_VIEWED': {
      const deduped = state.recentlyViewed.filter(i => i.id !== action.product.id)
      return { ...state, recentlyViewed: [action.product, ...deduped].slice(0, 8) }
    }

    // ── Orders ──
    case 'PLACE_ORDER':
      return { ...state, orders: [action.order, ...state.orders], cart: [] }

    case 'MARK_COUPON_USED':
      return {
        ...state,
        usedCoupons: action.code && !state.usedCoupons.includes(action.code)
          ? [...state.usedCoupons, action.code]
          : state.usedCoupons,
      }

    case 'SAVE_ADDRESS': {
      const payload = action.address
      if (!payload?.line1) return state
      const next = [payload, ...state.savedAddresses.filter((item) => item.line1 !== payload.line1 || item.pinCode !== payload.pinCode)]
      return { ...state, savedAddresses: next.slice(0, 5) }
    }

    case 'SET_PAYMENT_PREFERENCE':
      return { ...state, paymentPreference: action.method }

    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.notification, ...state.notifications].slice(0, 50) }

    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map((note) =>
          note.id === action.id ? { ...note, read: true } : note,
        ),
      }

    case 'CLEAR_NOTIFICATIONS':
      return { ...state, notifications: [] }

    case 'ADD_CUSTOM_PRODUCT':
      return { ...state, customProducts: [action.product, ...state.customProducts] }

    case 'ADD_CUSTOM_PROMO': {
      const code = action.promo.code.toUpperCase()
      const withoutSame = state.customPromos.filter((promo) => promo.code.toUpperCase() !== code)
      return { ...state, customPromos: [{ ...action.promo, code }, ...withoutSame] }
    }

    case 'ADD_POINTS': {
      const nextPoints = state.membership.points + action.points
      return {
        ...state,
        membership: {
          points: nextPoints,
          tier: getTier(nextPoints),
        },
      }
    }

    case 'ADD_STOCK_ALERT': {
      const exists = state.outOfStockAlerts.some((entry) => entry.productId === action.product.id)
      if (exists) return state
      return {
        ...state,
        outOfStockAlerts: [{
          productId: action.product.id,
          productName: action.product.name,
          createdAt: new Date().toISOString(),
        }, ...state.outOfStockAlerts],
      }
    }

    case 'ADD_SAVED_CARD': {
      const nextCard = {
        ...action.card,
        id: Date.now(),
        masked: `**** **** **** ${action.card.number.slice(-4)}`,
      }
      return {
        ...state,
        savedCards: [nextCard, ...state.savedCards.filter((item) => item.number !== action.card.number)].slice(0, 5),
      }
    }

    case 'ADD_ISSUE_REPORT':
      return { ...state, issueReports: [action.report, ...state.issueReports].slice(0, 50) }

    case 'ADD_RETURN_REQUEST': {
      const exists = state.returnRequests.some(
        (request) => request.orderId === action.request.orderId && request.productId === action.request.productId,
      )
      if (exists) return state
      return { ...state, returnRequests: [action.request, ...state.returnRequests].slice(0, 50) }
    }

    case 'SET_THEME':
      return { ...state, theme: action.theme === 'dark' ? 'dark' : 'light' }

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'dark' ? 'light' : 'dark' }

    // ── Reviews ──
    case 'ADD_PRODUCT_REVIEW': {
      const existing = Array.isArray(state.productReviews[action.productId])
        ? state.productReviews[action.productId]
        : []

      return {
        ...state,
        productReviews: {
          ...state.productReviews,
          [action.productId]: [action.review, ...existing],
        },
      }
    }

    case 'REMOVE_PRODUCT_REVIEW': {
      const existing = Array.isArray(state.productReviews[action.productId])
        ? state.productReviews[action.productId]
        : []

      return {
        ...state,
        productReviews: {
          ...state.productReviews,
          [action.productId]: existing.filter((review) => review.id !== action.reviewId),
        },
      }
    }

    case 'UPDATE_PRODUCT_REVIEW': {
      const existing = Array.isArray(state.productReviews[action.productId])
        ? state.productReviews[action.productId]
        : []

      return {
        ...state,
        productReviews: {
          ...state.productReviews,
          [action.productId]: existing.map((review) =>
            review.id === action.review.id ? { ...review, ...action.review, editedAt: new Date().toISOString() } : review,
          ),
        },
      }
    }

    // ── Comparison ──
    case 'TOGGLE_COMPARE': {
      const exists = state.compareList.some(item => item.id === action.product.id)
      if (exists) {
        return { ...state, compareList: state.compareList.filter(item => item.id !== action.product.id) }
      }
      if (state.compareList.length >= 3) {
        return state
      }
      return { ...state, compareList: [...state.compareList, action.product] }
    }

    case 'CLEAR_COMPARE':
      return { ...state, compareList: [] }

    // ── Quiz ──
    case 'SAVE_QUIZ_PROFILE':
      return { ...state, quizProfile: action.profile }

    // ── Search ──
    case 'ADD_SEARCH_HISTORY': {
      const term = action.term.trim()
      if (!term) return state
      const deduped = state.searchHistory.filter(item => item.toLowerCase() !== term.toLowerCase())
      return { ...state, searchHistory: [term, ...deduped].slice(0, 8) }
    }

    case 'SET_CUSTOM_PRODUCTS':
      return { ...state, customProducts: action.payload }

    case 'CLEAR_SEARCH_HISTORY':
      return { ...state, searchHistory: [] }

    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState)
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    async function initFirestoreProducts() {
      if (!db) return
      try {
        const snap = await getDocs(collection(db, 'products'))
        const firestoreProducts = []
        snap.forEach(d => firestoreProducts.push({ id: d.id, ...d.data() }))
        // Overwrite standard customProducts with live Firestore feed
        dispatch({ type: 'SET_CUSTOM_PRODUCTS', payload: firestoreProducts })
      } catch (err) {
        console.error("Failed to fetch products from Firestore", err)
      }
    }
    initFirestoreProducts()
  }, [])

  useEffect(() => {
    saveJsonStorage(STORAGE_KEY, {
      cart: state.cart,
      wishlist: state.wishlist,
      user: state.user,
      recentlyViewed: state.recentlyViewed,
      orders: state.orders,
      productReviews: state.productReviews,
      compareList: state.compareList,
      quizProfile: state.quizProfile,
      searchHistory: state.searchHistory,
      notifications: state.notifications,
      usedCoupons: state.usedCoupons,
      savedAddresses: state.savedAddresses,
      paymentPreference: state.paymentPreference,
      customProducts: state.customProducts,
      customPromos: state.customPromos,
      membership: state.membership,
      outOfStockAlerts: state.outOfStockAlerts,
      savedCards: state.savedCards,
      issueReports: state.issueReports,
      returnRequests: state.returnRequests,
      theme: state.theme,
    })
  }, [
    state.cart,
    state.wishlist,
    state.user,
    state.recentlyViewed,
    state.orders,
    state.productReviews,
    state.compareList,
    state.quizProfile,
    state.searchHistory,
    state.notifications,
    state.usedCoupons,
    state.savedAddresses,
    state.paymentPreference,
    state.customProducts,
    state.customPromos,
    state.membership,
    state.outOfStockAlerts,
    state.savedCards,
    state.issueReports,
    state.returnRequests,
    state.theme,
  ])

  useEffect(() => {
    const isDark = state.theme === 'dark'
    document.body.classList.toggle('theme-dark', isDark)
  }, [state.theme])

  const showToast = (message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000)
  }

  const addToCart = (product) => {
    dispatch({ type: 'ADD_TO_CART', product })
    showToast(`${product.name} added to cart 🛒`)
  }

  const removeFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', id })
  }

  const updateQuantity = (id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', id, quantity })
  }

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  const toggleWishlist = (product) => {
    const inWishlist = state.wishlist.some(i => i.id === product.id)
    dispatch({ type: 'TOGGLE_WISHLIST', product })
    showToast(inWishlist ? 'Removed from wishlist' : `Added to wishlist ❤️`)
  }

  const login = (user) => {
    dispatch({ type: 'LOGIN', user })
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: Date.now(),
        title: 'Welcome back',
        message: `Hello ${user.name}, your beauty dashboard is ready.`,
        type: 'info',
        createdAt: new Date().toISOString(),
        read: false,
      },
    })
    showToast(`Welcome back, ${user.name}! 🌸`)
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    showToast('Logged out successfully')
  }

  const addRecentlyViewed = useCallback((product) => {
    dispatch({ type: 'ADD_RECENTLY_VIEWED', product })
  }, [])

  const placeOrder = async ({ address, paymentMethod, couponCode = '', discount = 0, shipping = 0 }) => {
    if (!state.cart.length) {
      return null
    }

    const order = createOrder({
      cart: state.cart,
      user: state.user,
      address,
      paymentMethod,
      couponCode,
      discount,
      shipping,
    })
    
    // Sync order back to Firestore
    if (db) {
      try {
        await setDoc(doc(db, 'orders', order.id), {
          ...order,
          userId: state.user?.uid || 'guest',
          orderStatus: 'Pending',
          totalPrice: order.summary.total,
          createdAt: serverTimestamp()
        })
      } catch (err) {
        console.error("Error saving order to firestore", err)
      }
    }

    dispatch({ type: 'PLACE_ORDER', order })
    dispatch({ type: 'SAVE_ADDRESS', address })
    dispatch({ type: 'SET_PAYMENT_PREFERENCE', method: paymentMethod })
    if (couponCode) dispatch({ type: 'MARK_COUPON_USED', code: couponCode })
    const earnedPoints = Math.round(order.summary.total * 10)
    dispatch({ type: 'ADD_POINTS', points: earnedPoints })
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: Date.now(),
        title: 'Order placed',
        message: `${order.id} is confirmed and now being processed.`,
        type: 'success',
        createdAt: new Date().toISOString(),
        read: false,
      },
    })
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: Date.now() + 1,
        title: 'Beauty Insider points added',
        message: `You earned ${earnedPoints} points from this order.`,
        type: 'info',
        createdAt: new Date().toISOString(),
        read: false,
      },
    })
    showToast(`Order ${order.id} confirmed`, 'success')
    return order
  }

  const addProductReview = (productId, reviewInput) => {
    const review = createReview({
      productId,
      reviewInput,
      user: state.user,
      orders: state.orders,
    })
    dispatch({ type: 'ADD_PRODUCT_REVIEW', productId, review })
    showToast('Thanks for sharing your review', 'success')
  }

  const removeProductReview = (productId, reviewId) => {
    dispatch({ type: 'REMOVE_PRODUCT_REVIEW', productId, reviewId })
    showToast('Review deleted', 'success')
  }

  const updateProductReview = (productId, reviewInput) => {
    dispatch({ type: 'UPDATE_PRODUCT_REVIEW', productId, review: reviewInput })
    showToast('Review updated', 'success')
  }

  const getProductReviews = (productId) => {
    return Array.isArray(state.productReviews[productId]) ? state.productReviews[productId] : []
  }

  const getProductReviewStats = (product) => {
    const customReviews = Array.isArray(state.productReviews[product.id]) ? state.productReviews[product.id] : []
    return getReviewStats(product, customReviews)
  }

  const toggleCompare = (product) => {
    const exists = state.compareList.some(item => item.id === product.id)
    if (!exists && state.compareList.length >= 3) {
      showToast('You can compare up to 3 products', 'error')
      return
    }

    dispatch({ type: 'TOGGLE_COMPARE', product })
    showToast(exists ? 'Removed from compare' : 'Added for comparison', 'success')
  }

  const clearCompare = () => dispatch({ type: 'CLEAR_COMPARE' })
  const isInCompare = (id) => state.compareList.some(item => item.id === id)

  const saveQuizProfile = (profile) => {
    dispatch({ type: 'SAVE_QUIZ_PROFILE', profile })
    showToast('Your beauty profile has been saved', 'success')
  }

  const addNotification = (title, message, type = 'info') => {
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: Date.now(),
        title,
        message,
        type,
        createdAt: new Date().toISOString(),
        read: false,
      },
    })
  }

  const markNotificationRead = (id) => dispatch({ type: 'MARK_NOTIFICATION_READ', id })
  const clearNotifications = () => dispatch({ type: 'CLEAR_NOTIFICATIONS' })

  const saveAddress = (address) => dispatch({ type: 'SAVE_ADDRESS', address })
  const setPaymentPreference = (method) => dispatch({ type: 'SET_PAYMENT_PREFERENCE', method })

  const addCustomProduct = (productInput) => {
    const product = normalizeProduct({
      id: Date.now(),
      rating: 4.5,
      reviews: 0,
      originalPrice: productInput.originalPrice || productInput.price,
      tags: Array.isArray(productInput.tags) ? productInput.tags : ['new'],
      stock: productInput.stock || 20,
      images: productInput.images?.length ? productInput.images : [BEAUTY_FALLBACK_IMAGE],
      ...productInput,
    }, Date.now())
    dispatch({ type: 'ADD_CUSTOM_PRODUCT', product })
    showToast('Custom product added', 'success')
  }

  const addCustomPromo = (promoInput) => {
    dispatch({ type: 'ADD_CUSTOM_PROMO', promo: promoInput })
    showToast(`Promo ${promoInput.code} saved`, 'success')
  }

  const addStockAlert = (product) => {
    dispatch({ type: 'ADD_STOCK_ALERT', product })
    showToast(`You will be notified when ${product.name} is back`, 'success')
  }

  const addSavedCard = (card) => {
    if (!card?.number || card.number.length < 12) {
      showToast('Enter a valid card number', 'error')
      return
    }
    dispatch({ type: 'ADD_SAVED_CARD', card })
    showToast('Card saved securely', 'success')
  }

  const submitIssueReport = (product, input) => {
    if (!input?.details?.trim()) {
      showToast('Please describe the issue', 'error')
      return false
    }

    const report = createIssueReport({ product, input, user: state.user })
    dispatch({ type: 'ADD_ISSUE_REPORT', report })
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: Date.now(),
        title: 'Issue report received',
        message: `We logged your ${report.issueType.toLowerCase()} report for ${product.name}.`,
        type: 'warning',
        createdAt: new Date().toISOString(),
        read: false,
      },
    })
    showToast('Issue report submitted', 'success')
    return true
  }

  const submitReturnRequest = (order, item, input) => {
    if (!isReturnEligible(order.createdAt)) {
      showToast('Return window has expired for this item', 'error')
      return false
    }

    const alreadyRequested = state.returnRequests.some(
      (request) => request.orderId === order.id && request.productId === item.id,
    )
    if (alreadyRequested) {
      showToast('Return request already exists for this item', 'error')
      return false
    }

    const request = createReturnRequest({ order, item, input, user: state.user })
    dispatch({ type: 'ADD_RETURN_REQUEST', request })
    dispatch({
      type: 'ADD_NOTIFICATION',
      notification: {
        id: Date.now(),
        title: 'Return requested',
        message: `Return pickup request created for ${item.name}.`,
        type: 'info',
        createdAt: new Date().toISOString(),
        read: false,
      },
    })
    showToast('Return request submitted', 'success')
    return true
  }

  const addSearchHistory = (term) => dispatch({ type: 'ADD_SEARCH_HISTORY', term })
  const clearSearchHistory = () => dispatch({ type: 'CLEAR_SEARCH_HISTORY' })
  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' })

  const cartCount = state.cart.reduce((sum, i) => sum + i.quantity, 0)
  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const isInWishlist = (id) => state.wishlist.some(i => i.id === id)

  return (
    <StoreContext.Provider value={{
      ...state,
      cartCount,
      cartTotal,
      isInWishlist,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      login,
      logout,
      addRecentlyViewed,
      placeOrder,
      addProductReview,
      removeProductReview,
      updateProductReview,
      getProductReviews,
      getProductReviewStats,
      toggleCompare,
      clearCompare,
      isInCompare,
      saveQuizProfile,
      addSearchHistory,
      clearSearchHistory,
      toggleTheme,
      addNotification,
      markNotificationRead,
      clearNotifications,
      saveAddress,
      setPaymentPreference,
      addCustomProduct,
      addCustomPromo,
      addStockAlert,
      addSavedCard,
      submitIssueReport,
      submitReturnRequest,
      toasts,
    }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
