import { PERIODS } from './constants'

export const rupiah = (n) => `Rp${Number(n).toLocaleString('id-ID')}`

/** "Rp120.000 / bln · Rp650.000 / semester" dari harga yang dijual (null = tidak dijual). */
export const priceText = (plan) => {
  if (plan.kind === 'coin') return rupiah(plan.price)
  const parts = PERIODS.filter(([key]) => plan.prices?.[key] != null).map(
    ([key, unit]) => `${rupiah(plan.prices[key])} / ${unit}`
  )
  return parts.join(' · ') || '—'
}

/** Ringkasan isi paket untuk tabel. */
export const contentText = (plan) =>
  plan.kind === 'coin'
    ? `${Number(plan.coin_amount).toLocaleString('id-ID')} coin`
    : (plan.feature_labels ?? []).join(', ') || '—'
