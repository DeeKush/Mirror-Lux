const functions = require('firebase-functions');
const admin = require('firebase-admin');
const express = require('express');
const cors = require('cors');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Initialize Firebase Admin
// Checks for local service account file, otherwise uses default (for Cloud Functions)
const serviceAccountPath = path.join(__dirname, 'serviceAccount.json');
if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
} else {
    // In production (Firebase Environment), this works automatically
    try {
        admin.initializeApp();
    } catch (e) {
        console.warn("Firebase Admin initialized without credentials. Firestore calls may fail locally.");
    }
}

const db = admin.firestore();

// Initialize Express
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// Initialize Razorpay
const rzp = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_YourMockKeyId123',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_YourMockSecretABC',
});

/**
 * SECURE: Calculates the total amount by fetching prices from Firestore.
 * Never trust the price sent from the frontend.
 */
async function calculateSecureTotal(items) {
    if (!items || !Array.isArray(items) || items.length === 0) return 0;
    
    let total = 0;
    for (const item of items) {
        const productDoc = await db.collection('products').doc(String(item.id)).get();
        if (productDoc.exists) {
            const price = productDoc.data().price || 0;
            total += price * (item.quantity || 1);
        }
    }
    return total;
}

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ 
        status: 'alive', 
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

/**
 * SECURE ORDER CREATION
 * Expects { items: [{id, quantity}], receipt: string }
 */
app.post('/create-razorpay-order', async (req, res) => {
    try {
        const { items, receipt, couponCode } = req.body;

        // 1. Calculate total securely from DB
        let amountInINR = await calculateSecureTotal(items);

        // 2. Add shipping logic (Match frontend: free over ₹5000 / $50)
        // Adjusting threshold based on your project's currency scale
        const shipping = amountInINR >= 5000 ? 0 : 500; 
        amountInINR += shipping;

        // 3. Apply coupon logic (Optional: Implement server-side coupon validation)
        // For now, we use the amount provided but we should ideally validate the coupon here.

        if (amountInINR <= 0) {
            return res.status(400).json({ error: "Invalid order amount" });
        }

        const options = {
            amount: Math.round(amountInINR * 100), // Convert to paise
            currency: "INR",
            receipt: receipt || `rcpt_${Date.now()}`
        };

        const order = await rzp.orders.create(options);

        // 4. Log intent to Firestore
        await db.collection('orders').doc(order.id).set({
            razorpayOrderId: order.id,
            items: items,
            amount: options.amount,
            status: 'created',
            currency: 'INR',
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        });

        res.status(200).json({
            success: true,
            order: order
        });

    } catch (error) {
        console.error("Razorpay Order Error:", error);
        res.status(500).json({ error: "Failed to create secure order" });
    }
});

/**
 * SECURE PAYMENT VERIFICATION
 */
app.post('/verify-payment', async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const secret = process.env.RAZORPAY_KEY_SECRET || 'rzp_test_YourMockSecretABC';
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        
        const expectedSignature = crypto
            .createHmac("sha256", secret)
            .update(body.toString())
            .digest("hex");

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            // Update Firestore
            const orderRef = db.collection('orders').doc(razorpay_order_id);
            await orderRef.update({
                status: 'paid',
                razorpayPaymentId: razorpay_payment_id,
                paidAt: admin.firestore.FieldValue.serverTimestamp()
            });

            res.status(200).json({ success: true, message: "Payment verified" });
        } else {
            res.status(400).json({ success: false, message: "Signature verification failed" });
        }

    } catch (error) {
        console.error("Verification Error:", error);
        res.status(500).json({ error: "Verification process failed" });
    }
});

// Export for Firebase
exports.api = functions.https.onRequest(app);

// Local Dev Server
if (require.main === module) {
    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => {
        console.log(`\x1b[32m%s\x1b[0m`, `✔ ZaraBeauty Backend running at http://localhost:${PORT}`);
    });
}
