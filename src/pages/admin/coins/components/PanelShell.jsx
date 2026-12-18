import styled from 'styled-components'

import { FForm } from '@/components/form'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import { Button } from '@/shared/ui'

const Footer = styled.div`
  gap: 8px;
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
`

/** Kerangka satu panel: form + pesan error + tombol. Panel memegang form dan logika simpannya. */
export default function PanelShell({
  form,
  initialValues,
  onFinish,
  lines = [],
  saving,
  submitLabel,
  danger,
  onClose,
  children
}) {
  return (
    <FForm form={form} initialValues={initialValues} onFinish={onFinish}>
      {children}
      {lines.map((text) => (
        <ErrorNote key={text}>{text}</ErrorNote>
      ))}
      <Footer>
        <Button variant="outline" onClick={onClose}>
          Batal
        </Button>
        <Button type="submit" variant={danger ? 'danger' : undefined} disabled={saving}>
          {saving ? 'Menyimpan…' : submitLabel}
        </Button>
      </Footer>
    </FForm>
  )
}
