const functions = require('firebase-functions');
const admin = require('firebase-admin');
const express = require('express');
const cors = require('cors');
const Razorpay = require('razorpay');
const crypto = require('crypto');
require('dotenv').config();

// Initialize Firebase Admin DB
admin.initializeApp();
const db = admin.firestore();

// Initialize Express App for HTTP triggers
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// Initialize Razorpay Instance
// These will be pulled from Firebase environment/secrets in production
const rzp = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_YourMockKeyId123',
    key_secret: process.env.RAZORPAY_KEY_SECRET || 'rzp_test_YourMockSecretABC',
});

// Hello World health check
app.get('/health', (req, res) => {
    res.status(200).send('ZaraBeauty Backend is alive!');
});

/**
 * Endpoint to securely generate a Razorpay order ID.
 * The frontend must call this and CANNOT be trusted with the final price.
 * In a real scenario, this function queries the 'products' collection 
 * to calculate the true total based on cart IDs.
 */
app.post('/create-razorpay-order', async (req, res) => {
    try {
        const { amount, receipt } = req.body;

        // Secure Pricing Logic (Draft/Mock)
        // const cartItems = req.body.items;
        // let secureAmount = await calculateSecureTotal(cartItems);

        const options = {
            amount: amount * 100, // Razorpay works in smallest currency unit (paise)
            currency: "INR",
            receipt: receipt || `receipt_${Date.now()}`
        };

        const order = await rzp.orders.create(options);

        // Save order intent to Firestore
        await db.collection('orders').doc(order.id).set({
            razorpayOrderId: order.id,
            amount: options.amount,
            status: 'created',
            createdAt: admin.firestore.FieldValue.serverTimestamp()
        });

        res.status(200).json({
            success: true,
            order: order
        });

    } catch (error) {
        console.error("Error creating Razorpay order:", error);
        res.status(500).json({ error: "Failed to create order" });
    }
});

/**
 * Webhook to verify Razorpay signatures. 
 * This ensures the payment was actually successful and not spoofed by the frontend.
 */
app.post('/verify-payment', async (req, res) => {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'rzp_test_YourMockSecretABC')
            .update(body.toString())
            .digest("hex");

        const isAuthentic = expectedSignature === razorpay_signature;

        if (isAuthentic) {
            // Update order status in Firestore
            await db.collection('orders').doc(razorpay_order_id).update({
                status: 'paid',
                paymentId: razorpay_payment_id,
                paidAt: admin.firestore.FieldValue.serverTimestamp()
            });

            res.status(200).json({ success: true, message: "Payment verified successfully" });
        } else {
            res.status(400).json({ success: false, message: "Invalid Signature" });
        }

    } catch (error) {
        console.error("Payment Verification Error:", error);
        res.status(500).json({ error: "Payment verification failed" });
    }
});

// Export the Express API as a Firebase Cloud Function
exports.api = functions.https.onRequest(app);
