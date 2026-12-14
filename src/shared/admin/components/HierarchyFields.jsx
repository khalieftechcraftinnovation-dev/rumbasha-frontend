import styled from 'styled-components'

import { CURRICULUM, MAPEL } from '@/shared/curriculum'
import { Field, Input, Select } from '@/shared/ui'
import { up } from '@/styles/theme'

const TOPICS = [
  'Pengantar',
  'Pengertian',
  'Contoh soal',
  'Langkah penyelesaian',
  'Latihan mandiri',
  'Rangkuman'
]

const Wrapper = styled.div`
  display: grid;
  gap: 16px;

  ${up.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    .span-full {
      grid-column: span 2 / span 2;
    }
  }
`

/** Select/Input berjenjang jenjang > kelas > mapel > bidang > bab (> subbab, topik). */
export default function HierarchyFields({ value, onChange, deep }) {
  const bidangs = CURRICULUM[value.subject] ?? []
  const babs = bidangs.find((b) => b.name === value.bidang)?.bab ?? []
  const subbabs = babs.find((b) => b.name === value.bab)?.pdfs.map(([name]) => name) ?? []
  const grades = value.jenjang === 'SD' ? [1, 2, 3, 4, 5, 6] : [7, 8, 9]
  const set = (patch) => onChange({ ...value, ...patch })
  return (
    <Wrapper>
      <Field label="Jenjang" htmlFor="jenjang">
        <Select
          value={value.jenjang}
          onChange={(e) => set({ jenjang: e.target.value, grade: e.target.value === 'SD' ? 1 : 7 })}
          options={['SD', 'SMP']}
        />
      </Field>
      <Field label="Kelas" htmlFor="grade">
        <Select
          value={value.grade}
          onChange={(e) => set({ grade: Number(e.target.value) })}
          options={grades.map((g) => ({ value: g, label: `Kelas ${g}` }))}
        />
      </Field>
      <Field label="Mapel" htmlFor="subject">
        <Select
          value={value.subject}
          onChange={(e) => {
            const first = CURRICULUM[e.target.value][0]
            set({ subject: e.target.value, bidang: first.name, bab: first.bab[0].name, subbab: '' })
          }}
          options={MAPEL}
        />
      </Field>
      <Field label="Bidang materi" htmlFor="bidang">
        <Select
          value={value.bidang}
          onChange={(e) =>
            set({
              bidang: e.target.value,
              bab: bidangs.find((b) => b.name === e.target.value)?.bab[0].name ?? '',
              subbab: ''
            })
          }
          options={bidangs.map((b) => b.name)}
        />
      </Field>
      <Field
        label="Bab"
        htmlFor="bab"
        hint="Pilih dari daftar atau ketik bab baru."
        className={deep ? undefined : 'span-full'}
      >
        <Input
          id="bab"
          list="bab-list"
          value={value.bab}
          onChange={(e) => set({ bab: e.target.value, subbab: '' })}
          required
        />
        <datalist id="bab-list">
          {babs.map((b) => (
            <option key={b.name} value={b.name} />
          ))}
        </datalist>
      </Field>
      {deep && (
        <>
          <Field label="Subbab" htmlFor="subbab" hint="Opsional.">
            <Input
              id="subbab"
              list="subbab-list"
              value={value.subbab ?? ''}
              onChange={(e) => set({ subbab: e.target.value })}
              placeholder={subbabs[0] ?? 'Nama subbab'}
            />
            <datalist id="subbab-list">
              {subbabs.map((s) => (
                <option key={s} value={s} />
              ))}
            </datalist>
          </Field>
          <Field label="Topik" htmlFor="topik" hint="Opsional.">
            <Select
              value={value.topik ?? ''}
              onChange={(e) => set({ topik: e.target.value })}
              placeholder="Semua topik"
              options={TOPICS}
            />
          </Field>
        </>
      )}
    </Wrapper>
  )
}
