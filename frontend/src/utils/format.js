export function formatPrice(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

export function imageUrl(path) {
  if (!path) return '/images/demo-round-pet-jar.jpg'
  if (path.startsWith('http')) return path
  return path
}

export function imageIdFromPath(path) {
  return String(path || '').split('/').pop()
}
