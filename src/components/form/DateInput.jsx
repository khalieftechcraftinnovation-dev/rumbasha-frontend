import { DatePicker } from 'antd'
import dayjs from 'dayjs'

import { splitItemProps } from './fields'
import FItem from './FItem'

// Format nilai (yang dikirim ke backend) dan format tampilan per jenis picker.
const VALUE_FORMAT = { date: 'YYYY-MM-DD', month: 'YYYY-MM', year: 'YYYY' }
const SHOW_FORMAT = { date: 'DD/MM/YYYY', month: 'MMMM YYYY', year: 'YYYY' }

const parse = (value, format) => {
  if (!value) return null
  const d = dayjs(value, format, true)
  return d.isValid() ? d : null
}

/**
 * DatePicker antd dengan nilai string (`2026-12-19`), jadi payload, validator,
 * dan nilai awal form yang sudah memakai string tidak perlu diubah.
 * Kosong/dihapus = '' (sama dengan <input type="date">).
 *
 * `min` / `max`: batas dalam format yang sama dengan nilainya.
 * `picker`: 'date' (default) | 'month' | 'year'.
 * Bisa dipakai langsung (value/onChange) atau di dalam Form.Item.
 */
export function DateInput({ value, onChange, picker = 'date', min, max, ...rest }) {
  const format = VALUE_FORMAT[picker] ?? VALUE_FORMAT.date
  const lo = parse(min, format)
  const hi = parse(max, format)

  return (
    <DatePicker
      style={{ width: '100%' }}
      placeholder="Pilih tanggal"
      format={SHOW_FORMAT[picker] ?? SHOW_FORMAT.date}
      {...rest}
      picker={picker}
      value={parse(value, format)}
      onChange={(d) => onChange?.(d ? d.format(format) : '')}
      disabledDate={(d) => (lo && d.isBefore(lo, picker)) || (hi && d.isAfter(hi, picker))}
    />
  )
}

/** Field formulir: Form.Item + DateInput (nilai string). */
export function FDate(props) {
  const [item, rest] = splitItemProps(props)
  return (
    <FItem {...item}>
      <DateInput {...rest} />
    </FItem>
  )
}
