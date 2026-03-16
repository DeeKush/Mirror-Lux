# ZaraBeauty 💄✨

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](https://vitejs.dev/)
[![TensorFlow.js](https://img.shields.io/badge/TensorFlow.js-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)](https://www.tensorflow.org/js)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

**ZaraBeauty** is a fully-featured, modern e-commerce platform dedicated to beauty, skincare, and cosmetics. Built with a focus on immersive user experiences and realistic aesthetics, this application bridges the gap between online shopping and in-store testing through cutting-edge browser AI technologies.

---

## 🌟 Key Features

### 🛍️ E-Commerce Core
* **High-Performance Storefront:** Blazing fast navigation and product rendering via React + Vite.
* **Persistent Cart & Wishlist:** Seamlessly manage items across sessions.
* **Intelligent Product Categorization:** Filter effortlessly by Skincare, Hair Care, Makeup, Fragrance, and Body.
* **User Authentication & Profiles:** Secure login powered by Firebase.
* **Payment Integration Ready:** Includes setup paths for Razorpay integration.

### 🤳 AI-Powered Virtual Try-On
A standout feature of ZaraBeauty is the **Real-Time Virtual Lip Try-On**:
* Automatically recommends shades (e.g., *Espresso Neutral*, *Porcelain Rose*) based on undertone and skin depth.
* Directly hooks into the user's webcam for instant AR (Augmented Reality) feedback without needing to install an app.
* Uses **Google's MediaPipe FaceMesh (via TensorFlow.js)** to perform high-speed, localized landmark detection.
* Dynamically extracts and perfectly aligns custom hexadecimal shade composites onto the outer and inner lip boundaries.
* Optimized rendering loop using `requestAnimationFrame` ensuring buttery-smooth 60+ FPS tracking with zero UI blocking.

### 🎨 Premium UI/UX
* **Modern Aesthetic Interface:** Carefully curated color palettes highlighting the luxury and soft-touch nature of cosmetics.
* **Dynamic Animations:** Micro-interactions, image hover states, and smooth transitions that make the website feel *alive*.
* **Responsive Design:** Operates perfectly on giant desktop monitors down to mobile viewports.
* **Advanced Review System:** Customers can read and submit rich reviews (with photos and skin type filters).

---

## 🛠️ Technology Stack

| Role                 | Technologies                                                                 |
| -------------------- | ---------------------------------------------------------------------------- |
| **Frontend Setup**   | React 18/19, Vite, React Router DOM                                          |
| **Machine Learning** | `@tensorflow/tfjs`, `@tensorflow-models/face-landmarks-detection` (FaceMesh) |
| **Backend & Auth**   | Firebase (Firestore, Auth)                                                   |
| **Payments**         | Razorpay Integration                                                         |
| **Styling**          | Vanilla CSS (Advanced properties, dynamic theming)                           |
| **Icons**            | Phosphor Icons                                                               |

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
* **Node.js**: Ensure you have Node `v16.14.0` or higher installed.
* **Camera Access**: To test the Virtual Try-On feature locally, you must accept your browser's webcam permission prompt.

### Installation

1. **Clone the repository**
   ```sh
   git clone https://github.com/your-username/ZaraBeauty.git
   cd ZaraBeauty
   ```

2. **Navigate to the frontend**
   ```sh
   cd frontend
   ```

3. **Install NPM Packages**
   ```sh
   npm install
   ```

4. **Environment Variables**
   Create a `.env` file in the `frontend` folder and add your Firebase configuration (and other secrets):
   ```properties
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   # Add additional specific flags as per your actual .env
   ```

5. **Start the Development Server**
   ```sh
   npm run dev
   ```

6. Open your browser and navigate to the address shown (usually `http://localhost:5173`).

---

## 🧠 Architecture Overview: Virtual Try-On

The **Virtual Lip Try-On** feature bridges Computer Vision into the React ecosystem.

1. **Canvas & Video Layering:** The `<video>` element captures the mirrored feed, while a native HTML5 `<canvas>` sits absolutely positioned on top of it.
2. **Detection Loop:** `MediaPipeFaceMesh` asynchronously scans the video bounds for facial markers. The extraction focuses exclusively on indices mapping `OUTER_LIPS` (40 markers) and `INNER_LIPS` (40 markers).
3. **Optimizations Included:** 
   * Forced intrinsic dimension synchronization to fix `tf.browser.fromPixels` blanking errors.
   * Turned off computationally heavy *Iris Landmarks* inside TFJS, reducing battery/CPU strain dramatically and enabling high frame rates.
   * `useRef` caching on color variables to prevent React re-renders from tearing down the media stream pipeline mid-detection.

---

## 🔮 Roadmap / Future Implementations
- [ ] Add blush and eye-shadow boundary mapping inside the AI Try-On feature.
- [ ] Integrate full Razorpay Gateway checking on the backend.
- [ ] Implement user generated photo-feed integration (Instagram integration).

---

## 📄 License
This project operates under the **ISC License**. 

*Transforming e-commerce from browsing, to experiencing.* ✨
