// Import massal: unggah .xlsx lalu dicek backend. Preview dan koreksi data ada di halaman tersendiri
// (ImportPreviewPage) supaya form tidak sempit.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { userService } from '@/services'
import DataModal from '@/shared/admin/components/DataModal'
import ErrorNote from '@/shared/admin/components/ErrorNote'
import FileDrop from '@/shared/admin/components/FileDrop'
import { Button, Icon } from '@/shared/ui'

const Body = styled.div`
  .import-status {
    margin-top: 12px;
    margin-bottom: 8px;
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .import-errors {
    margin-top: 12px;
    max-height: 240px;
    overflow-y: auto;
  }
`

const lineOf = (e) =>
  e.row ? `Baris ${e.row}${e.column ? `, ${e.column}` : ''}: ${e.message}` : e.message

export default function UserImportDialog({ open, onClose }) {
  const navigate = useNavigate()
  const [users, setUsers] = useState(null) // hasil cek yang siap dipreview
  const [errors, setErrors] = useState([])
  const [busy, setBusy] = useState(false)

  const reset = () => {
    setUsers(null)
    setErrors([])
  }
  const close = () => {
    reset()
    onClose()
  }

  const check = async (file) => {
    reset()
    setBusy(true)
    try {
      const result = await userService.checkImport(file)
      if (result.users?.length) setUsers(result.users)
      else setErrors(['File tidak berisi data user.'])
    } catch (e) {
      setErrors(e.errors?.length ? e.errors.map(lineOf) : [e.message])
    } finally {
      setBusy(false)
    }
  }

  const reject = (text) => {
    reset()
    setErrors([text])
  }

  return (
    <DataModal
      open={open}
      onClose={close}
      title="Import user"
      description="Unduh template, isi (maks. 100 user), lalu unggah kembali sebagai file .xlsx."
    >
      <Body>
        <Button variant="outline" href="/templates/template_user.xlsx">
          <Icon name="file-down" /> Unduh template
        </Button>
        <FileDrop
          extension=".xlsx"
          title="Unggah Excel"
          disabled={busy}
          onFile={check}
          onReject={reject}
        />
        {busy && <p className="import-status">Memproses…</p>}
        {users && (
          <>
            <p className="import-status">{users.length} user lolos pemeriksaan file.</p>
            <Button onClick={() => navigate('/admin/users/import', { state: { users } })}>
              Preview {users.length} user
            </Button>
          </>
        )}
        {errors.length > 0 && (
          <div className="import-errors">
            {errors.map((text, i) => (
              <ErrorNote key={i}>{text}</ErrorNote>
            ))}
          </div>
        )}
      </Body>
    </DataModal>
  )
}
