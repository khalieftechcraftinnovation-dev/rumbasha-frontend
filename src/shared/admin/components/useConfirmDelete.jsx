// Konfirmasi hapus memakai Modal antd (pengganti ConfirmDelete lama).
import { App } from 'antd'

import { theme } from '@/styles/theme'

import { DIALOG_WIDTH, dialogButton, dialogStyles } from './dialogStyle'

const c = theme.colors

/** const confirmDelete = useConfirmDelete(); confirmDelete({ what: 'akun Budi', onOk }) */
export default function useConfirmDelete() {
  const { modal } = App.useApp()
  return ({ what, onOk }) =>
    modal.confirm({
      title: <span style={{ fontSize: 18, fontWeight: 600, color: c.ink }}>Hapus {what}?</span>,
      content: (
        <span style={{ fontSize: 14, color: c.subtle }}>
          Data yang dihapus tidak bisa dikembalikan.
        </span>
      ),
      icon: null,
      centered: true,
      width: DIALOG_WIDTH.sm,
      okText: 'Hapus',
      cancelText: 'Batal',
      okButtonProps: { danger: true, style: dialogButton },
      cancelButtonProps: { style: dialogButton },
      styles: dialogStyles,
      onOk
    })
}
