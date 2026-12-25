// Dialog formulir generik berbasis Modal + Form antd (pengganti FormDialog di shared/ui).
// fields: [{ name, label, type?: 'text'|'select'|'textarea'|'switch'|'number'|'date'|'password', options, hint, required, wide, placeholder }]
// onSubmit(data) boleh mengembalikan { error } untuk menahan dialog tetap terbuka.
import { useState } from 'react'
import styled from 'styled-components'

import {
  FForm,
  FieldGrid,
  FInput,
  FPassword,
  FSelect,
  FSwitch,
  FTextArea,
  fullWidth,
  useForm,
  useFormSubmit
} from '@/components/form'
import { Button } from '@/shared/ui'

import DataModal from './DataModal'

const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
`

const FormError = styled.p`
  margin-bottom: 16px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.destructive};
`

// Form dipasang hanya saat dialog terbuka, jadi nilai awal & error selalu segar.
function FormBody({ fields, values, onSubmit, onClose, submitLabel }) {
  const [form] = useForm()
  const [error, setError] = useState(null)
  const initialValues = Object.fromEntries(
    fields.map((f) => {
      const value = values?.[f.name]
      if (f.type === 'switch') return [f.name, value === undefined || Boolean(value)]
      if (f.type === 'select')
        return [f.name, value == null || value === '' ? undefined : String(value)]
      return [f.name, value ?? '']
    })
  )
  const finish = (v) => {
    const data = {}
    fields.forEach((f) => {
      data[f.name] = f.type === 'switch' ? Boolean(v[f.name]) : String(v[f.name] ?? '')
    })
    const res = onSubmit(data)
    if (res?.error) setError(res.error)
    else {
      setError(null)
      onClose()
    }
  }
  const { run, formProps } = useFormSubmit(form, finish)
  return (
    <FForm form={form} initialValues={initialValues} {...formProps}>
      <FieldGrid>
        {fields.map((f) => {
          const common = {
            name: f.name,
            label: f.label,
            extra: f.hint,
            style: f.wide || f.type === 'textarea' ? fullWidth : undefined,
            rules: f.required ? [{ required: true, message: `${f.label} wajib diisi` }] : undefined
          }
          if (f.type === 'switch') return <FSwitch key={f.name} {...common} />
          if (f.type === 'select') {
            const options = (f.options ?? []).map((o) =>
              typeof o === 'object'
                ? { value: String(o.value), label: o.label }
                : { value: o, label: o }
            )
            return <FSelect key={f.name} {...common} options={options} placeholder="Pilih" />
          }
          if (f.type === 'textarea')
            return <FTextArea key={f.name} {...common} placeholder={f.placeholder} />
          if (f.type === 'password')
            return <FPassword key={f.name} {...common} placeholder={f.placeholder} />
          return (
            <FInput key={f.name} {...common} type={f.type ?? 'text'} placeholder={f.placeholder} />
          )
        })}
      </FieldGrid>
      {error && <FormError>{error}</FormError>}
      <Footer>
        <Button variant="outline" onClick={onClose}>
          Batal
        </Button>
        <Button onClick={run}>{submitLabel}</Button>
      </Footer>
    </FForm>
  )
}

export default function DataFormDialog({
  open,
  onClose,
  title,
  description,
  fields,
  values,
  onSubmit,
  submitLabel = 'Simpan'
}) {
  return (
    <DataModal open={open} onClose={onClose} title={title} description={description}>
      <FormBody
        fields={fields}
        values={values}
        onSubmit={onSubmit}
        onClose={onClose}
        submitLabel={submitLabel}
      />
    </DataModal>
  )
}
