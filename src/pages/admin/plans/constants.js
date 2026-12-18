// Dua jenis paket, dua endpoint: langganan (/subscription-plans) dan coin (/coin-packages).
export const KINDS = {
  langganan: { label: 'Langganan' },
  coin: { label: 'Coin' }
}

/** Akses yang dibuka paket langganan (field `features` di backend). */
export const FEATURES = [
  { value: 'module', label: 'Modul' },
  { value: 'daily_quiz', label: 'Daily Quiz' },
  { value: 'uji_kom', label: 'Uji Kom' },
  { value: 'tryout', label: 'Tryout' },
  { value: 'rumath', label: 'RUMATH' }
]

export const MAX_HIGHLIGHTS = 20

export const PERIODS = [
  ['monthly', 'bln'],
  ['semester', 'semester'],
  ['yearly', 'thn']
]
