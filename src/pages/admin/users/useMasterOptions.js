// Pilihan cabang, jenjang, dan kelas dari backend untuk filter dan form user.
import useFetch from '@/hooks/useFetch'
import { branchService, dropdownService } from '@/services'

const toOptions = (rows) => (rows ?? []).map((r) => ({ value: r.value ?? r.id, label: r.name }))

export function useBranchOptions() {
  const { data, error } = useFetch(() => branchService.list(), [])
  return { options: toOptions(data), error }
}

export function useLevelOptions() {
  const { data, error } = useFetch(() => dropdownService.get('education_level'), [])
  return { options: toOptions(data), error }
}

/** Kelas milik satu jenjang; kosong selama jenjang belum dipilih. */
export function useGradeOptions(levelId) {
  const { data, loading, error } = useFetch(async () => {
    const rows = levelId ? await dropdownService.get('grade', { education_level_id: levelId }) : []
    return { levelId, rows }
  }, [levelId])
  // Kelas dari jenjang sebelumnya (data lama selama memuat) tidak boleh tampil
  // (cek `data` dulu: saat jenjang belum dipilih, undefined === undefined)
  const fresh = data && data.levelId === levelId
  return { options: toOptions(fresh ? data.rows : null), loading, error }
}

/** Kelas dari semua jenjang, untuk filter daftar. */
export function useAllGradeOptions() {
  const { data } = useFetch(async () => {
    const levels = await dropdownService.get('education_level')
    const grades = await Promise.all(
      levels.map((l) => dropdownService.get('grade', { education_level_id: l.value }))
    )
    return grades.flat()
  }, [])
  return toOptions(data)
}
