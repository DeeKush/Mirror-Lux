// In production, this points to your deployed Firebase Cloud Function URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/zara-beauty/us-central1/api';

// Set to true to skip the backend and simulate payment locally (for dev without backend running)
const DEV_MODE = !import.meta.env.VITE_API_URL;

/**
 * Calls the secure backend to generate a Razorpay order.
 * Falls back to a mock response in dev mode when the backend isn't running.
 * @param {Array} items Array of cart items [{id, quantity, price}]
 */
export async function createRazorpayOrder(items) {
    // Dev fallback: if no backend is running, return a mock response
    if (DEV_MODE) {
        console.warn('[DEV MODE] Backend not configured. Using mock order for testing.');
        const amount = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
        return {
            success: true,
            order: {
                id: `order_dev_${Date.now()}`,
                amount: amount * 100,
                currency: 'INR',
            }
        };
    }

    try {
        const response = await fetch(`${API_BASE_URL}/create-razorpay-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ items }),
        });

        if (!response.ok) throw new Error(`Failed to create order: ${response.statusText}`);
        return await response.json();
    } catch (error) {
        console.error('Error calling createRazorpayOrder API:', error);
        throw error;
    }
}

/**
 * Calls the backend to verify the Razorpay payment signature.
 * Falls back to auto-success in dev mode.
 * @param {Object} paymentResponse The response from the Razorpay checkout script
 */
export async function verifyPayment(paymentResponse) {
    // Dev fallback: auto-approve payment in dev mode
    if (DEV_MODE) {
        console.warn('[DEV MODE] Skipping signature verification. Auto-approving payment.');
        return { success: true, message: 'Dev mode: Payment auto-verified.' };
    }

    try {
        const response = await fetch(`${API_BASE_URL}/verify-payment`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(paymentResponse),
        });

        if (!response.ok) throw new Error(`Payment verification failed: ${response.statusText}`);
        return await response.json();
    } catch (error) {
        console.error('Error calling verifyPayment API:', error);
        throw error;
    }
}
