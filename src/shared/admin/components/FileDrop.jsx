// Area unggah file: bisa diklik atau diseret. File diolah pemanggil, tidak diunggah otomatis oleh antd.
import { Upload } from 'antd'
import styled from 'styled-components'

import { Icon } from '@/shared/ui'

const Box = styled.div`
  margin-top: 12px;
  .drop-icon {
    width: 24px;
    height: 24px;
    margin-inline: auto;
    color: ${({ theme }) => theme.colors.primary};
  }
  .drop-title {
    margin-top: 8px;
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.primary};
  }
  .drop-hint {
    margin-top: 2px;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

/** extension: mis. ".csv"; onFile(file) untuk file yang cocok, onReject(pesan) untuk yang tidak. */
export default function FileDrop({ extension, title, disabled, onFile, onReject }) {
  // Format dicek di sini: untuk satu file, antd meloloskan file seret-lepas yang tidak cocok `accept`
  const beforeUpload = (file) => {
    if (file.name.toLowerCase().endsWith(extension)) onFile(file)
    else onReject(`File harus berformat ${extension}`)
    return Upload.LIST_IGNORE
  }

  return (
    <Box>
      <Upload.Dragger
        accept={extension}
        showUploadList={false}
        beforeUpload={beforeUpload}
        disabled={disabled}
      >
        <Icon name="file-up" className="drop-icon" />
        <p className="drop-title">{title}</p>
        <p className="drop-hint">Seret file {extension} ke sini, atau klik untuk memilih.</p>
      </Upload.Dragger>
    </Box>
  )
}
