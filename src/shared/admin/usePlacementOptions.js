// Pilihan penempatan soal dari backend: jenjang > kelas > mapel > bidang studi > bab > subbab > topik.
// Tiap level baru dimuat setelah level induknya dipilih (dropdownService.get(type, params)).
import useFetch from '@/hooks/useFetch'
import { dropdownService } from '@/services'
import { toOptions } from '@/shared/admin/apiHelpers'

/** Urutan hierarki penempatan: mengubah satu level mengosongkan level di bawahnya. */
export const PLACEMENT = [
  'education_level_id',
  'grade_id',
  'subject_id',
  'subject_field_id',
  'chapter_id',
  'subchapter_id',
  'topic_id'
]

export function useLevel(type, params, enabled) {
  const { data, loading, error } = useFetch(
    () => (enabled ? dropdownService.get(type, params) : Promise.resolve([])),
    [type, JSON.stringify(params), enabled]
  )
  return { options: toOptions(data), loading, error }
}

/** Level yang disimpan pada gambar: backend hanya mengenal mapel ke bawah (tanpa jenjang & kelas). */
export const IMAGE_PLACEMENT = PLACEMENT.slice(2)

/**
 * p: nilai placement sekarang ({ education_level_id, grade_id, … }).
 * withGrade=false: mulai dari mapel tanpa jenjang/kelas (dipakai gambar); grade_id opsional di backend.
 */
export default function usePlacementOptions(p = {}, { withGrade = true } = {}) {
  const levels = {
    education_level_id: useLevel('education_level', {}, withGrade),
    grade_id: useLevel(
      'grade',
      { education_level_id: p.education_level_id },
      withGrade && Boolean(p.education_level_id)
    ),
    subject_id: useLevel(
      'subject',
      withGrade ? { education_level_id: p.education_level_id, grade_id: p.grade_id } : {},
      withGrade ? Boolean(p.grade_id) : true
    ),
    subject_field_id: useLevel(
      'subject_field',
      { subject_id: p.subject_id, grade_id: p.grade_id },
      Boolean(p.subject_id)
    ),
    chapter_id: useLevel(
      'chapter',
      { subject_field_id: p.subject_field_id },
      Boolean(p.subject_field_id)
    ),
    subchapter_id: useLevel('subchapter', { chapter_id: p.chapter_id }, Boolean(p.chapter_id)),
    topic_id: useLevel('topic', { subchapter_id: p.subchapter_id }, Boolean(p.subchapter_id))
  }
  const error = Object.values(levels).find((l) => l.error)?.error
  return { levels, error }
}
