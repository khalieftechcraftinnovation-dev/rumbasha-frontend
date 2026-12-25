// Halaman preview import (user, soal): form per baris yang sama dengan input manual, satu baris per halaman,
// dengan bar paginasi sticky di atas form, lalu diunggah sekaligus.
// Semua baris disimpan di satu state, jadi pindah halaman tidak menghilangkan perubahan.
//
// Pemanggil menyediakan: baris awal (`initial`), aturan pemeriksaan (`problemsOf`), form satu baris
// (`renderForm`), cara menggabungkan nilai form ke baris (`toRow`), dan pemanggilan simpan (`save`).
import { App } from 'antd'
import { Fragment, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { Page, PageHeader } from '@/shared/admin/common'
import DataCard from '@/shared/admin/components/DataCard'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import ImportPagerBar from '@/shared/admin/components/ImportPagerBar'
import { mapSaveErrors, withKeys, withoutKey } from '@/shared/admin/importRows'

const Wrapper = styled.div`
  .form-card {
    padding: 24px;
  }
  .preview-notes {
    margin-bottom: 16px;
  }
`

/**
 * noun: 'user' | 'soal' (untuk teks). collection: nama array di body backend ('users' | 'questions'),
 * dipakai memetakan error `questions[3].question` ke baris ke-4.
 * prepare(rows) -> ctx (opsional, mis. username ganda); problemsOf(row, ctx) -> [pesan].
 * renderForm({ row, serverErrors, onChange }); toRow(row, values) -> baris baru.
 * save(rows) -> Promise: baris sudah tanpa kunci lokal.
 * bare: hasil renderForm sudah membawa kartunya sendiri (mis. form + pratinjau), jadi tidak dibungkus DataCard.
 */
export default function ImportPreview({
  title,
  desc,
  noun,
  collection,
  backTo,
  initial,
  prepare,
  problemsOf,
  rowName,
  toRow,
  renderForm,
  bare = false,
  save
}) {
  const navigate = useNavigate()
  const { message, modal } = App.useApp()

  const [rows, setRows] = useState(() => withKeys(initial))
  const [index, setIndex] = useState(0)
  const [serverErrors, setServerErrors] = useState({}) // { key: [{ field, message }] }
  const [tick, setTick] = useState(0) // memuat ulang form agar field bermasalah ditandai
  const [notes, setNotes] = useState([])
  const [saving, setSaving] = useState(false)

  const ctx = useMemo(() => prepare?.(rows), [rows]) // eslint-disable-line react-hooks/exhaustive-deps
  const problems = (row) => [
    ...new Set([...problemsOf(row, ctx), ...(serverErrors[row._key] ?? []).map((e) => e.message)])
  ]
  const problemCount = rows.filter((r) => problems(r).length).length
  const at = Math.min(index, rows.length - 1)
  const row = rows[at]

  const change = (key, values) =>
    setRows((all) => all.map((r) => (r._key === key ? toRow(r, values) : r)))

  const removeCurrent = () => {
    if (rows.length === 1) return navigate(backTo)
    setRows(rows.filter((r) => r._key !== row._key))
    setIndex(Math.min(at, rows.length - 2))
  }

  // Loncat ke baris bermasalah pertama dan muat ulang formnya
  const goToProblem = (errorsByRow = serverErrors) => {
    const first = rows.findIndex((r) => problems(r).length || errorsByRow[r._key])
    if (first >= 0) setIndex(first)
    setTick((t) => t + 1)
  }

  const submit = async () => {
    setNotes([])
    if (problemCount) {
      setNotes([`${problemCount} ${noun} belum lengkap atau belum valid. Perbaiki dulu.`])
      goToProblem()
      return
    }
    setSaving(true)
    try {
      await save(rows.map(withoutKey))
      message.success(`${rows.length} ${noun} berhasil diunggah.`)
      navigate(backTo, { replace: true })
    } catch (e) {
      const { byRow, rest } = mapSaveErrors(e.errors ?? [], rows, collection)
      setServerErrors(byRow)
      setNotes(rest.length || Object.keys(byRow).length ? rest : [e.message])
      goToProblem(byRow)
      setSaving(false)
    }
  }

  const cancel = () =>
    modal.confirm({
      title: 'Batalkan import?',
      content: `${rows.length} ${noun} yang belum diunggah akan dibuang.`,
      okText: 'Ya, batalkan',
      cancelText: 'Lanjutkan edit',
      centered: true,
      onOk: () => navigate(backTo)
    })

  const rowProblems = problems(row)
  const form = (
    <Fragment key={`${row._key}-${tick}`}>
      {renderForm({
        row,
        serverErrors: serverErrors[row._key] ?? [],
        onChange: (values) => change(row._key, values)
      })}
    </Fragment>
  )

  return (
    <Page>
      <PageHeader title={title} desc={desc} />
      <Wrapper className="page-content">
        <ImportPagerBar
          at={at}
          total={rows.length}
          noun={noun}
          name={rowName(row)}
          problemCount={problemCount}
          saving={saving}
          onPage={setIndex}
          onJump={() => goToProblem()}
          onCancel={cancel}
          onRemove={removeCurrent}
          onSave={submit}
        />
        {(notes.length > 0 || rowProblems.length > 0) && (
          <div className="preview-notes">
            {notes.map((text, i) => (
              <ErrorNote key={i}>{text}</ErrorNote>
            ))}
            {rowProblems.length > 0 && <ErrorNote>{rowProblems.join(' · ')}</ErrorNote>}
          </div>
        )}
        {bare ? form : <DataCard className="form-card">{form}</DataCard>}
      </Wrapper>
    </Page>
  )
}
