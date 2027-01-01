// Form satu soal: field mengikuti body POST /questions. Dipakai untuk preview import (perubahan langsung
// dicatat ke daftar baris lewat onChange) dan untuk tambah/edit manual (pemanggil memegang `form` dan
// membaca nilainya saat simpan; manual membuka pilihan jenis isian).
import { useEffect, useMemo, useState } from 'react'
import styled from 'styled-components'

import {
  FForm,
  FFormula,
  FieldGrid,
  FInputNumber,
  FItem,
  Form,
  FRichText,
  FSelect,
  FSwitch,
  fullWidth,
  useForm,
  useWatch
} from '@/components/form'
import ImagePicker from '@/shared/admin/components/ImagePicker'
import PlacementFields, { clearPlacementBelow } from '@/shared/admin/components/PlacementFields'
import { Button, cx, Icon } from '@/shared/ui'
import { storagePath } from '@/utils/url'

import TableField from '../components/TableField'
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
  /* Tinggi kolom isian = controlHeight antd (44px): huruf dan tombol kanan dipusatkan terhadapnya */
  .option-side {
    gap: 8px;
    height: 44px;
    display: flex;
    flex-shrink: 0;
    align-items: center;
  }
  .option-row .tf-item.ant-form-item {
    flex: 0 0 auto;
    position: relative;
  }
  /* Pesan error kunci tampil di bawah tombol tanpa menggeser tinggi baris */
  .tf-item .ant-form-item-explain {
    position: absolute;
    top: calc(100% + 2px);
    right: 0;
    font-size: 12px;
    white-space: nowrap;
  }
  .tf-item.ant-form-item-has-error .tf-toggle {
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.destructive};
  }
  .option-row:has(.tf-item .ant-form-item-explain-error) {
    margin-bottom: 32px;
  }
  .tf-toggle {
    padding: 3px;
    gap: 2px;
    display: inline-flex;
    flex-shrink: 0;
    border-radius: 9999px;
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .tf-btn {
    border: 0;
    height: 30px;
    padding-inline: 14px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 600;
    border-radius: 9999px;
    background-color: transparent;
    color: ${({ theme }) => theme.colors.subtle};
    transition:
      background-color 0.15s,
      color 0.15s;
  }
  .tf-btn:hover {
    color: ${({ theme }) => theme.colors.ink};
  }
  .tf-btn.is-true,
  .tf-btn.is-true:hover {
    background-color: ${({ theme }) => theme.colors.success};
    color: #ffffff;
  }
  .tf-btn.is-false,
  .tf-btn.is-false:hover {
    background-color: ${({ theme }) => theme.colors.destructive};
    color: #ffffff;
  }
  .option-image {
    gap: 4px;
    display: flex;
    flex-shrink: 0;
    align-items: center;
  }
  .option-thumb {
    border-radius: 8px;
    width: 32px;
    height: 32px;
    background-color: ${({ theme }) => theme.colors.surface};
    object-fit: contain;
  }
  .option-hint {
    margin: 0 0 10px;
    font-size: 13px;
    line-height: ${1.25 / 0.8125};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .option-row .option-key {
    margin-top: 6px;
  }
  button.option-key {
    border: 0;
    cursor: pointer;
    transition:
      background-color 0.15s,
      color 0.15s;
  }
  button.option-key:hover {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .option-key.is-key,
  button.option-key.is-key:hover {
    background-color: ${({ theme }) => theme.colors.success};
    color: #ffffff;
  }
  .key-badge {
    gap: 4px;
    height: 32px;
    padding-inline: 10px;
    display: inline-flex;
    flex-shrink: 0;
    font-size: 13px;
    font-weight: 600;
    align-items: center;
    border-radius: 9999px;
    background-color: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.successInk};
  }
  .key-badge-icon {
    width: 14px;
    height: 14px;
  }
  .key-error .ant-form-item-explain-error {
    margin-bottom: 12px;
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
    background-color: #fff;
    border-radius: 8px;
    width: 64px;
    height: 64px;
    background-color: ${({ theme }) => theme.colors.surface};
    object-fit: contain;
  }
  .attached {
    margin: 0;
    font-size: 13px;
    line-height: ${1.25 / 0.8125};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const required = (label) => ({ required: true, message: `${label} wajib diisi` })
// Panjang dihitung dari string tersimpan (termasuk kode rumus dan format)
const maxText = (max) => ({ max, message: `Maksimal ${max} karakter` })
/** Kunci satu pernyataan: value true/false, undefined = belum dipilih. Dipasang di Form.Item. */
function TrueFalseKey({ value, onChange, id, label }) {
  return (
    <span id={id} className="tf-toggle" role="group" aria-label={label}>
      <button
        type="button"
        className={cx('tf-btn', value === true && 'is-true')}
        aria-pressed={value === true}
        onClick={() => onChange?.(true)}
      >
        Benar
      </button>
      <button
        type="button"
        className={cx('tf-btn', value === false && 'is-false')}
        aria-pressed={value === false}
        onClick={() => onChange?.(false)}
      >
        Salah
      </button>
    </span>
  )
}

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

  // preserve: field ini tidak punya Form.Item sendiri, jadi tanpa preserve nilainya tidak ikut terbaca
  const watched = { form, preserve: true }
  const options = useWatch('options', watched) ?? initial.options
  const inputType = useWatch('input_type', form) ?? initial.input_type

  const [picking, setPicking] = useState(false)
  const imageId = useWatch('image_id', watched)
  const imageUrl = useWatch('image_url', watched)
  const preview = useWatch('image_preview', watched)
  // Gambar dari library, atau link luar peninggalan soal lama (kolom link sudah dihapus dari form)
  const attachedSrc = imageId ? storagePath(preview?.url) : imageUrl || null
  const chooseImage = (image) => {
    // Satu gambar per soal: memilih atau melepas gambar library juga mengosongkan link lama
    form.setFieldsValue({
      image_id: image?.id ?? null,
      image_preview: image ?? null,
      image_url: ''
    })
    commit()
  }
  // Gambar opsi jawaban: hanya dari Image Library (backend menyimpan image_id per opsi)
  const [pickingOption, setPickingOption] = useState(null)
  const chooseOptionImage = (index, image) => {
    form.setFieldValue(['options', index, 'image_id'], image?.id ?? null)
    form.setFieldValue(['options', index, 'image_preview'], image ?? null)
    // Opsi yang tadinya kosong dan sudah ditandai merah ikut dicek ulang
    const content = ['options', index, 'content']
    if (form.getFieldError(content).length) form.validateFields([content]).catch(() => {})
    commit()
  }
  const commit = () => onChange?.(form.getFieldsValue(true))
  // Tambah/hapus opsi lewat Form.List: catat setelah store form selesai diperbarui
  const commitSoon = () => Promise.resolve().then(commit)

  // Pratinjau import: baris dari Excel sudah berisi kesalahan, jadi field yang bermasalah ditandai
  // langsung (aturan form dulu, lalu error dari backend). Form tambah/edit manual tidak: aturannya baru
  // aktif saat Simpan ditekan atau isinya diubah.
  useEffect(() => {
    if (manual) return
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

  // Kunci jawaban PG / PG kompleks: klik huruf opsi (PG: satu kunci, PG kompleks: boleh banyak)
  const keyed = type === 'single_choice' || type === 'multiple_choice'
  const correctIndex = useWatch('correct_index', form) ?? initial.correct_index
  const correctIndexes = useWatch('correct_indexes', form) ?? initial.correct_indexes
  const isKey = (i) =>
    type === 'single_choice' ? correctIndex === i : (correctIndexes ?? []).includes(i)
  const toggleKey = (i) => {
    if (type === 'single_choice') {
      form.setFieldValue('correct_index', i)
      form.setFields([{ name: 'correct_index', errors: [] }])
    } else {
      const now = form.getFieldValue('correct_indexes') ?? []
      form.setFieldValue(
        'correct_indexes',
        (now.includes(i) ? now.filter((k) => k !== i) : [...now, i]).sort((a, b) => a - b)
      )
      form.setFields([{ name: 'correct_indexes', errors: [] }])
    }
    commit()
  }

  const usedFor = [
    ...USED_FOR_OPTIONS,
    ...(row.used_for ?? [])
      .filter((v) => !USED_FOR_OPTIONS.some((o) => o.value === v))
      .map((v) => ({ value: v, label: v }))
  ]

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
          <FRichText
            name="question"
            label="Pertanyaan"
            style={fullWidth}
            extra="Tampil seperti di layar siswa. Klik rumus untuk mengubahnya."
            rules={[required('Pertanyaan'), maxText(5000)]}
          />
          <FFormula
            name="formula"
            label="Rumus"
            raw
            rows={2}
            maxLength={2000}
            extra="Opsional. Tulis rumusnya saja tanpa tanda $; tampil setelah teks pertanyaan."
            style={fullWidth}
          />
        </FieldGrid>
        <div className="image-pick">
          <Button variant="outline" size="sm" onClick={() => setPicking(true)}>
            <Icon name="image-plus" /> {attachedSrc ? 'Ganti gambar' : 'Pilih dari Image Library'}
          </Button>
          {attachedSrc && (
            <>
              <img src={attachedSrc} alt="" className="image-thumb" />
              <span className="attached">
                {imageId ? (preview?.name ?? 'Gambar dari Image Library') : 'Gambar dari link luar'}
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
          placement={form.getFieldValue('placement')}
          onClose={() => setPicking(false)}
          onPick={chooseImage}
        />
        <ImagePicker
          open={pickingOption !== null}
          category="question"
          placement={form.getFieldValue('placement')}
          onClose={() => setPickingOption(null)}
          onPick={(image) => chooseOptionImage(pickingOption, image)}
        />
        <FItem
          name="table"
          label="Tabel"
          extra="Opsional. Tampil di bawah teks pertanyaan. Sel boleh berisi rumus di antara tanda $ … $."
        >
          <TableField />
        </FItem>

        <h3 className="section-title">Jawaban</h3>
        {choice && (
          <>
            {keyed && (
              <p className="option-hint">
                {type === 'single_choice'
                  ? 'Klik huruf untuk jadikan kunci.'
                  : 'Klik huruf untuk menandai kunci, boleh lebih dari satu. Semua kunci harus dipilih siswa untuk mendapat nilai.'}
              </p>
            )}
            <Form.List name="options">
              {(fields, { add, remove }) => (
                <>
                  {fields.map((f, i) => (
                    <div className="option-row" key={f.key}>
                      {keyed ? (
                        <button
                          type="button"
                          className={cx('option-key', isKey(i) && 'is-key')}
                          aria-pressed={isKey(i)}
                          aria-label={`Jadikan opsi ${KEYS[i]} kunci jawaban`}
                          title="Klik untuk jadikan kunci"
                          onClick={() => toggleKey(i)}
                        >
                          {KEYS[i]}
                        </button>
                      ) : (
                        <span className="option-key">{KEYS[i]}</span>
                      )}
                      <FRichText
                        multiline={false}
                        name={[f.name, 'content']}
                        aria-label={`Opsi ${KEYS[i]}`}
                        placeholder={type === 'true_false' ? 'Pernyataan' : `Opsi ${KEYS[i]}`}
                        rules={[
                          ({ getFieldValue }) => ({
                            validator: (_, value) =>
                              String(value ?? '').trim() ||
                              getFieldValue(['options', f.name, 'image_id'])
                                ? Promise.resolve()
                                : Promise.reject(
                                    new Error(
                                      type === 'true_false'
                                        ? 'Isi pernyataan atau pilih gambar'
                                        : 'Isi opsi atau pilih gambar'
                                    )
                                  )
                          })
                        ]}
                      />
                      <span className="option-side">
                        <span className="option-image">
                          {options[i]?.image_id ? (
                            <>
                              {options[i].image_preview?.url && (
                                <img
                                  src={storagePath(options[i].image_preview.url)}
                                  alt=""
                                  className="option-thumb"
                                />
                              )}
                              <Button
                                variant="ghost"
                                size="sm"
                                title={options[i].image_preview?.name ?? 'Lepas gambar'}
                                aria-label={`Lepas gambar opsi ${KEYS[i]}`}
                                onClick={() => chooseOptionImage(i, null)}
                              >
                                <Icon name="x" />
                              </Button>
                            </>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              title="Pilih gambar dari Image Library"
                              aria-label={`Pilih gambar opsi ${KEYS[i]}`}
                              onClick={() => setPickingOption(i)}
                            >
                              <Icon name="image-plus" />
                            </Button>
                          )}
                        </span>
                        {type === 'true_false' && (
                          <Form.Item
                            name={[f.name, 'correct']}
                            className="tf-item"
                            rules={[
                              {
                                validator: (_, v) =>
                                  typeof v === 'boolean'
                                    ? Promise.resolve()
                                    : Promise.reject(new Error('Pilih Benar atau Salah'))
                              }
                            ]}
                          >
                            <TrueFalseKey label={`Kunci ${KEYS[i]}`} />
                          </Form.Item>
                        )}
                        {keyed && isKey(i) && (
                          <span className="key-badge">
                            <Icon name="check" className="key-badge-icon" /> Kunci
                          </span>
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
                      </span>
                    </div>
                  ))}
                  {fields.length < MAX_OPTIONS && (
                    <div className="option-actions">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          // Benar/Salah: kunci kosong dulu, admin wajib memilih
                          add({
                            content: '',
                            image_id: null,
                            correct: type === 'true_false' ? undefined : false
                          })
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
              <Form.Item
                name="correct_index"
                className="key-error"
                rules={[
                  { required: true, message: 'Pilih kunci jawaban: klik huruf opsi yang benar' }
                ]}
              >
                <input type="hidden" />
              </Form.Item>
            )}
            {type === 'multiple_choice' && (
              <Form.Item
                name="correct_indexes"
                className="key-error"
                rules={[
                  {
                    required: true,
                    type: 'array',
                    min: 1,
                    message: 'Pilih minimal satu kunci jawaban: klik huruf opsi yang benar'
                  }
                ]}
              >
                <input type="hidden" />
              </Form.Item>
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
          <FRichText
            name="explanation"
            label="Pembahasan"
            style={fullWidth}
            rules={[required('Pembahasan'), maxText(5000)]}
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
