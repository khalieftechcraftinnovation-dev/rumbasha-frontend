/** Ambil nilai pertama yang ada dari beberapa kemungkinan path ("a.b.c"). */
export function pick(obj, ...paths) {
  for (const path of paths) {
    const value = path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj)
    if (value !== undefined && value !== null) return value
  }
  return undefined
}

/**
 * Response daily-quiz-trend -> props LineChart { labels, max, series: [{ name, values }] }.
 * Menerima { labels, series } langsung atau daftar bucket { label|date, sd, smp }.
 */
export function toChart(data) {
  if (!data) return null
  if (Array.isArray(data.labels) && Array.isArray(data.series)) return { max: 100, ...data }
  const buckets = Array.isArray(data) ? data : (data.buckets ?? data.points ?? data.data)
  if (!Array.isArray(buckets) || !buckets.length) return null
  const value = (b, name) => {
    const v = pick(
      b,
      name.toLowerCase(),
      name,
      `${name.toLowerCase()}_average`,
      `${name.toLowerCase()}_avg`
    )
    return v == null ? null : Number(v)
  }
  return {
    max: 100,
    labels: buckets.map((b) => String(b.label ?? b.date ?? b.week ?? b.period ?? '')),
    series: ['SD', 'SMP'].map((name) => ({ name, values: buckets.map((b) => value(b, name)) }))
  }
}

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
