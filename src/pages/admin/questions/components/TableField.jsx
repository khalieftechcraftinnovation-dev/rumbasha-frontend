// Kolom tabel soal untuk Form.Item (value/onChange dari antd Form).
// value: null (tanpa tabel) atau { header: boolean, rows: string[][] }. Baris pertama jadi judul
// kalau header = true. Di layar siswa tabel tampil di bawah teks pertanyaan.
import { Button, Icon } from '@/shared/ui'

import TableEditor from './TableEditor'

const START = {
  header: true,
  rows: [
    ['', ''],
    ['', '']
  ]
}

export default function TableField({ value, onChange }) {
  if (!value)
    return (
      <Button variant="outline" size="sm" onClick={() => onChange?.(START)}>
        <Icon name="plus" /> Tambah tabel
      </Button>
    )
  return (
    <div>
      <TableEditor block={value} onChange={onChange} />
      <Button variant="ghost" size="sm" onClick={() => onChange?.(null)}>
        <Icon name="trash" /> Hapus tabel
      </Button>
    </div>
  )
}
