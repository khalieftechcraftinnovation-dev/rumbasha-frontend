export const PRIORITY = {
  Tinggi: 'is-high',
  Sedang: 'is-medium',
  Rendah: 'is-low'
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

export function dueText(due) {
  const [d, m, y] = due.split(' ')
  const date = new Date(+y, MONTHS.indexOf(m), +d)
  const days = Math.floor((new Date().setHours(0, 0, 0, 0) - date) / 864e5)
  return days > 0 ? `lewat ${days} hari` : days === 0 ? 'hari ini' : `${-days} hari lagi`
}

export const ACTIVITIES = [
  ['memperbarui task #2', '17 Nov'],
  ['memperbarui task #1', '17 Nov'],
  ['memperbarui task #4', '17 Nov'],
  ['memperbarui task #2', '17 Nov'],
  ['memperbarui task #1', '15 Nov']
]

export const greeting = () => {
  const h = new Date().getHours()
  return h < 11
    ? 'Selamat pagi'
    : h < 15
      ? 'Selamat siang'
      : h < 18
        ? 'Selamat sore'
        : 'Selamat malam'
}
