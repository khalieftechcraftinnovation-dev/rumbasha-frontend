// Response leaderboard backend -> baris tampilan. Bentuk response diambil dari deskripsi Postman:
//   Daily Quiz : { month, entries[{ rank, student, education_level, grade, points, duration_seconds,
//                  quiz_count }], me }  + meta (paging)
//   1 quiz     : { quiz, entries[{ rank, student, points, duration_seconds, score, prize_coins }], me }
// `me` = posisi siswa yang login (bentuk persisnya belum ada contohnya, jadi dibaca longgar).
import dayjs from 'dayjs'

import { avatarOf } from '@/shared/student/profile'
import { storagePath } from '@/utils/url'

export const TIERS = [
  { from: 4, to: 6, range: '4–6', name: 'Nyaris podium' },
  { from: 7, to: 9, range: '7–9', name: 'Papan atas' },
  { from: 10, to: Infinity, range: '10+', name: 'Terus mendaki' }
]

export const PER_PAGE = 50

const nameOf = (x) => (x && typeof x === 'object' ? x.name : x)

/** "Bulan ini" + 5 bulan sebelumnya, untuk filter periode Daily Quiz. */
export const monthOptions = (now = dayjs()) => [
  ['', 'Bulan ini'],
  ...[1, 2, 3, 4, 5].map((i) => {
    const d = now.subtract(i, 'month')
    return [d.format('YYYY-MM'), d.format('MMMM YYYY')]
  })
]

/** Nilai (`score`) hanya info tambahan; null bila backend tidak mengirimnya. */
const nilaiOf = (x) => (x?.score == null ? null : Number(x.score))

/** Daftar entry -> baris untuk podium dan daftar. `myId` = id siswa yang login. */
export function toRows(entries, myId) {
  return (entries ?? []).map((e) => {
    const sub =
      e.grade || e.quiz_count != null
        ? [nameOf(e.grade), e.quiz_count != null && `${e.quiz_count} quiz`]
            .filter(Boolean)
            .join(' · ')
        : ''
    return {
      id: e.student?.id ?? `rank-${e.rank}`,
      place: e.rank,
      name: e.student?.name ?? '—',
      school: sub,
      avatar: avatarOf(e.student?.id ?? e.rank),
      photo: storagePath(e.student?.avatar_url ?? e.student?.photo_url),
      score: Number(e.points) || 0,
      nilai: nilaiOf(e),
      mine: Boolean(myId) && e.student?.id === myId
    }
  })
}

/** Posisi siswa sendiri: dari `me` bila ada, kalau tidak dari barisnya di daftar. */
export function toMe(me, rows) {
  const row = rows.find((r) => r.mine)
  const place = me?.rank ?? row?.place ?? null
  const score = me?.points ?? row?.score ?? 0
  return { place, score: Number(score) || 0, nilai: nilaiOf(me) ?? row?.nilai ?? null }
}

export const tierOf = (place) =>
  place == null ? undefined : TIERS.find((t) => place >= t.from && place <= t.to)

/** Podium: peringkat 2, 1, 3 (urutan tampil). Peringkat kembar bisa membuat satu kolom kosong. */
export const podiumOf = (rows) =>
  [2, 1, 3].map((n) => rows.find((r) => r.place === n)).filter(Boolean)
