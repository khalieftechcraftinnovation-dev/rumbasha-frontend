export const dateLabel = (iso) =>
  new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

export function parseLabel(label) {
  const [d, m, y] = String(label).split(' ')
  const i = MONTHS.indexOf(m)
  return i < 0 ? null : new Date(+y, i, +d)
}
