// Dialog admin berbasis Modal antd, tampilannya disamakan dengan Dialog lama (shared/ui):
// judul + deskripsi di kepala, tombol tutup bulat, footer rata kanan.
import { Modal } from 'antd'
import styled, { createGlobalStyle } from 'styled-components'

import { Icon } from '@/shared/ui'

import { DIALOG_WIDTH, dialogStyles } from './dialogStyle'

const Global = createGlobalStyle`
  .data-modal .ant-modal-close {
    top: 20px;
    inset-inline-end: 20px;
    width: 32px;
    height: 32px;
    border-radius: 9999px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .data-modal .ant-modal-close:hover {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .data-modal .modal-close-icon {
    width: 16px;
    height: 16px;
  }
`

const Head = styled.div`
  .modal-title {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .modal-desc {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

/** size: 'sm' | 'md' | 'lg'; footer: node (rata kanan) atau kosong. */
export default function DataModal({
  open,
  onClose,
  title,
  description,
  size = 'md',
  footer,
  children,
  ...rest
}) {
  return (
    <>
      <Global />
      <Modal
        open={open}
        onCancel={onClose}
        centered
        destroyOnClose
        rootClassName="data-modal"
        width={DIALOG_WIDTH[size]}
        styles={dialogStyles}
        closeIcon={<Icon name="x" className="modal-close-icon" />}
        footer={footer ?? null}
        title={
          (title || description) && (
            <Head>
              {title && <h2 className="modal-title">{title}</h2>}
              {description && <p className="modal-desc">{description}</p>}
            </Head>
          )
        }
        {...rest}
      >
        {children}
      </Modal>
    </>
  )
}
