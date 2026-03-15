export function getDeliveryStatus(createdAt) {
  const diffMs = Date.now() - new Date(createdAt).getTime()
  const hours = diffMs / (1000 * 60 * 60)

  if (hours < 1) return 'confirmed'
  if (hours < 8) return 'packed'
  if (hours < 36) return 'shipped'
  if (hours < 72) return 'out-for-delivery'
  return 'delivered'
}

export const DELIVERY_STEPS = [
  { key: 'confirmed', label: 'Order Confirmed' },
  { key: 'packed', label: 'Packed' },
  { key: 'shipped', label: 'Shipped' },
  { key: 'out-for-delivery', label: 'Out for Delivery' },
  { key: 'delivered', label: 'Delivered' },
]
