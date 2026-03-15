export function getInventoryMeta(stock) {
  if (stock <= 0) {
    return {
      tone: 'out',
      label: 'Out of stock',
      restockEta: 'Expected restock in 5-7 days',
    }
  }

  if (stock <= 5) {
    return {
      tone: 'critical',
      label: `Only ${stock} left`,
      restockEta: 'Restock expected in 3 days',
    }
  }

  if (stock <= 15) {
    return {
      tone: 'low',
      label: `Low stock: ${stock} remaining`,
      restockEta: 'Restock expected next week',
    }
  }

  return {
    tone: 'ok',
    label: 'In stock',
    restockEta: '',
  }
}
