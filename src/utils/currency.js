const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

export function toInrBaseAmount(amount) {
  return Math.round((Number(amount) || 0) * 100)
}

export function formatINR(amount) {
  return inrFormatter.format(toInrBaseAmount(amount))
}
