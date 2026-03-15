# 💳 Razorpay Integration Guide — ZaraBeauty

This guide walks you through getting a real Razorpay Key and activating the live payment flow.

---

## Step 1: Create a Razorpay Account

1. Go to [https://dashboard.razorpay.com/](https://dashboard.razorpay.com/)
2. Sign up with your business email (use Sahista's name/business info)
3. Complete mobile OTP verification

---

## Step 2: Get Your API Keys

1. After logging in, click **"Settings"** in the left sidebar
2. Click **"API Keys"** tab
3. Click **"Generate Test Key"** — this gives you two keys:

```
Key ID:     rzp_test_XXXXXXXXXXXXXXXX   ← public, goes in frontend .env
Key Secret: XXXXXXXXXXXXXXXXXXXXXXXXXXX  ← private, goes in backend .env ONLY
```

> ⚠️ **NEVER put the Key Secret in the frontend code or push it to GitHub.**

---

## Step 3: Add Keys to Your Project

### Frontend (`frontend/.env`)
Uncomment and fill in the key:
```env
VITE_RAZORPAY_KEY_ID="rzp_test_XXXXXXXXXXXXXXXX"
```

### Backend (`backend/.env`)
Create this file if it doesn't exist:
```env
RAZORPAY_KEY_ID="rzp_test_XXXXXXXXXXXXXXXX"
RAZORPAY_KEY_SECRET="XXXXXXXXXXXXXXXXXXXXXXXXXXX"
```

---

## Step 4: Restart the Dev Server

Because `.env` changes are NOT hot-reloaded by Vite, you must restart:

```bash
# Stop the current server (Ctrl+C), then:
cd frontend
npm run dev
```

The checkout page will now show the **real Razorpay payment modal** when you click Place Order.

---

## Step 5: Test a Payment

Razorpay provides test card numbers you can use without real money:

| Method | Details |
|---|---|
| **Card** | `4111 1111 1111 1111` · Expiry: any future date · CVV: any 3 digits |
| **UPI** | `success@razorpay` (test VPA) |
| **Net Banking** | Select any bank → auto-succeeds in test mode |

---

## Step 6: Go Live (Before Launch)

1. Complete KYC on the Razorpay dashboard (business/personal PAN, bank account)
2. Once approved, generate **Live Keys** (`rzp_live_...`) from the same Settings page
3. Replace the test keys in your `.env` files with live keys
4. Set `VITE_RAZORPAY_KEY_ID` in your **Vercel environment variables** too

---

## How the Payment Flow Works (Summary)

```
User clicks "Place Order"
        │
        ▼
frontend calls → Firebase Cloud Function /create-razorpay-order
        │         (backend uses RAZORPAY_KEY_SECRET securely)
        │         returns: { order_id, amount }
        ▼
Razorpay modal opens in browser
        │
        ▼ (user pays)
Razorpay returns: razorpay_payment_id + razorpay_signature
        │
        ▼
frontend calls → Firebase Cloud Function /verify-payment
        │         (backend verifies the signature using crypto.createHmac)
        │
        ▼ (if verified)
Order saved to Firestore with status: "paid" ✅
```

---

## Checklist

- [ ] Created Razorpay account
- [ ] Generated test API keys
- [ ] Added `VITE_RAZORPAY_KEY_ID` to `frontend/.env`
- [ ] Added `RAZORPAY_KEY_ID` + `RAZORPAY_KEY_SECRET` to `backend/.env`
- [ ] Restarted dev server and tested payment with test card
- [ ] KYC completed (for going live)
- [ ] Live keys added to Vercel environment variables
