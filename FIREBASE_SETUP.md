# 🔥 Firebase Integration Guide — ZaraBeauty

Follow these steps in order to fully connect your Firebase project to both the **frontend** and **backend** of the app.

---

## Step 1: Create the Firebase Project (If not done)

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"** → Name it (e.g., `zarabeauty-prod`)
3. Disable Google Analytics (optional for now) → Click **"Create project"**

---

## Step 2: Enable Firebase Services

Inside your Firebase project, enable the following from the left sidebar:

### 🔐 Authentication
1. Click **"Build" → "Authentication"** in the left sidebar
2. Click **"Get started"**
3. Enable **"Email/Password"** (and optionally **"Google"**)

### 🗄️ Firestore Database
1. Click **"Build" → "Firestore Database"**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (we'll add security rules later)
4. Select a region closest to your users (e.g., `asia-south1` for India)

### 📦 Storage
1. Click **"Build" → "Storage"** in the left sidebar
2. Click **"Get started"** → Start in test mode
3. **CORS Configuration (Crucial for AI parsing):**
   To allow the AI parser to read images from Storage, you must set the CORS policy.
   1. Install [Google Cloud CLI](https://cloud.google.com/sdk/docs/install)
   2. Run this command in your project root:
      ```bash
      gsutil cors set cors.json gs://your-project-id.firebasestorage.app
      ```
      *(Replace `your-project-id.firebasestorage.app` with your actual bucket name found in the Storage tab)*

---

## Step 3: Register Your Web App & Get Config Keys

1. On the **Project Overview** page, click the **Web icon (`</>`)**
2. Give your app a nickname: `ZaraBeauty Frontend`
3. Click **"Register app"**
4. Firebase will show you a `firebaseConfig` object like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "zarabeauty-prod.firebaseapp.com",
  projectId: "zarabeauty-prod",
  storageBucket: "zarabeauty-prod.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abc123"
};
```

**Copy these values.** You will paste them into the `.env` file in the next step.

---

## Step 4: Create the Frontend `.env` File

Inside the `frontend/` directory, create a new file named **`.env`** and paste your keys:

```env
# frontend/.env
VITE_FIREBASE_API_KEY="AIzaSy..."
VITE_FIREBASE_AUTH_DOMAIN="zarabeauty-prod.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="zarabeauty-prod"
VITE_FIREBASE_STORAGE_BUCKET="zarabeauty-prod.appspot.com"
VITE_FIREBASE_MESSAGING_SENDER_ID="1234567890"
VITE_FIREBASE_APP_ID="1:1234567890:web:abc123"

# Razorpay (get from https://dashboard.razorpay.com/)
VITE_RAZORPAY_KEY_ID="rzp_live_YourKey"
```

> ⚠️ **IMPORTANT:** Never share or commit this file to GitHub.
> Make sure `.env` is listed in your `frontend/.gitignore` (it already is by default in Vite projects).

The frontend config at `src/lib/firebase.js` is already wired up to read all these variables automatically.

---

## Step 5: Set Up the Backend `.env` File

Inside the `backend/` directory, create a **`.env`** file for your secret Razorpay key:

```env
# backend/.env
RAZORPAY_KEY_ID="rzp_live_YourKey"
RAZORPAY_KEY_SECRET="YourSecretKeyFromRazorpayDashboard"
```

The `backend/index.js` already reads these via `process.env`.

---

## Step 6: Download Firebase Admin Service Account Key

The backend Cloud Functions need admin access to Firestore.
This is only needed for **local development** of the backend.
In production (Firebase Cloud Functions), it's automatic.

1. Go to **Project Settings** (gear icon ⚙️ next to "Project Overview")
2. Click the **"Service accounts"** tab
3. Click **"Generate new private key"** → Confirm → A JSON file downloads
4. Move this file to `backend/serviceAccount.json`
5. Update `backend/index.js` to reference it locally:

```javascript
// For local development only
const serviceAccount = require('./serviceAccount.json');
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});
```

> ⚠️ **IMPORTANT:** Add `serviceAccount.json` to your `.gitignore`. Never commit this file.

---

## Step 7: Test the Connection

### Frontend Test
1. Start the dev server: `cd frontend && npm run dev`
2. Open the app and try to **Sign Up / Login** — if Firebase Auth is configured correctly, accounts will appear in your Firebase Console under Authentication → Users.

### Backend Test
1. Start the backend: `cd backend && node index.js`
2. Visit `http://localhost:3000/health` — you should see: `ZaraBeauty Backend is alive!`

---

## Step 8: Deploy

### Frontend → Vercel
1. Push the `frontend/` folder to GitHub
2. Connect the repo to [https://vercel.com](https://vercel.com)
3. In Vercel project settings, go to **Environment Variables** and add all the `VITE_*` keys from your `.env` file
4. Deploy — the `vercel.json` routing fix is already in place ✅

### Backend → Firebase Cloud Functions
```bash
# Install Firebase CLI if not done
npm install -g firebase-tools

# Login and init
firebase login
cd backend
firebase init functions

# Deploy
firebase deploy --only functions
```

After deployment, Firebase will give you a URL like:
`https://us-central1-zarabeauty-prod.cloudfunctions.net/api`

Update `VITE_API_URL` in your Vercel environment variables to point to this URL.

---

## Firestore Data Structure (Reference)

```
/users/{userId}
  - name, email, phone, addresses[], membership{}

/products/{productId}
  - name, price, category, images[], stock, reviews[]

/orders/{razorpayOrderId}
  - status, amount, items[], address{}, paymentId, createdAt

/promos/{code}
  - type, value, minSubtotal, oneTime, expiresAt
```

---

## ✅ Checklist Summary

- [ ] Created Firebase project
- [ ] Enabled Auth (Email/Password)
- [ ] Created Firestore database
- [ ] Created Storage bucket
- [ ] Registered Web App and copied config keys
- [ ] Created `frontend/.env` with Firebase keys
- [ ] Created `backend/.env` with Razorpay secrets
- [ ] Downloaded Service Account key for local backend dev
- [ ] Tested login flow on localhost
- [ ] Deployed frontend to Vercel with env vars
- [ ] Deployed backend to Firebase Cloud Functions
