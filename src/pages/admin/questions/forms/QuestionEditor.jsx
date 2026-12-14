import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import Block from '@/shared/admin/components/Block'
import { BS_OPTIONS, useImageSrc } from '@/shared/components/Question'
import * as db from '@/shared/store'
import { Button, Textarea } from '@/shared/ui'
import { up } from '@/styles/theme'

import AnswerPreview from '../components/AnswerPreview'
import ChoiceAnswers from '../components/ChoiceAnswers'
import ImagePicker from '../components/ImagePicker'
import MediaSection from '../components/MediaSection'
import PlacementSection from '../components/PlacementSection'
import PromptSection from '../components/PromptSection'
import ShortAnswers from '../components/ShortAnswers'
import TrueFalseAnswers from '../components/TrueFalseAnswers'
import TypeSection from '../components/TypeSection'
import { TYPES } from '../constants'
import { blank, SAMPLE_OPTIONS } from './blankQuestion'

const Wrapper = styled.div`
  .editor-actions {
    gap: 8px;
    margin-bottom: 8px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
  }
  .editor-error {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .editor-ok {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.successSoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.successInk};
  }
  .editor-grid {
    gap: 24px;
    display: grid;
    ${up.xl} {
      grid-template-columns: minmax(0, 1fr) 320px;
    }
  }
  .editor-main {
    min-width: 0;
  }
`

