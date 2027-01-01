// Pratinjau soal di form admin. Nilai form diubah ke soal backend (toRow), lalu lewat pemetaan yang
// sama dengan sesi siswa (toAttemptQuestion) dan dirender dengan komponen siswa (QuestionBody +
// Answer), jadi yang terlihat di sini sama dengan yang dikerjakan siswa. Bisa dicoba dijawab.
import { useMemo, useState } from 'react'
import styled from 'styled-components'

import { useWatch } from '@/components/form'
import Answer from '@/pages/student/quiz/components/Answer'
import QuestionBody, { LETTERS } from '@/shared/components/Question'
import { toAttemptQuestion } from '@/shared/student/dailyQuiz'
import { up } from '@/styles/theme'

import { PART_LABEL, rowToValues, toRow } from '../importQuestions'

const Wrapper = styled.aside`
  min-width: 0;
  .preview-card {
    padding: 16px;
    border-radius: 24px;
    top: 112px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: ${({ theme }) => theme.colors.card};
    position: sticky;
    box-shadow: 0 8px 24px 0 #0e11680f;
    ${up.xl} {
      max-height: calc(100dvh - 128px);
      overflow-y: auto;
    }
  }
  .preview-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .preview-sub {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .preview-order {
    margin-top: 10px;
    padding: 8px 12px;
    border-radius: 12px;
    font-size: 13px;
    line-height: ${1.25 / 0.8125};
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .preview-order b {
    color: ${({ theme }) => theme.colors.primary};
  }
  .preview-order span {
    display: block;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .preview-screen {
    padding: 16px;
    border-radius: 16px;
    margin-top: 12px;
    background-color: ${({ theme }) => theme.colors.card};
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  /* Sama dengan .quiz-prompt di layar pengerjaan siswa (student/quiz/components/Session.jsx) */
  .preview-prompt {
    font-size: 19px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    line-height: 1.625;
  }
  .preview-divider {
    margin-top: 20px;
    border-top-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
  }
  .preview-hint {
    margin-top: 16px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .preview-key {
    margin-top: 12px;
    padding: 10px 12px;
    border-radius: 12px;
    font-size: 13px;
    line-height: ${1.25 / 0.8125};
    background-color: ${({ theme }) => theme.colors.sidebar};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .preview-key b {
    color: ${({ theme }) => theme.colors.successInk};
  }
`

const list = (v) =>
  String(v ?? '')
    .split(',')
    .filter((s) => s !== '')

function keyText(q, unset = []) {
  if (q.type === 'isian') return q.accepted?.filter(Boolean).join(' / ') || '–'
  if (q.type === 'tf')
    return q.options
      .map((_, i) => {
        if (unset[i]) return `${i + 1}. –`
        return `${i + 1}. ${q.answer.split(',')[i] === '1' ? 'Benar' : 'Salah'}`
      })
      .join(', ')
  const letters = list(q.answer)
    .map((i) => LETTERS[Number(i)])
    .filter(Boolean)
  return letters.join(', ') || '–'
}

// Kolom kosong diberi isi sementara supaya bentuknya tetap kelihatan saat soal belum selesai diketik
function toPreviewQuestion(seed, values) {
  const body = toRow(seed, values)
  const answer = body.answer ?? {}
  // Opsi bergambar boleh tanpa teks; gambarnya dibawa sebagai objek gambar (sama seperti gambar soal)
  const withText = (o, i) => {
    const image = values.options?.[i]?.image_preview
    return {
      ...o,
      content: o.content?.trim() || o.image_id ? (o.content ?? '') : '…',
      ...(image ? { image } : {})
    }
  }
  const q = {
    ...body,
    id: 'preview',
    question: body.question?.trim() ? body.question : 'Pertanyaan belum diisi',
    // Gambar dari Image Library dibawa sebagai objek gambar, link manual lewat image_url
    ...(body.image_url ? {} : { image: values.image_preview ?? undefined }),
    answer: { ...answer, ...(answer.options ? { options: answer.options.map(withText) } : {}) }
  }
  return toAttemptQuestion(q)
}

// Jawaban coba-coba disimpan di sini; pemanggil memberi `key` bentuk soal supaya state ikut diulang
function Screen({ question, reorder }) {
  const [given, setGiven] = useState()
  return (
    <div className="preview-screen">
      <QuestionBody
        prompt={question.prompt}
        media={question.media}
        parts={question.parts}
        reorder={reorder}
        className="preview-prompt"
      />
      <div className="preview-divider" />
      <Answer question={question} given={given} onChange={setGiven} />
    </div>
  )
}

// onReorder: pemanggil yang mencatat nilai form ke tempat lain (preview import) perlu tahu urutan berubah
export default function AnswerPreview({ seed, form, onReorder }) {
  // preserve: gambar library (image_id, image_preview) tidak punya Form.Item sendiri
  const watched = useWatch([], { form, preserve: true })
  const values = useMemo(() => watched ?? rowToValues(seed), [watched, seed])
  const question = useMemo(() => toPreviewQuestion(seed, values), [seed, values])
  // Benar/Salah: pernyataan yang kuncinya belum dipilih tampil "–" di baris kunci
  const unsetKeys = (values.options ?? []).map((o) => typeof o?.correct !== 'boolean')

  // Urutan bagian soal diatur langsung di sini: tukar dua bagian bertetangga lalu simpan ke display_order
  const parts = question.parts ?? []
  const reorder =
    parts.length > 1
      ? {
          labels: PART_LABEL,
          onMove: (index, step) => {
            const next = parts.map((p) => p.part)
            ;[next[index], next[index + step]] = [next[index + step], next[index]]
            form.setFieldValue('display_order', next)
            onReorder?.()
          }
        }
      : undefined

  return (
    <Wrapper>
      <div className="preview-card">
        <p className="preview-title">Pratinjau</p>
        <p className="preview-sub">Tampilan di layar siswa. Boleh dicoba dijawab.</p>
        {reorder && (
          <p className="preview-order">
            Urutan tampil: <b>{parts.map((p) => PART_LABEL[p.part] ?? p.part).join(' → ')}</b>
            <span>Atur dengan tombol ▲ ▼ di atas tiap bagian.</span>
          </p>
        )}
        <Screen
          key={`${question.type}:${question.options.length}`}
          question={question}
          reorder={reorder}
        />
        <p className="preview-key">
          Kunci jawaban: <b>{keyText(question, unsetKeys)}</b>
        </p>
        <p className="preview-hint">Kunci hanya terlihat oleh admin.</p>
      </div>
    </Wrapper>
  )
}
