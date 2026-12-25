// Filter hirarki dari backend: jenjang > kelas > mapel > bidang > bab > subbab > topik.
// Nilai di URL berupa id; pilihan tiap level dimuat setelah level induknya dipilih.
import { useQuery } from '@/shared/ui'

import usePlacementOptions, { PLACEMENT } from '../usePlacementOptions'
import { HierarchyChips } from './DataHierarchyBar'

const LEVELS = [
  { key: 'jenjang', label: 'Jenjang', all: 'Semua jenjang' },
  { key: 'kelas', label: 'Kelas', all: 'Semua kelas' },
  { key: 'mapel', label: 'Mapel', all: 'Semua mapel' },
  { key: 'bidang', label: 'Bidang materi', all: 'Semua bidang materi' },
  { key: 'bab', label: 'Bab', all: 'Semua bab' },
  { key: 'subbab', label: 'Subbab', all: 'Semua subbab' },
  { key: 'topik', label: 'Topik', all: 'Semua topik' }
]

/** Parameter URL -> parameter backend (education_level_id, grade_id, …) untuk satu halaman daftar. */
export const placementParams = (q) =>
  Object.fromEntries(LEVELS.map((lv, i) => [PLACEMENT[i], q.get(lv.key) || undefined]))

/** Mulai dari mapel tanpa jenjang/kelas: sesuai data gambar di backend. */
const IMAGE_START = 2

export default function DataPlacementBar({ depth = LEVELS.length, imageLevels = false }) {
  const q = useQuery()
  const from = imageLevels ? IMAGE_START : 0
  const { levels } = usePlacementOptions(placementParams(q), { withGrade: !imageLevels })
  const shown = LEVELS.map((lv, i) => ({
    ...lv,
    options: levels[PLACEMENT[i]].options,
    enabled: i === from || Boolean(q.get(LEVELS[i - 1]?.key))
  })).slice(from, depth)
  return <HierarchyChips levels={shown} />
}
