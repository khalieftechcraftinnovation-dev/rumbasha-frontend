// Tombol Edit + Hapus pada baris tabel (Button antd), tampilannya sama seperti RowActions lama.
// editTo: tautan halaman edit; onEdit: handler klik (bila tidak ada halaman); onDelete: tampilkan konfirmasi dulu.
import { Button } from 'antd'
import { useNavigate } from 'react-router-dom'
import styled from 'styled-components'

import { Icon } from '@/shared/ui'

import useConfirmDelete from './useConfirmDelete'

const Box = styled.div`
  gap: 6px;
  display: flex;
  align-items: center;
  justify-content: flex-end;

  .action-edit.ant-btn {
    height: 32px;
    gap: 6px;
    border-radius: 16px;
    padding-inline: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .action-edit.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.primarySoftHover};
    color: ${({ theme }) => theme.colors.primary};
  }
  .action-delete.ant-btn {
    width: 32px;
    min-width: 32px;
    height: 32px;
    border-radius: 9999px;
    padding: 0;
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
    color: ${({ theme }) => theme.colors.destructive};
  }
  .action-delete.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.destructiveSoftHover};
    color: ${({ theme }) => theme.colors.destructive};
  }
  .action-icon {
    width: 14px;
    height: 14px;
  }
`

export default function DataActions({ what, editTo, onEdit, onDelete }) {
  const navigate = useNavigate()
  const confirmDelete = useConfirmDelete()
  return (
    <Box>
      {editTo ? (
        <Button
          type="text"
          href={editTo}
          className="action-edit"
          icon={<Icon name="pencil" className="action-icon" />}
          onClick={(e) => {
            e.preventDefault()
            navigate(editTo)
          }}
        >
          Edit
        </Button>
      ) : (
        onEdit && (
          <Button
            type="text"
            className="action-edit"
            icon={<Icon name="pencil" className="action-icon" />}
            onClick={onEdit}
          >
            Edit
          </Button>
        )
      )}
      {onDelete && (
        <Button
          type="text"
          shape="circle"
          aria-label={`Hapus ${what}`}
          className="action-delete"
          icon={<Icon name="trash" className="action-icon" />}
          onClick={() => confirmDelete({ what, onOk: onDelete })}
        />
      )}
    </Box>
  )
}
