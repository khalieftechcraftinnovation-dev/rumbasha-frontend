// Pilihan penempatan di form: jenjang > kelas > mapel > bidang > bab > subbab > topik, dari backend.
// Nilai disimpan di field `placement` ({ education_level_id, grade_id, … }). Form pemanggil memanggil
// clearPlacementBelow dari onValuesChange supaya mengubah satu level mengosongkan level di bawahnya.
import { FieldGrid, FSelect, useWatch } from '@/components/form'

import usePlacementOptions, { IMAGE_PLACEMENT, PLACEMENT } from '../usePlacementOptions'

const LABELS = {
  education_level_id: 'Jenjang',
  grade_id: 'Kelas',
  subject_id: 'Mata pelajaran',
  subject_field_id: 'Bidang studi',
  chapter_id: 'Bab',
  subchapter_id: 'Subbab',
  topic_id: 'Topik'
}

/** Detail dari backend (placement berisi {id, name} per level) -> { education_level_id: id, … }. */
export const placementIds = (placement) =>
  Object.fromEntries(
    PLACEMENT.map((key) => [
      key,
      placement?.[key.replace(/_id$/, '')]?.id ?? placement?.[key] ?? undefined
    ])
  )

/** Panggil dari onValuesChange(changed) milik Form. */
export function clearPlacementBelow(form, changed) {
  const level = PLACEMENT.find((k) => changed.placement && k in changed.placement)
  if (level)
    PLACEMENT.slice(PLACEMENT.indexOf(level) + 1).forEach((k) =>
      form.setFieldValue(['placement', k], undefined)
    )
}

/**
 * required: jumlah level teratas yang wajib diisi; sisanya opsional.
 * imageLevels: hanya mapel ke bawah, sesuai data gambar di backend (tanpa jenjang dan kelas).
 */
export default function PlacementFields({ form, required = 5, imageLevels = false }) {
  const placement = useWatch('placement', form) ?? {}
  const { levels, error } = usePlacementOptions(placement, { withGrade: !imageLevels })
  const keys = imageLevels ? IMAGE_PLACEMENT : PLACEMENT
  return (
    <>
      {error && <p role="alert">Gagal memuat pilihan penempatan.</p>}
      <FieldGrid>
        {keys.map((key, i) => {
          const level = levels[key]
          const optional = i >= required
          return (
            <FSelect
              key={key}
              name={['placement', key]}
              label={LABELS[key]}
              options={level.options}
              loading={level.loading}
              disabled={i > 0 && !placement[keys[i - 1]]}
              allowClear={optional}
              rules={optional ? [] : [{ required: true, message: `${LABELS[key]} wajib diisi` }]}
            />
          )
        })}
      </FieldGrid>
    </>
  )
}
