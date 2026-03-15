const RETURN_WINDOW_DAYS = 15

export function getReturnByDate(createdAt) {
  const date = new Date(createdAt)
  date.setDate(date.getDate() + RETURN_WINDOW_DAYS)
  return date
}

export function isReturnEligible(createdAt) {
  return Date.now() <= getReturnByDate(createdAt).getTime()
}

export function createIssueReport({ product, input, user }) {
  return {
    id: Date.now(),
    productId: product.id,
    productName: product.name,
    productImage: product.images?.[0] || '',
    issueType: input.issueType,
    details: input.details.trim(),
    proofImage: input.proofImage || '',
    email: input.email.trim() || user?.email || '',
    status: 'Open',
    createdAt: new Date().toISOString(),
  }
}

export function createReturnRequest({ order, item, input, user }) {
  return {
    id: Date.now(),
    orderId: order.id,
    productId: item.id,
    productName: item.name,
    productImage: item.images?.[0] || '',
    quantity: item.quantity,
    orderCreatedAt: order.createdAt,
    eligibleUntil: getReturnByDate(order.createdAt).toISOString(),
    reason: input.reason,
    comment: input.comment.trim(),
    proofImage: input.proofImage || '',
    refundMethod: input.refundMethod,
    pickupPreference: input.pickupPreference,
    email: input.email.trim() || user?.email || '',
    status: 'Requested',
    createdAt: new Date().toISOString(),
  }
}
