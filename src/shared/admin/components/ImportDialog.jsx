// Import massal. Situs asli membaca .xlsx; tanpa dependensi tambahan, di sini memakai CSV (bisa dibuka/disimpan dari Excel).
import { useState } from 'react'
import styled from 'styled-components'

import { downloadCsv } from '@/shared/admin/common'
import * as db from '@/shared/store'
import { Button, Dialog, Icon, Segment } from '@/shared/ui'

const TypeTabs = styled(Segment)`
  margin-bottom: 16px;
`

const Notes = styled.ul`
  margin-bottom: 16px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  color: ${({ theme }) => theme.colors.subtle};
  & > :not(:last-child) {
    margin-bottom: 4px;
  }
`

const Actions = styled.div`
  gap: 8px;
  display: flex;
  flex-wrap: wrap;
  .upload {
    border-radius: 20px;
    gap: 8px;
    padding-inline: 18px;
    height: 40px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.primarySoft};
    cursor: pointer;
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.primary};
  }
  .upload-icon {
    width: 16px;
    height: 16px;
  }
  .upload-input {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border-width: 0;
  }
`

const Message = styled.p`
  margin-top: 12px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
`

const HIER = [
  'mapel',
  'bidang',
  'bab',
  'subbab',
  'topik',
  'jenjang',
  'kelas',
  'level',
  'pembahasan'
]
const COLUMNS = {
  pg: ['pertanyaan', 'opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e', 'kunci', ...HIER],
  pgk: ['pertanyaan', 'opsi_a', 'opsi_b', 'opsi_c', 'opsi_d', 'opsi_e', 'kunci', ...HIER],
  bs: ['pernyataan', 'kunci', ...HIER],
  isian: ['pertanyaan', 'kunci', 'petunjuk', ...HIER],
  user: ['nama', 'email', 'role', 'kelas', 'cabang']
}
const SAMPLE = {
  pg: [
    [
      'Hasil dari $\\f{2}{3} + \\f{1}{4}$ adalah …',
      '$\\f{11}{12}$',
      '$\\f{5}{12}$',
      '$\\f{3}{7}$',
      '$\\f{8}{12}$',
      '',
      'A',
      'Matematika',
      'Bilangan',
      'Pecahan',
      '',
      '',
      'SMP',
      '7',
      'Mudah',
      'Samakan penyebut: KPK 3 dan 4 = 12.'
    ]
  ],
  pgk: [
    [
      'Manakah yang merupakan bilangan prima?',
      '2',
      '4',
      '7',
      '9',
      '11',
      'A,C,E',
      'Matematika',
      'Bilangan',
      'Bilangan Bulat',
      '',
      '',
      'SMP',
      '7',
      'Sedang',
      ''
    ]
  ],
  bs: [
    [
      '$\\f{1}{2}$ sama dengan 0,5.',
      'Benar',
      'Matematika',
      'Bilangan',
      'Pecahan',
      '',
      '',
      'SMP',
      '7',
      'Mudah',
      ''
    ]
  ],
  isian: [
    [
      'Hasil dari $48 + 37$ adalah …',
      '85',
      'Jumlahkan satuannya dulu',
      'Matematika',
      'Bilangan',
      'Bilangan Bulat',
      '',
      '',
      'SMP',
      '7',
      'Mudah',
      ''
    ]
  ],
  user: [['Siswa Contoh', 'siswa.contoh@rumbasha.id', 'siswa', '7', 'Surabaya Timur']]
}
const NOTES = {
  pg: ['kunci: satu huruf A–E.', 'Opsi yang tidak dipakai biarkan kosong (minimal 2 opsi).'],
  pgk: [
    'kunci: beberapa huruf dipisah koma, mis. A,C,E.',
    'Opsi yang tidak dipakai biarkan kosong (minimal 2 opsi).'
  ],
  bs: ['kunci: Benar atau Salah.'],
  isian: [
    'kunci: jawaban yang diterima. Lebih dari satu? Pisahkan dengan |.',
    'Huruf besar/kecil tidak dibedakan, 0,5 = 0.5.'
  ],
  user: ['role: siswa, tutor, atau admin.', 'Email harus unik.']
}
const TYPE_LABEL = { pg: 'Pilihan ganda', pgk: 'PG kompleks', bs: 'Benar / Salah', isian: 'Isian' }

