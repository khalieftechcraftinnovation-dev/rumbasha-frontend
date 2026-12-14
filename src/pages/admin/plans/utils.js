export const rupiah = (n) => `Rp${Number(n).toLocaleString('id-ID')}`

export const toPlan = (data, base = {}) => ({
  ...base,
  ...data,
  price: Number(data.price) || 0,
  priceOriginal: data.priceOriginal ? Number(data.priceOriginal) : null,
  durationDays: Number(data.durationDays) || 0,
  coin: Number(data.coin) || 0,
  features: String(data.features ?? '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
})
