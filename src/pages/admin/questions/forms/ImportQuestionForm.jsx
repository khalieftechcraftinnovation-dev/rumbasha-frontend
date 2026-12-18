// Form satu soal: field mengikuti body POST /questions. Dipakai untuk preview import (perubahan langsung
// dicatat ke daftar baris lewat onChange) dan untuk tambah/edit manual (pemanggil memegang `form` dan
// membaca nilainya saat simpan; manual membuka pilihan jenis isian).
import { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'

import {
  FForm,
  FieldGrid,
  FInput,
  FInputNumber,
  Form,
  FSelect,
  FSwitch,
  FTextArea,
  fullWidth,
  useForm,
  useWatch
} from '@/components/form'
import ImagePicker from '@/shared/admin/components/ImagePicker'
import PlacementFields, { clearPlacementBelow } from '@/shared/admin/components/PlacementFields'
import { Button, Icon } from '@/shared/ui'

import {
  DIFFICULTY_OPTIONS,
  formField,
  KEYS,
  MAX_OPTIONS,
  minOptions,
  rowToValues,
  TYPE_LABEL,
  USED_FOR_OPTIONS
} from '../importQuestions'

const Body = styled.div`
  .section-title {
    margin: 8px 0 14px;
    font-size: 16px;
    line-height: 24px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .section-title:not(:first-child) {
    margin-top: 12px;
  }
  .type-badge {
    margin-left: 8px;
    border-radius: 9999px;
    padding: 2px 10px;
    font-size: 12px;
    font-weight: 600;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .option-row {
    gap: 10px;
    margin-bottom: 12px;
    display: flex;
    align-items: flex-start;
  }
  .option-row .ant-form-item {
    margin-bottom: 0;
    flex: 1 1 0%;
    min-width: 0;
  }
  .option-row .option-tf {
    flex: 0 0 140px;
  }
  .option-key {
    width: 36px;
    height: 32px;
    display: grid;
    flex-shrink: 0;
    font-weight: 600;
    place-items: center;
    border-radius: 10px;
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
  }
  .option-actions {
    margin-bottom: 20px;
  }
  .image-pick {
    gap: 12px;
    margin-bottom: 16px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .image-thumb {
    border-radius: 8px;
    width: 40px;
    height: 40px;
    background-color: ${({ theme }) => theme.colors.surface};
    object-fit: contain;
  }
  .attached {
    margin: 0 0 16px;
    font-size: 13px;
    line-height: ${1.25 / 0.8125};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const required = (label) => ({ required: true, message: `${label} wajib diisi` })
const TRUE_FALSE = [
  { value: true, label: 'Benar' },
  { value: false, label: 'Salah' }
]
const INPUT_TYPES = [
  { value: 'number', label: 'Angka' },
  { value: 'text', label: 'Teks' }
]

export default function ImportQuestionForm({
  row,
  form: given,
  manual = false,
  serverErrors = [],
  onChange
}) {
  const [own] = useForm()
  const form = given ?? own
  const initial = useMemo(() => rowToValues(row), []) // eslint-disable-line react-hooks/exhaustive-deps
  const type = row.type
  const choice = type !== 'free_text'

  const options = useWatch('options', form) ?? initial.options
  const inputType = useWatch('input_type', form) ?? initial.input_type

  const [picking, setPicking] = useState(false)
  const imageId = useWatch('image_id', form)
  const imageUrl = useWatch('image_url', form)
  const preview = useWatch('image_preview', form)
  const chooseImage = (image) => {
    // Satu gambar per soal: link manual dan gambar library saling menggantikan
    form.setFieldsValue({
      image_id: image?.id ?? null,
      image_preview: image ?? null,
      ...(image ? { image_url: '' } : {})
    })
    commit()
  }
  const commit = () => onChange?.(form.getFieldsValue(true))
  // Tambah/hapus opsi lewat Form.List: catat setelah store form selesai diperbarui
  const commitSoon = () => Promise.resolve().then(commit)

  // Tampilkan langsung field yang bermasalah: aturan form dulu, lalu error dari backend
  useEffect(() => {
    form
      .validateFields()
      .catch(() => {})
      .finally(() => {
        form.setFields(
          serverErrors
            .map((e) => ({ name: formField(e.field), errors: [e.message] }))
            .filter((f) => f.name)
        )
      })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const removeOption = (index, remove) => {
    const values = form.getFieldsValue(true)
    remove(index)
    // Kunci jawaban disimpan sebagai indeks opsi, jadi ikut digeser
    const shift = (i) => (i > index ? i - 1 : i)
    if (type === 'single_choice')
      form.setFieldValue(
        'correct_index',
        values.correct_index === index ? undefined : shift(values.correct_index)
      )
    if (type === 'multiple_choice')
      form.setFieldValue(
        'correct_indexes',
        (values.correct_indexes ?? []).filter((i) => i !== index).map(shift)
      )
    commitSoon()
  }

  const keyChoices = (options ?? []).map((o, i) => ({
    value: i,
    label: `${KEYS[i]}. ${o?.content || '(kosong)'}`
  }))
  const usedFor = [
    ...USED_FOR_OPTIONS,
    ...(row.used_for ?? [])
      .filter((v) => !USED_FOR_OPTIONS.some((o) => o.value === v))
      .map((v) => ({ value: v, label: v }))
  ]
  const tableRows = row.table?.rows?.length
  const tableCols = Math.max(row.table?.headers?.length ?? 0, row.table?.rows?.[0]?.length ?? 0)

  return (
    <FForm
      form={form}
      requiredMark
      initialValues={initial}
      onValuesChange={(changed) => {
        clearPlacementBelow(form, changed)
        commit()
      }}
    >
      <Body>
        <h3 className="section-title">
          Soal<span className="type-badge">{TYPE_LABEL[type] ?? type}</span>
        </h3>
        <FieldGrid>
          <FTextArea
            name="question"
            label="Pertanyaan"
            rows={4}
            maxLength={5000}
            style={fullWidth}
            rules={[required('Pertanyaan')]}
          />
          <FTextArea
            name="formula"
            label="Rumus"
            rows={2}
            maxLength={2000}
            extra="Opsional."
            style={fullWidth}
          />
          <FInput
            name="image_url"
            label="Link gambar"
            extra="Opsional. Kalau diisi, menggantikan gambar dari Image Library."
            rules={[
              { pattern: /^https?:\/\/\S+$/i, message: 'Harus diawali http:// atau https://' }
            ]}
          />
        </FieldGrid>
        <div className="image-pick">
          <Button variant="outline" size="sm" onClick={() => setPicking(true)}>
            <Icon name="image-plus" /> Pilih dari Image Library
          </Button>
          {imageId && !imageUrl && (
            <>
              {preview?.url && <img src={preview.url} alt="" className="image-thumb" />}
              <span className="attached">
                {preview?.name ?? 'Gambar dari Image Library terpasang.'}
              </span>
              <Button variant="ghost" size="sm" onClick={() => chooseImage(null)}>
                Lepas
              </Button>
            </>
          )}
        </div>
        <ImagePicker
          open={picking}
          category="question"
          onClose={() => setPicking(false)}
          onPick={chooseImage}
        />
        {tableRows > 0 && (
          <p className="attached">
            Tabel {tableRows} baris × {tableCols} kolom ikut diunggah (belum bisa diedit di sini).
          </p>
        )}

        <h3 className="section-title">Jawaban</h3>
        {choice && (
          <>
            <Form.List name="options">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((f, i) => (
                    <div className="option-row" key={f.key}>
                      <span className="option-key">{KEYS[i]}</span>
                      <FInput
                        name={[f.name, 'content']}
                        aria-label={`Opsi ${KEYS[i]}`}
                        placeholder={type === 'true_false' ? 'Pernyataan' : `Opsi ${KEYS[i]}`}
                        rules={[required(type === 'true_false' ? 'Pernyataan' : 'Opsi')]}
                      />
                      {type === 'true_false' && (
                        <FSelect
                          className="option-tf"
                          name={[f.name, 'correct']}
                          aria-label={`Kunci ${KEYS[i]}`}
                          options={TRUE_FALSE}
                          allowClear={false}
                          showSearch={false}
                        />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Hapus opsi ${KEYS[i]}`}
                        disabled={fields.length <= minOptions(type)}
                        onClick={() => removeOption(i, remove)}
                      >
                        <Icon name="x" />
                      </Button>
                    </div>
                  ))}
                  {fields.length < MAX_OPTIONS && (
                    <div className="option-actions">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          add({ content: '', image_id: null, correct: false })
                          commitSoon()
                        }}
                      >
                        <Icon name="plus" /> Tambah {type === 'true_false' ? 'pernyataan' : 'opsi'}
                      </Button>
                    </div>
                  )}
                </>
              )}
            </Form.List>
            {type === 'single_choice' && (
              <FieldGrid>
                <FSelect
                  name="correct_index"
                  label="Kunci jawaban"
                  options={keyChoices}
                  allowClear={false}
                  showSearch={false}
                  rules={[{ required: true, message: 'Kunci jawaban wajib dipilih' }]}
                />
              </FieldGrid>
            )}
            {type === 'multiple_choice' && (
              <FieldGrid>
                <FSelect
                  name="correct_indexes"
                  label="Kunci jawaban"
                  mode="multiple"
                  options={keyChoices}
                  showSearch={false}
                  extra="Semua kunci harus dipilih siswa untuk mendapat nilai."
                  rules={[{ required: true, message: 'Pilih minimal satu kunci jawaban' }]}
                />
              </FieldGrid>
            )}
          </>
        )}
        {type === 'free_text' && (
          <FieldGrid>
            <FSelect
              name="input_type"
              label="Jenis isian"
              options={INPUT_TYPES}
              disabled={!manual}
              allowClear={false}
              showSearch={false}
            />
            {inputType === 'number' && (
              <FInputNumber
                name="tolerance"
                label="Toleransi"
                min={0}
                extra="Selisih yang masih dianggap benar."
              />
            )}
            <FSelect
              name="accepted_answers"
              label="Jawaban yang diterima"
              mode="tags"
              open={false}
              showSearch={false}
              tokenSeparators={['|']}
              style={fullWidth}
              extra="Ketik lalu Enter. Beberapa bentuk jawaban boleh, mis. 0.75 dan 3/4."
              rules={[
                { required: true, type: 'array', min: 1, message: 'Isi minimal satu jawaban' }
              ]}
            />
          </FieldGrid>
        )}

        <h3 className="section-title">Pembahasan dan pengaturan</h3>
        <FieldGrid>
          <FTextArea
            name="explanation"
            label="Pembahasan"
            rows={4}
            maxLength={5000}
            style={fullWidth}
            rules={[required('Pembahasan')]}
          />
          <FSelect
            name="difficulty"
            label="Tingkat kesulitan"
            options={DIFFICULTY_OPTIONS}
            allowClear={false}
            showSearch={false}
            rules={[required('Tingkat kesulitan')]}
          />
          <FSelect
            name="used_for"
            label="Digunakan untuk"
            mode="multiple"
            options={usedFor}
            showSearch={false}
            rules={[{ required: true, type: 'array', min: 1, message: 'Pilih minimal satu' }]}
          />
          <FSwitch name="active" label="Soal aktif" />
        </FieldGrid>

        <h3 className="section-title">Penempatan</h3>
        <PlacementFields form={form} />
      </Body>
    </FForm>
  )
}