/** Parser CSV sederhana (mendukung tanda kutip dan pemisah , atau ;). */
function parseCsv(text) {
  const src = text.replace(/^\uFEFF/, '')
  const sep = src.split('\n')[0].includes(';') ? ';' : ','
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < src.length; i++) {
    const ch = src[i]
    if (quoted) {
      if (ch === '"' && src[i + 1] === '"') {
        cell += '"'
        i++
      } else if (ch === '"') quoted = false
      else cell += ch
    } else if (ch === '"') quoted = true
    else if (ch === sep) {
      row.push(cell)
      cell = ''
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && src[i + 1] === '\n') i++
      row.push(cell)
      if (row.some((c) => c.trim())) rows.push(row)
      row = []
      cell = ''
    } else cell += ch
  }
  row.push(cell)
  if (row.some((c) => c.trim())) rows.push(row)
  const [head = [], ...body] = rows
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? '').trim()])))
}

function toQuestion(r, type) {
  const options =
    type === 'pg' || type === 'pgk'
      ? ['a', 'b', 'c', 'd', 'e'].map((k) => r[`opsi_${k}`]).filter(Boolean)
      : type === 'isian'
        ? [r.petunjuk].filter(Boolean)
        : []
  const letters = (v) => 'ABCDE'.indexOf(v.trim().toUpperCase())
  const answer =
    type === 'pg'
      ? String(letters(r.kunci))
      : type === 'pgk'
        ? r.kunci.split(',').map(letters).join(',')
        : r.kunci
  const prompt = r.pertanyaan || r.pernyataan
  if (!prompt || !r.kunci || !r.mapel || answer.includes('-1')) return null
  const detail = {
    subject: r.mapel,
    bidang: r.bidang,
    bab: r.bab,
    subbab: r.subbab || null,
    topik: r.topik || null,
    jenjang: r.jenjang || 'SMP',
    grade: Number(r.kelas) || 7,
    level: r.level || 'Mudah',
    type,
    prompt,
    options,
    media: { blocks: [] },
    answer,
    explanation: r.pembahasan || '',
    tag: 'Daily Quiz'
  }
  return {
    text: prompt,
    type: TYPE_LABEL[type],
    media: 0,
    mapel: detail.subject,
    bidang: detail.bidang,
    bab: detail.bab,
    level: detail.level,
    usedIn: detail.tag,
    detail
  }
}

export default function ImportDialog({ open, onClose, kind }) {
  const [type, setType] = useState('pg')
  const [message, setMessage] = useState(null)
  const key = kind === 'user' ? 'user' : type

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const records = parseCsv(await file.text())
    let ok = 0
    records.forEach((r) => {
      if (kind === 'user') {
        if (!r.nama || !r.email || db.get('users').some((u) => u.email === r.email)) return
        const role =
          { siswa: 'Siswa', tutor: 'Tutor', admin: 'Admin' }[r.role?.toLowerCase()] ?? 'Siswa'
        db.insert('users', {
          name: r.nama,
          email: r.email,
          role,
          note: role === 'Siswa' ? `Kelas ${r.kelas}` : r.cabang,
          status: 'Aktif',
          avatar: ok % 16,
          detail: {
            role: role.toLowerCase(),
            name: r.nama,
            email: r.email,
            grade: Number(r.kelas) || null,
            branch: r.cabang,
            active: true
          }
        })
        ok++
      } else {
        const q = toQuestion(r, type)
        if (!q) return
        const created = db.insert('questions', q)
        db.update('questions', created.id, {
          code: `Q-${1000 + created.id}`,
          detail: { ...q.detail, id: created.id }
        })
        ok++
      }
    })
    setMessage(`${ok} baris berhasil diimpor, ${records.length - ok} dilewati.`)
    e.target.value = ''
  }

  return (
    <Dialog
      open={open}
      onClose={() => (setMessage(null), onClose())}
      title={kind === 'user' ? 'Import user' : 'Import soal'}
      description="Unduh template, isi, lalu unggah kembali sebagai file CSV."
    >
      {kind !== 'user' && (
        <TypeTabs
          value={type}
          onChange={setType}
          items={Object.entries(TYPE_LABEL).map(([k, label]) => ({ key: k, label }))}
        />
      )}
      <Notes>
        {NOTES[key].map((n) => (
          <li key={n}>• {n}</li>
        ))}
      </Notes>
      <Actions>
        <Button
          variant="outline"
          onClick={() => downloadCsv(`template-${key}.csv`, COLUMNS[key], SAMPLE[key])}
        >
          <Icon name="file-down" /> Unduh template
        </Button>
        <label className="upload">
          <Icon name="file-up" className="upload-icon" /> Unggah CSV
          <input type="file" accept=".csv,text/csv" onChange={onFile} className="upload-input" />
        </label>
      </Actions>
      {message && <Message>{message}</Message>}
    </Dialog>
  )
}
