// Preview import user: form yang sama dengan input manual, satu user per halaman (lihat ImportPreview).
import { Navigate, useLocation } from 'react-router-dom'

import { useAuth } from '@/context/AuthContext'
import { userService } from '@/services'
import ImportPreview from '@/shared/admin/components/ImportPreview'

import { manageableRoles } from './constants'
import ImportRowForm, { toRow } from './forms/ImportRowForm'
import { duplicateUsernames, validateRow } from './importRows'

export default function ImportPreviewPage() {
  const { user: me } = useAuth()
  // Hasil cek dibawa dari modal lewat state navigasi; tanpa itu tidak ada yang bisa dipreview
  const users = useLocation().state?.users
  if (!users?.length) return <Navigate to="/admin/users" replace />

  const roles = manageableRoles(me)
  return (
    <ImportPreview
      title="Preview import user"
      desc="Periksa dan ubah data tiap user seperti input manual, lalu unggah sekaligus."
      noun="user"
      collection="users"
      backTo="/admin/users"
      initial={users}
      prepare={duplicateUsernames}
      problemsOf={(row, dupes) => [
        ...validateRow(row, roles),
        ...(dupes[row._key] ? [dupes[row._key]] : [])
      ]}
      rowName={(row) => row.name || row.username}
      toRow={toRow}
      renderForm={({ row, serverErrors, onChange }) => (
        <ImportRowForm row={row} roles={roles} serverErrors={serverErrors} onChange={onChange} />
      )}
      save={(rows) => userService.create({ users: rows })}
    />
  )
}
