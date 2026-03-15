export function createOrder({ cart, user, address, paymentMethod, couponCode = '', discount = 0, shipping = 0 }) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const total = Math.max(0, subtotal - discount + shipping)

  return {
    id: `ZB-${Date.now()}`,
    createdAt: new Date().toISOString(),
    customer: user || { name: 'Guest Shopper', email: 'guest@zarabeauty.local' },
    items: cart,
    summary: {
      subtotal,
      discount,
      shipping,
      total,
      couponCode,
    },
    paymentMethod,
    address,
    status: 'confirmed',
    eta: '3-5 business days',
  }
}
