export const BOARDS = [
  ['daily', 'Daily Quiz'],
  ['ujikom', 'Uji Kom'],
  ['tryout', 'Tryout'],
  ['rumath', 'RUMATH']
]

// Definisi field dari situs asli; bila berupa referensi, pakai susunan standar.
export function ruleFields(create) {
  const found = create.map((c) => c.fields).find(Array.isArray)
  return (
    found ?? [
      { name: 'periode', label: 'Periode' },
      { name: 'reset', label: 'Reset' },
      { name: 'poin', label: 'Poin', wide: true },
      { name: 'hadiah', label: 'Hadiah', wide: true },
      { name: 'top', label: 'Jumlah tampil di aplikasi', type: 'number' }
    ]
  )
}

/** Total waktu pengerjaan: "2j 05m" untuk satu jam ke atas, selain itu "12m 30d". */
export const durationText = (seconds) => {
  const total = Math.max(0, Math.round(Number(seconds) || 0))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  return h
    ? `${h}j ${String(m).padStart(2, '0')}m`
    : `${m}m ${String(total % 60).padStart(2, '0')}d`
}

export const rupiahCoin = (n) => `${Number(n ?? 0).toLocaleString('id-ID')} coin`
