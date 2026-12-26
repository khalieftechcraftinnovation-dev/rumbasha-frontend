import { Button as AntButton, Dropdown, Input } from 'antd'
import { useEffect, useState } from 'react'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import { questionService, quizService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import DataCard from '@/shared/admin/components/DataCard'
import { Button, Checkbox, Icon } from '@/shared/ui'

import { DIFFICULTY_LABEL, DIFFICULTY_OPTIONS } from '../../questions/importQuestions'
import { KIND_LABEL, toPicked } from '../constants'

const Wrapper = styled(DataCard)`
  padding: 20px;
  max-height: 640px;
  display: flex;
  flex-direction: column;
  /* Anak langsung ada di .ant-card-body, jadi body yang harus jadi kolom flex
     supaya .bank-list terbatas tingginya dan bisa di-scroll di dalam kartu. */
  & > .ant-card-body {
    min-height: 0;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
  }
  .bank-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-search {
    margin-top: 12px;
  }
  .bank-search .ant-input-affix-wrapper {
    border-radius: 12px;
    padding-block: 0;
    padding-inline: 12px;
    height: 40px;
    gap: 8px;
    background-color: ${({ theme }) => theme.colors.surface};
    box-shadow: none;
  }
  .bank-search .ant-input {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: transparent;
  }
  .bank-search-icon {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-filters {
    gap: 8px;
    margin-top: 8px;
    display: flex;
  }
  .bank-bab.ant-btn,
  .bank-level.ant-btn {
    border-radius: 12px;
    padding-inline: 10px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    border-style: dashed;
    border-color: ${({ theme }) => theme.colors.borderStrong};
    background-color: transparent;
    font-weight: 600;
    white-space: nowrap;
    box-shadow: none;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-bab.ant-btn:not(:disabled):hover,
  .bank-level.ant-btn:not(:disabled):hover {
    border-color: ${({ theme }) => theme.colors.borderStrong};
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-bab {
    flex: 1 1 0%;
    min-width: 0;
  }
  .bank-value {
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bank-caret {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }
  .bank-list {
    margin-top: 8px;
    min-height: 0;
    flex: 1 1 0%;
    overflow-y: auto;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .bank-item {
    gap: 12px;
    padding-block: 10px;
    display: flex;
    cursor: pointer;
    align-items: flex-start;
  }
  .bank-body {
    min-width: 0;
  }
  .bank-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bank-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-empty {
    padding-block: 24px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-foot {
    margin-top: 12px;
    padding-top: 12px;
    display: flex;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    align-items: center;
    justify-content: space-between;
  }
  .bank-count {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bank-pager {
    gap: 8px;
    margin-top: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
`

// Pilihan tunggal: tombol putus-putus + menu Dropdown antd (opsi pertama = "semua")
function FilterSelect({ value, options, onChange, label, className, children }) {
  return (
    <Dropdown
      trigger={['click']}
      menu={{
        // key pakai indeks karena antd tidak menerima key kosong (opsi "Semua")
        items: options.map((o, i) => ({ key: String(i), label: o.label })),
        selectable: true,
        selectedKeys: [String(options.findIndex((o) => o.value === value))],
        onClick: ({ key }) => onChange(options[key].value),
        style: { maxHeight: 280, overflowY: 'auto' }
      }}
    >
      <AntButton aria-label={label} className={className}>
        {children}
      </AntButton>
    </Dropdown>
  )
}

const PAGE_SIZE = 20

const without = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v))

