export function createReview({ productId, reviewInput, user, orders }) {
  return {
    id: Date.now(),
    productId,
    name: user?.name || reviewInput.name || 'Beauty Lover',
    rating: reviewInput.rating,
    title: reviewInput.title,
    comment: reviewInput.comment,
    skinType: reviewInput.skinType || 'Normal',
    photo: reviewInput.photo || '',
    createdAt: new Date().toISOString(),
    verifiedBuyer: orders.some((order) => order.items.some((item) => item.id === productId)),
  }
}

export function getReviewStats(product, customReviews) {
  const baseCount = Number(product.reviews) || 0
  const baseRating = Number(product.rating) || 0

  if (!customReviews.length) {
    return { rating: baseRating, reviews: baseCount }
  }

  const customTotal = customReviews.reduce((sum, item) => sum + (Number(item.rating) || 0), 0)
  const combinedReviews = baseCount + customReviews.length
  const combinedRating = ((baseRating * baseCount) + customTotal) / combinedReviews

  return { rating: combinedRating, reviews: combinedReviews }
}
