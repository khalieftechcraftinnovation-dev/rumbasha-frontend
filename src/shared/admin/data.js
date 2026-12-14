// Data awal panel admin (diambil dari situs asli) + konfigurasi form/filter tiap halaman.
import raw from '@/shared/data/admin.json'
import { seed } from '@/shared/store'

const { pages, bank, packages, ...collections } = raw

// Paket: nilai form asli (harga angka, fitur, dst.) + jumlah pengguna dari tabel.
const planList = (pages['/admin/plans']?.EditRow ?? []).map(({ values }) => ({
  ...values,
  features: values.features ?? [],
  users: collections.plans.find((p) => p.name === values.name)?.users ?? ''
}))
// Aturan tiap papan peringkat (nilai form "Edit").
const leaderboardRules = (pages['/admin/leaderboard']?.CreateButton ?? []).map(
  ({ title, values }) => ({ title, values })
)
const landing = {
  initial: pages['/admin/landing-page'].LandingEditor[0].initial,
  hero: pages['/admin/landing-page'].LandingEditor[0].hero
}
seed({ ...collections, planList, bank, leaderboardRules, landing })

export const PAGES = pages
export const BANK = bank
export const PACKAGES = packages

/** Props komponen asli pada sebuah halaman, mis. prop('/admin/plans', 'Toolbar'). */
export const prop = (page, component, index = 0) => pages[page]?.[component]?.[index]