export default function Editor({ record, defaultType }) {
  const navigate = useNavigate()
  const initial = record?.detail ?? blank(defaultType)
  const [type, setType] = useState(initial.type)
  const [meta, setMeta] = useState(initial)
  const [prompt, setPrompt] = useState(initial.prompt)
  const choice = initial.type === 'pg' || initial.type === 'pgk'
  const [options, setOptions] = useState(choice ? initial.options : SAMPLE_OPTIONS)
  const [single, setSingle] = useState(initial.type === 'pg' ? String(initial.answer) : '0')
  const [multi, setMulti] = useState(
    initial.type === 'pgk' ? String(initial.answer).split(',').map(Number) : [0]
  )
  const [truth, setTruth] = useState(initial.type === 'bs' ? String(initial.answer) : '0')
  const [accepted, setAccepted] = useState(
    initial.type === 'isian' ? String(initial.answer).split('|') : ['']
  )
  const [hint, setHint] = useState(initial.type === 'isian' ? (initial.options?.[0] ?? '') : '')
  const [blocks, setBlocks] = useState(initial.media?.blocks ?? [])
  const [optionImages, setOptionImages] = useState(initial.media?.options ?? [])
  const [usage, setUsage] = useState((initial.tag ?? '').split(',').filter(Boolean))
  const [explanation, setExplanation] = useState(initial.explanation ?? '')
  const [picker, setPicker] = useState(null)
  const [message, setMessage] = useState(null)
  const imageSrc = useImageSrc()

  const isChoice = type === 'pg' || type === 'pgk'
  const answer =
    type === 'pg'
      ? single
      : type === 'pgk'
        ? [...multi].sort((a, b) => a - b).join(',')
        : type === 'bs'
          ? truth
          : accepted
              .map((s) => s.trim())
              .filter(Boolean)
              .join('|')
  const media = {
    blocks,
    options:
      isChoice && optionImages.some(Boolean)
        ? options.map((_, i) => optionImages[i] ?? null)
        : undefined
  }
  const isKey = (i) => (type === 'pg' ? single === String(i) : multi.includes(i))

  const save = (e, again) => {
    e.preventDefault()
    if (!prompt.trim()) return setMessage({ error: 'Pertanyaan wajib diisi.' })
    if (!meta.bab.trim()) return setMessage({ error: 'Bab wajib diisi.' })
    if (isChoice && options.some((o, i) => !o.trim() && !optionImages[i]))
      return setMessage({ error: 'Semua opsi harus berisi teks atau gambar.' })
    if (type === 'pgk' && !multi.length) return setMessage({ error: 'Pilih minimal satu kunci.' })
    if (type === 'isian' && !answer) return setMessage({ error: 'Isi kunci jawaban.' })
    const detail = {
      ...meta,
      type,
      prompt,
      options: isChoice ? options : type === 'bs' ? BS_OPTIONS : hint.trim() ? [hint.trim()] : [],
      answer,
      media,
      explanation,
      tag: usage.join(',')
    }
    const row = {
      text: prompt.replace(/\$/g, ''),
      type: TYPES.find(([k]) => k === type)[3],
      media: blocks.length,
      mapel: detail.subject,
      bidang: detail.bidang,
      bab: detail.bab,
      level: detail.level,
      usedIn: usage.join(', '),
      detail
    }
    if (record) db.update('questions', record.id, row)
    else {
      const created = db.insert('questions', row)
      db.update('questions', created.id, {
        code: `Q-${1000 + created.id}`,
        detail: { ...detail, id: created.id }
      })
    }
    if (!again) return navigate('/admin/questions')
    setPrompt('')
    setBlocks([])
    setExplanation('')
    setMessage({ ok: 'Soal tersimpan. Lanjut tambah soal berikutnya.' })
    window.scrollTo(0, 0)
    return null
  }

  return (
    <form onSubmit={(e) => save(e, false)} noValidate>
      <Wrapper className="page-content">
        <div className="editor-actions">
          <Button variant="ghost" to="/admin/questions">
            Batal
          </Button>
          {!record && (
            <Button variant="secondary" onClick={(e) => save(e, true)}>
              Simpan & tambah lagi
            </Button>
          )}
          <Button type="submit">Simpan soal</Button>
        </div>
        {message?.error && <p className="editor-error">{message.error}</p>}
        {message?.ok && <p className="editor-ok">{message.ok}</p>}
        <div className="editor-grid">
          <div className="editor-main">
            <TypeSection type={type} setType={setType} />
            <PlacementSection meta={meta} setMeta={setMeta} usage={usage} setUsage={setUsage} />
            <PromptSection prompt={prompt} setPrompt={setPrompt} />
            <MediaSection
              blocks={blocks}
              setBlocks={setBlocks}
              setPicker={setPicker}
              imageSrc={imageSrc}
            />
            <Block
              title={isChoice ? 'Opsi jawaban' : 'Kunci jawaban'}
              hint={
                type === 'pg'
                  ? 'Klik huruf untuk jadikan kunci.'
                  : type === 'pgk'
                    ? 'Centang semua opsi yang benar.'
                    : type === 'bs'
                      ? 'Pernyataan di atas benar atau salah?'
                      : 'Boleh lebih dari satu jawaban yang diterima.'
              }
            >
              {isChoice && (
                <ChoiceAnswers
                  type={type}
                  options={options}
                  setOptions={setOptions}
                  optionImages={optionImages}
                  setOptionImages={setOptionImages}
                  isKey={isKey}
                  setSingle={setSingle}
                  multi={multi}
                  setMulti={setMulti}
                  setPicker={setPicker}
                />
              )}
              {type === 'bs' && <TrueFalseAnswers truth={truth} setTruth={setTruth} />}
              {type === 'isian' && (
                <ShortAnswers
                  accepted={accepted}
                  setAccepted={setAccepted}
                  hint={hint}
                  setHint={setHint}
                />
              )}
            </Block>
            <Block title="Pembahasan" hint="Tampil setelah siswa mengumpulkan.">
              <Textarea
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                placeholder="Samakan penyebut. KPK dari 3 dan 4 adalah 12. …"
              />
            </Block>
          </div>

          <AnswerPreview
            type={type}
            prompt={prompt}
            media={media}
            options={options}
            optionImages={optionImages}
            truth={truth}
            isChoice={isChoice}
            isKey={isKey}
          />
        </div>
        <ImagePicker
          open={Boolean(picker)}
          onClose={() => setPicker(null)}
          onPick={(id) => {
            if (picker?.target === 'option')
              setOptionImages(
                options.map((_, k) => (k === picker.index ? id : (optionImages[k] ?? null)))
              )
            else
              setBlocks([
                ...blocks,
                { kind: 'image', imageId: id, position: 'atas', size: 'sedang' }
              ])
          }}
        />
      </Wrapper>
    </form>
  )
}
