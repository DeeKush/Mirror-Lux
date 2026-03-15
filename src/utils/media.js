export const BEAUTY_FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0%" stop-color="%23fde8ef"/><stop offset="100%" stop-color="%23f5e6d8"/></linearGradient></defs><rect width="1200" height="900" fill="url(%23g)"/><circle cx="600" cy="360" r="120" fill="%23e07a95" opacity="0.18"/><rect x="350" y="520" width="500" height="28" rx="14" fill="%23d4a898" opacity="0.55"/><rect x="430" y="575" width="340" height="22" rx="11" fill="%23c9a84c" opacity="0.45"/><text x="600" y="700" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" fill="%23777777">ZaraBeauty</text></svg>'

export function applyImageFallback(event, backupSrc) {
  const img = event.currentTarget

  if (backupSrc && img.dataset.backupApplied !== '1') {
    img.dataset.backupApplied = '1'
    img.src = backupSrc
    return
  }

  img.onerror = null
  img.src = BEAUTY_FALLBACK_IMAGE
}
