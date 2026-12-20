// Response GET /quiz-reports/overview -> data untuk kartu ringkasan dan dua grafik.
// Bentuk response diambil dari deskripsi Postman (belum ada contoh response asli).
import dayjs from 'dayjs'

import { nm, num } from './constants'

const day = (iso) => dayjs(String(iso).slice(0, 10))

/** period {date_from, date_to} -> "10 Sep 2026 – 9 Nov 2026". */
export const periodText = (period) =>
  period?.date_from && period?.date_to
    ? `${day(period.date_from).format('D MMM YYYY')} – ${day(period.date_to).format('D MMM YYYY')}`
    : ''

// Titik tren per jenjang bisa berupa angka atau objek {average}; minggu kosong = null.
const point = (p) => {
  const v = typeof p === 'object' && p !== null ? p.average : p
  return v === undefined ? null : v
}

export function toOverview(data) {
  const c = data?.cards ?? {}
  const sessions = c.sessions ?? {}
  const average = c.average_score ?? {}
  const onTime = c.on_time
  const wrong = c.frequently_wrong ?? {}

  const cards = [
    {
      label: 'Sesi dikerjakan',
      value: num(sessions.total, 0),
      title:
        sessions.distinct_quizzes == null
          ? `${num(sessions.students, 0)} siswa`
          : `${num(sessions.distinct_quizzes, 0)} quiz berbeda · ${num(sessions.students, 0)} siswa`,
      sub: 'Pada periode laporan'
    },
    {
      label: 'Rata-rata nilai',
      value: num(average.overall),
      title:
        (average.by_level ?? [])
          .map((l) => `${nm(l.education_level)} ${num(l.average)}`)
          .join(' · ') || '—',
      sub: 'Semua kelas'
    },
    onTime
      ? {
          label: 'Selesai tepat waktu',
          value: `${num(onTime.percent, 0)}%`,
          title: `${num(onTime.timed_out, 0)} kehabisan waktu`,
          sub: 'Dikumpulkan sebelum timer habis'
        }
      : {
          label: 'Selesai tepat waktu',
          value: '—',
          title: 'Tanpa timer',
          sub: 'Daily Quiz tidak memakai timer'
        },
    {
      label: 'Soal sering salah',
      value: num(wrong.count, 0),
      title: wrong.top_chapter?.name ? `Terbanyak: ${wrong.top_chapter.name}` : 'Belum ada',
      sub: `Salah oleh lebih dari ${wrong.threshold_percent ?? '—'}% siswa`
    }
  ]

  const weeks = data?.trend?.weeks ?? []
  const series = (data?.trend?.series ?? []).map((s) => ({
    name: nm(s.education_level),
    values: (s.points ?? []).map(point)
  }))
  const line = {
    labels: weeks.map((w) => day(w.week_start).format('D MMM')),
    max: 100,
    series: series.length ? series : [{ name: 'Semua', values: weeks.map((w) => point(w.average)) }]
  }

  const distribution = data?.distribution ?? []
  const highlight = distribution.findIndex((b) => b.highlighted)
  const column = {
    data: distribution.map((b) => ({ label: b.label, value: b.count ?? 0 })),
    highlight: highlight < 0 ? undefined : highlight
  }

  return { cards, line, column, hasTrend: weeks.length > 0, hasColumn: distribution.length > 0 }
}
