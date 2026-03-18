<div align="center">

<img src="https://img.shields.io/badge/ZaraBeauty-E07A95?style=for-the-badge&logo=leaflet&logoColor=white" alt="ZaraBeauty" height="40" />

# ZaraBeauty 💄✨

**A luxury, AI-powered beauty e-commerce experience — built for the Indian market.**

[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/js)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)

[🌐 Live Demo](#) · [📸 Screenshots](#-screenshots) · [🚀 Quick Start](#-getting-started) · [✨ Features](#-features)

</div>

---

## 📖 Overview

**ZaraBeauty** is a fully-featured, production-grade beauty and cosmetics e-commerce platform specifically crafted for the Indian market. It combines a Sephora-grade shopping experience with breakthrough browser-native AI features — including a **real-time Virtual Lip Try-On** powered by Google MediaPipe — all without requiring a mobile app download.

Built from the ground up using **React 19 + Vite**, ZaraBeauty delivers sub-second navigation, an immersive admin control panel, and a recommendation engine that personalizes the storefront for every shopper.

---

## ✨ Features

### 🤳 AI-Powered Virtual Try-On _(USP)_
> The most technically advanced feature — unique to ZaraBeauty.

- **Real-Time Lip Shade Preview** directly in the browser using the device webcam — no app required.
- Powered by **Google MediaPipe FaceMesh via TensorFlow.js**, tracking **80+ lip boundary landmarks** per frame.
- Extracts `OUTER_LIPS` and `INNER_LIPS` polygons and overlays custom **HEX shade composites** in real-time.
- Runs a `requestAnimationFrame` loop achieving **60+ FPS** tracking with zero UI thread blocking.
- **Undertone-Aware Shade Recommender** — automatically suggests shades like *Espresso Neutral* or *Porcelain Rose* based on the user's skin undertone and depth.
- Iris landmark detection is intentionally disabled to dramatically reduce CPU/battery load.

---

### 🛍️ E-Commerce Core
- **Full Product Catalog** across 5 curated categories: Skincare, Makeup, Hair Care, Fragrance, and Body.
- **Advanced Search** with typo correction (e.g., "lipstik" → "lipstick"), trending queries, and recent search history.
- **Smart Filter & Sort** — filter by category, price range, tags (`bestseller`, `new`, `vegan`), ratings, and more, with multi-filter stacking.
- **Product Detail Pages** with image galleries, shade swatchers, related products, and size options.
- **Persistent Cart & Wishlist** — seamlessly saved across sessions via `localStorage`.
- **Compare Products** side-by-side comparison of up to 3 products.
- **Recently Viewed** products — dynamically tracked per session.

---

### 🎁 Personalization Engine
- **Custom Edit Feed** — personalized product section on the homepage driven by browsing history and past orders.
- **"Top Up Your Shelf"** — reorder section surfaces items from past purchases for instant re-add.
- **Beauty Insider Program** — points-based loyalty tier system (`Silver`, `Gold`, `Platinum`) displayed on the homepage.
- **Beauty Quiz** — multi-step skin type quiz that intelligently recommends a personalized routine.

---

### 🔐 Authentication & User Accounts
- **Firebase Authentication** with full Email/Password Sign-Up & Login flow.
- **Protected Routes** — account, orders, wishlist, and checkout are gated behind authentication.
- **Account Dashboard** — manage profile info, view membership tier, and update preferences.
- **Notification Center** — in-app notification feed with read/unread state management.
- **Remember Me** and persistent auth sessions.

---

### 🏪 Admin Dashboard
> A full-featured internal control panel included in the codebase.

- **Dashboard Overview** — total revenue, order count, product count, and user stats at a glance.
- **Product Manager** — add, edit, delete, and reorder products with a rich form including image uploads, shade variants, and tag management.
- **Order Manager** — view and update order statuses in real-time.
- **User Manager** — view all registered users, their order history, and membership tier.
- **Coupon Manager** — create, activate, and deactivate discount codes with percentage or flat-value types.
- **Review Analytics** — view and moderate product reviews with rating breakdowns.
- **Camera/Gallery Product Image Uploader** — mobile-native image capture for adding new product imagery on the go.

---

### 🛒 Checkout & Payments
- **Multi-Step Checkout** with address collection, order review, and coupon code application.
- **Coupon System** — validated discount codes with real-time price recalculation.
- **Order Confirmation** flow with animated success state.
- **Order History** — detailed past orders with item-level breakdown, total, and status tracking.
- **Track Order** — order status tracker with delivery progress.
- **Return Window Display** — shows return eligibility on each completed order.

---

### 📰 Content & Brand Pages
- **Beauty Journal** — editorial-style blog section with skincare routines and beauty tips.
- **About Page** — full brand story including founder section with signature.
- **Support Center** — FAQ and categorized ticket-style help center.
- **Contact Page** — contact form with validation.
- **Policy Pages** — Privacy Policy, Refund Policy, Shipping Policy, and Terms of Service fully written out.

---

### 📱 Mobile Experience
- **Sephora-like Mobile UI** — horizontal scrolling category strip, tighter product grids, and compact navigation.
- **Mobile Bottom Navigation Bar** — persistent bottom tab-bar for Home, Shop, Wishlist, Cart on mobile.
- **Touch-Optimized** — all interactive elements meet minimum 44×44px tap target guidelines.
- **PWA-Ready** — Install prompt banner for Add to Home Screen support.
- **Safe Area Inset** support for notch and home indicator devices.
- **Scroll-Snap** category carousel and smooth momentum scrolling.

---

### 🎨 Design System & UI
- **Luxury Design Language** — warm nude, blush, and gold palette inspired by premium Indian beauty counters.
- **Dark Mode** — complete dark theme toggle affecting every page and component.
- **Animated Hero Banner** — auto-advancing slideshow with touch/arrow navigation and dot indicators.
- **Marquee Strip** — animated promotional text ticker.
- **Skeleton Screens** — shimmer loading states for every product grid.
- **Toast Notifications** — contextual success/error toasts for cart, wishlist, auth, and order actions.
- **Phosphor Icons** — consistent duotone iconography throughout the UI.
- **Playfair Display + Poppins** — editorial serif for headings, clean sans-serif for body.

---

### ⚙️ Performance & Architecture
- **Context API + useReducer** — global state management for cart, wishlist, auth, orders, and notifications without Redux complexity.
- **`useMemo` & `useCallback`** — memoized computed values throughout to prevent unnecessary re-renders.
- **Code Splitting** — Vite automatically splits routes into async chunks for faster initial load.
- **localStorage Persistence** — all critical user state survives hard refreshes.
- **Error Boundary** — graceful fallback UI for render crashes.
- **Custom `apiClient.js`** — centralized API service layer for clean separation of concerns.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Framework** | React 19, Vite 8 |
| **Routing** | React Router DOM v6 |
| **State Management** | React Context API + `useReducer` |
| **AI / Computer Vision** | TensorFlow.js, MediaPipe FaceMesh |
| **Backend & Auth** | Firebase Auth + Firestore |
| **Styling** | Vanilla CSS with CSS Custom Properties |
| **Icons** | Phosphor Icons (duotone) |
| **Typography** | Google Fonts — Playfair Display, Poppins |
| **Hosting** | Vercel (frontend), Firebase (backend) |
| **Dev Tools** | ESLint, Vite HMR, Cloudflare Tunnel |

---

## 📁 Project Structure

```
ZaraBeauty/
├── frontend/
│   ├── public/              # Static assets (favicon, PWA icons)
│   ├── src/
│   │   ├── admin/           # Admin dashboard panels
│   │   │   ├── AdminDashboardOverview.jsx
│   │   │   ├── ProductManager.jsx
│   │   │   ├── OrderManager.jsx
│   │   │   ├── UserManager.jsx
│   │   │   ├── CouponManager.jsx
│   │   │   └── ReviewAnalytics.jsx
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── MobileBottomNav.jsx
│   │   │   ├── VirtualLipTryOn.jsx
│   │   │   └── Skeleton.jsx
│   │   ├── context/
│   │   │   └── StoreContext.jsx   # Global state (cart, auth, wishlist, orders)
│   │   ├── data/
│   │   │   └── products.js        # Product catalog, categories, banners
│   │   ├── pages/           # Route-level page components
│   │   │   ├── Home.jsx / Home.css
│   │   │   ├── Products.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Account.jsx
│   │   │   ├── OrderHistory.jsx
│   │   │   ├── BeautyQuiz.jsx
│   │   │   ├── BeautyJournal.jsx
│   │   │   ├── SupportCenter.jsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── apiClient.js       # Centralized API layer
│   │   ├── utils/                 # Helper utilities
│   │   ├── App.jsx                # Root router
│   │   └── main.jsx               # Entry point
│   ├── vite.config.js
│   └── package.json
├── backend/                 # Node.js backend (Firebase Admin SDK)
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18.0.0` or higher
- **npm** `v9+`
- A **Firebase** project with Auth and Firestore enabled
- A webcam (for testing the Virtual Try-On feature)

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/TheTaheer1/ZaraBeauty.git
cd ZaraBeauty
```

**2. Install frontend dependencies**
```bash
cd frontend
npm install
```

**3. Configure environment variables**

Create a `.env` file inside the `frontend/` directory:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

**4. Start the development server**
```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

### Accessing on Mobile (Tunnel)

To preview on a physical device via a public URL:
```bash
cloudflared tunnel --url http://localhost:5173
```
Open the generated `*.trycloudflare.com` URL on your phone. No account required.

---

## 🧠 AI Try-On: Technical Deep Dive

The Virtual Lip Try-On pipeline:

```
Webcam Feed (getUserMedia)
       ↓
   <video> Element (mirrored)
       ↓
MediaPipe FaceMesh (TensorFlow.js)
  → Detects 468 facial landmarks at ~60 FPS
  → Filters for OUTER_LIPS (indices 0-39)
  → Filters for INNER_LIPS (indices 40-79)
       ↓
HTML5 <canvas> (absolutley layered over video)
  → ctx.beginPath() traces polygon from extracted landmark coords
  → Fills with chosen HEX shade + globalAlpha for blending
  → requestAnimationFrame loop — non-blocking, GPU-accelerated
       ↓
Rendered Lip Try-On Overlay (real-time, browser-native)
```

**Key Optimizations:**
- Iris landmark detection disabled (`refineLandmarks: false`) — saves ~30% CPU
- `useRef` for color caching to prevent React re-render from destroying the media stream
- Intrinsic canvas dimension sync with video `videoWidth`/`videoHeight` to prevent TF tensor shape mismatches
- `cancelAnimationFrame` on component unmount to prevent memory leaks

---

## 📸 Screenshots

| Home — Banner | Categories | Product Detail |
|---|---|---|
| *(Add screenshot)* | *(Add screenshot)* | *(Add screenshot)* |

| Virtual Try-On | Admin Dashboard | Mobile View |
|---|---|---|
| *(Add screenshot)* | *(Add screenshot)* | *(Add screenshot)* |

---

## 🔮 Roadmap

- [ ] Blush and eyeshadow AR overlays in the Virtual Try-On
- [ ] Instagram photo-feed integration for user-generated content
- [ ] Full-text product search with Algolia
- [ ] Push notifications via Firebase Cloud Messaging
- [ ] Native mobile app via React Native or Capacitor
- [ ] Affiliate/influencer referral tracking system

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.

---

<div align="center">

**Built with ❤️ for luxury beauty shoppers across India.**

*Transforming e-commerce — from browsing to experiencing.* ✨

</div>
