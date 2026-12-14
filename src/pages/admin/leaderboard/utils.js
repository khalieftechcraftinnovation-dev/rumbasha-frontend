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
