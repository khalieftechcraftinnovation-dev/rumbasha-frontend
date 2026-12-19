// Profil siswa yang sedang login, diambil dari GET /student/profile dan dibagikan ke seluruh
// area siswa lewat satu provider (dipasang di StudentLayout). Menggantikan data contoh `sUser`.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

import { studentProfileService } from '@/services'

const ProfileContext = createContext(null)

/** Backend tidak menyimpan avatar bawaan, jadi gambarnya diturunkan dari id supaya tetap sama. */
const avatarOf = (id) => [...String(id)].reduce((sum, c) => sum + c.charCodeAt(0), 0) % 16

const dateOnly = (iso) => (iso ? String(iso).slice(0, 10) : null)

/**
 * Backend mengirim avatar_url dengan host internal (http://IP:8080/storage/...) yang tidak bisa
 * dibuka dari browser dan diblokir sebagai mixed content di situs https. Ambil path /storage-nya
 * saja; dilayani same-origin lewat proxy (vite.config.js dan vercel.json).
 */
const storagePath = (url) => {
  if (!url) return null
  try {
    const { pathname, search } = new URL(url, window.location.origin)
    return pathname.startsWith('/storage/') ? pathname + search : url
  } catch {
    return url
  }
}

/** Backend memberi "Kelas 4"; tampilan lama memakai angkanya saja. */
const gradeNumber = (name) => {
  const n = String(name ?? '').match(/\d+/)
  return n ? Number(n[0]) : (name ?? '')
}

/**
 * Bentuk response backend -> bentuk yang dipakai tampilan.
 * Response: { profile, access, coin_balance, stats }. Nama field data diri mengikuti data user
 * di menu admin (grade, education_level, school_origin, target_school).
 */
export function toUser(raw) {
  const p = raw?.profile ?? {}
  const access = raw?.access ?? {}
  const stats = raw?.stats ?? {}
  const rank = stats.daily_quiz_rank
  return {
    ready: Boolean(raw),
    id: p.id,
    username: p.username ?? '',
    name: p.name ?? p.real_name ?? '',
    email: p.email ?? '',
    phone: p.phone ?? '',
    dateOfBirth: dateOnly(p.date_of_birth) ?? '',
    jenjang: p.education_level?.name ?? access.education_level?.name ?? '',
    grade: gradeNumber(p.grade?.name),
    school: p.school_origin ?? '',
    target: p.target_school ?? '',
    photo: storagePath(p.avatar_url),
    // Backend hanya menyimpan foto; gambar bawaan diturunkan dari id agar tetap sama
    avatar: avatarOf(p.id ?? p.username ?? ''),
    parentPhoneMasked: p.parent_phone_masked ?? '',
    editable: p.editable_fields ?? [],
    package: access.plan?.name ?? '',
    planUntil: dateOnly(access.end_date),
    daysLeft: access.days_left ?? null,
    features: access.features ?? {},
    coin: raw?.coin_balance ?? 0,
    stats: {
      rank: rank?.rank ?? null,
      rankTotal: rank?.total ?? null,
      pointsThisMonth: stats.points_this_month ?? 0,
      totalPoints: stats.total_points ?? 0,
      quizzesThisMonth: stats.quizzes_this_month ?? 0
    }
  }
}

export function StudentProfileProvider({ children }) {
  const [state, setState] = useState({ raw: null, loading: true, error: null })
  const mounted = useRef(true)

  /** `silent`: muat ulang di belakang layar tanpa mengosongkan tampilan (setelah simpan). */
  const load = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setState((s) => ({ ...s, loading: true, error: null }))
    try {
      const raw = await studentProfileService.get()
      if (mounted.current) setState({ raw, loading: false, error: null })
    } catch (error) {
      if (mounted.current) setState((s) => ({ ...s, loading: false, error }))
    }
  }, [])

  useEffect(() => {
    mounted.current = true
    load()
    return () => {
      mounted.current = false
    }
  }, [load])

  const user = useMemo(() => toUser(state.raw), [state.raw])
  const value = useMemo(
    () => ({ user, loading: state.loading, error: state.error, reload: load }),
    [user, state.loading, state.error, load]
  )
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
}

/** { user, loading, error, reload }. Sebelum data tiba, `user` berisi nilai kosong (ready: false). */
export function useStudentProfile() {
  const ctx = useContext(ProfileContext)
  if (!ctx) throw new Error('useStudentProfile must be used inside <StudentProfileProvider>')
  return ctx
}

export const useStudent = () => useStudentProfile().user
