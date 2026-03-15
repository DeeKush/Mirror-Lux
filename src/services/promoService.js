export const PROMOS = {
  ZARA10: {
    code: 'ZARA10',
    type: 'percent',
    value: 10,
    minSubtotal: 20,
    oneTime: true,
    expiresAt: '2028-12-31',
  },
  GLOW15: {
    code: 'GLOW15',
    type: 'percent',
    value: 15,
    minSubtotal: 45,
    oneTime: true,
    expiresAt: '2028-12-31',
  },
  FREESHIP: {
    code: 'FREESHIP',
    type: 'shipping',
    value: 100,
    minSubtotal: 30,
    oneTime: false,
    expiresAt: '2028-12-31',
  },
}

function getPromoMap(customPromos = []) {
  const mappedCustom = customPromos.reduce((acc, promo) => {
    if (promo?.code) acc[promo.code.toUpperCase()] = promo
    return acc
  }, {})
  return { ...PROMOS, ...mappedCustom }
}

function isPromoExpired(expiresAt) {
  if (!expiresAt) return false

  const dateOnlyPattern = /^\d{4}-\d{2}-\d{2}$/
  const expiryDate = dateOnlyPattern.test(expiresAt)
    ? new Date(`${expiresAt}T23:59:59.999`)
    : new Date(expiresAt)

  if (Number.isNaN(expiryDate.getTime())) return false
  return expiryDate.getTime() < Date.now()
}

export function calcDiscount(subtotal, shipping, couponCode, customPromos = []) {
  const promoMap = getPromoMap(customPromos)
  const normalized = (couponCode || '').trim().toUpperCase()
  const promo = promoMap[normalized]
  if (!promo) return { discount: 0, shippingDiscount: 0 }

  if (promo.type === 'percent') {
    return { discount: subtotal * (promo.value / 100), shippingDiscount: 0 }
  }

  return { discount: 0, shippingDiscount: shipping }
}

export function validateCoupon(code, { subtotal = 0, usedCoupons = [], customPromos = [] } = {}) {
  const promoMap = getPromoMap(customPromos)
  const normalized = code.trim().toUpperCase()

  if (!normalized) {
    return { valid: false, normalized, message: 'Enter a promo code' }
  }

  const promo = promoMap[normalized]

  if (!promo) {
    return { valid: false, normalized, message: 'Invalid coupon code' }
  }

  if (isPromoExpired(promo.expiresAt)) {
    return { valid: false, normalized, message: 'Coupon has expired' }
  }

  if (promo.minSubtotal && subtotal < promo.minSubtotal) {
    return {
      valid: false,
      normalized,
      message: `Minimum order ${promo.minSubtotal} required for ${normalized}`,
    }
  }

  if (promo.oneTime && usedCoupons.includes(normalized)) {
    return { valid: false, normalized, message: 'This coupon is already used' }
  }

  return { valid: true, normalized, message: `Coupon ${normalized} applied successfully` }
}

export function suggestBestCoupon({ subtotal, shipping, usedCoupons = [], customPromos = [] }) {
  const promoMap = getPromoMap(customPromos)
  let best = { code: '', savings: 0 }

  Object.values(promoMap).forEach((promo) => {
    const code = promo.code.toUpperCase()
    const validation = validateCoupon(code, { subtotal, usedCoupons, customPromos })
    if (!validation.valid) return

    const { discount, shippingDiscount } = calcDiscount(subtotal, shipping, code, customPromos)
    const savings = discount + shippingDiscount
    if (savings > best.savings) {
      best = { code, savings }
    }
  })

  return best
}