export default function QuestionBank({
  kind,
  placement = {},
  checked,
  setChecked,
  picked,
  setPicked
}) {
  const [search, setSearch] = useState('')
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('')
  const [source, setSource] = useState('')
  const [pager, setPager] = useState({ key: '', page: 1 })
  const ready = Boolean(placement.subject_id)

  useEffect(() => {
    const id = setTimeout(() => setQuery(search.trim()), 350)
    return () => clearTimeout(id)
  }, [search])

  // Soal yang boleh dipakai quiz ini: aktif, ditandai untuk tipenya, dan sesuai letak quiz
  const filters = without({
    status: 'active',
    used_for: kind,
    search: query,
    difficulty: level,
    quiz_id: source,
    ...placement
  })
  const filterKey = JSON.stringify(filters)
  // Pindah filter selalu kembali ke halaman 1
  const page = pager.key === filterKey ? pager.page : 1
  const goTo = (p) => setPager({ key: filterKey, page: p })

  const list = useFetch(
    () =>
      ready
        ? questionService.list({ ...filters, page, per_page: PAGE_SIZE })
        : Promise.resolve({ data: [], meta: null }),
    [filterKey, page, ready]
  )
  // Quiz lama sebagai sumber soal ("bundle")
  const bundles = useFetch(
    () =>
      ready
        ? quizService.bundles({ type: kind, subject_id: placement.subject_id, per_page: 100 })
        : Promise.resolve({ data: [] }),
    [kind, placement.subject_id, ready]
  )

  const pickedIds = new Set(picked.map((p) => p.id))
  const rows = (list.data?.data ?? []).filter((b) => !pickedIds.has(b.id))
  const total = list.data?.meta?.total ?? 0
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const sources = bundles.data?.data ?? []
  const sourceName = sources.find((b) => b.id === source)?.name

  const toggle = (b, on) =>
    setChecked(on ? [...checked, toPicked(b)] : checked.filter((c) => c.id !== b.id))

  return (
    <Wrapper>
      <p className="bank-title">Bank soal</p>
      <p className="bank-sub">Centang untuk menambahkan · soal {KIND_LABEL[kind] ?? ''}</p>
      <div className="bank-search">
        <Input
          variant="borderless"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari soal…"
          prefix={<Icon name="search" className="bank-search-icon" />}
        />
      </div>
      <div className="bank-filters">
        <FilterSelect
          value={source}
          options={[
            { value: '', label: 'Semua soal' },
            ...sources.map((b) => ({
              value: b.id,
              label: `${b.name}${b.total_questions ? ` (${b.total_questions} soal)` : ''}`
            }))
          ]}
          onChange={setSource}
          label="Sumber soal"
          className="bank-bab"
        >
          <span className="bank-value">{sourceName ? `Dari: ${sourceName}` : 'Semua soal'}</span>
          <Icon name="chevron-down" className="bank-caret" />
        </FilterSelect>
        <FilterSelect
          value={level}
          options={[{ value: '', label: 'Semua level' }, ...DIFFICULTY_OPTIONS]}
          onChange={setLevel}
          label="Level"
          className="bank-level"
        >
          {DIFFICULTY_LABEL[level] ?? 'Semua level'}
          <Icon name="chevron-down" className="bank-caret" />
        </FilterSelect>
      </div>
      <div className="bank-list">
        {rows.map((b) => (
          <label key={b.id} className="bank-item">
            <Checkbox
              checked={checked.some((c) => c.id === b.id)}
              onChange={(e) => toggle(b, e.target.checked)}
            />
            <span className="bank-body">
              <span className="bank-text">
                <MathText text={b.question} />
              </span>
              <span className="bank-meta">
                {[
                  b.code,
                  DIFFICULTY_LABEL[b.difficulty],
                  `dipakai ${(b.quizzes ?? []).length}×`
                ].join(' · ')}
              </span>
            </span>
          </label>
        ))}
        {!ready && <p className="bank-empty">Pilih jenjang, kelas, dan mapel di langkah 1 dulu.</p>}
        {ready && list.loading && <PageLoader compact label="Memuat soal…" />}
        {ready && list.error && (
          <p className="bank-empty">
            Gagal memuat soal: {errorText(list.error)}{' '}
            <Button variant="outline" size="sm" onClick={list.refetch}>
              Coba lagi
            </Button>
          </p>
        )}
        {ready && !list.loading && !list.error && rows.length === 0 && (
          <p className="bank-empty">
            Tidak ada soal yang cocok. Pastikan soal ditandai “Dipakai di” {KIND_LABEL[kind]}.
          </p>
        )}
      </div>
      {ready && total > PAGE_SIZE && (
        <div className="bank-pager">
          <Button size="sm" variant="ghost" disabled={page <= 1} onClick={() => goTo(page - 1)}>
            <Icon name="chevron-left" /> Sebelumnya
          </Button>
          <span className="bank-count">
            {page} / {pages}
          </span>
          <Button size="sm" variant="ghost" disabled={page >= pages} onClick={() => goTo(page + 1)}>
            Berikutnya <Icon name="chevron-right" />
          </Button>
        </div>
      )}
      <div className="bank-foot">
        <span className="bank-count">{checked.length} soal dicentang</span>
        <Button
          size="sm"
          variant="secondary"
          disabled={!checked.length}
          onClick={() => {
            setPicked([...picked, ...checked.filter((c) => !pickedIds.has(c.id))])
            setChecked([])
          }}
        >
          <Icon name="plus" /> Tambahkan
        </Button>
      </div>
    </Wrapper>
  )
}
