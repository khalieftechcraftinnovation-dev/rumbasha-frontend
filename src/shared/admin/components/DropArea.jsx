// Area unggah (klik atau seret) berbasis Upload.Dragger antd. File diproses pemanggil lewat onFiles,
// tidak ada unggahan otomatis. tone: 'neutral' (garis tebal, abu) | 'primary' (garis tipis, ungu).
import { Upload } from 'antd'
import styled from 'styled-components'

import { Icon } from '@/shared/ui'

const Box = styled.div`
  .ant-upload-wrapper .ant-upload-drag {
    border-radius: 16px;
    border: ${({ $tone }) => ($tone === 'primary' ? '1px' : '2px')} dashed
      ${({ $tone, theme }) => ($tone === 'primary' ? theme.colors.appBorder : theme.colors.borderStrong)};
    background-color: transparent;
  }
  .ant-upload-wrapper .ant-upload-drag:not(.ant-upload-disabled):hover {
    border-color: ${({ $tone, theme }) => ($tone === 'primary' ? theme.colors.appBorder : theme.colors.borderStrong)};
    background-color: ${({ $tone, theme }) => ($tone === 'primary' ? 'transparent' : theme.colors.sidebar)};
  }
  .ant-upload-wrapper .ant-upload-drag.ant-upload-drag-hover:not(.ant-upload-disabled) {
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .ant-upload-wrapper .ant-upload-drag .ant-upload-btn {
    padding-block: ${({ $tone }) => ($tone === 'primary' ? '32px' : '40px')};
    padding-inline: 24px;
  }
  .drop-icon {
    width: 24px;
    height: 24px;
    margin-inline: auto;
    color: ${({ $tone, theme }) => ($tone === 'primary' ? theme.colors.primary : theme.colors.subtle)};
  }
  .drop-title {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ $tone, theme }) => ($tone === 'primary' ? theme.colors.primary : theme.colors.ink)};
  }
  .drop-note {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function DropArea({
  accept,
  multiple = false,
  title,
  note,
  icon = 'file-up',
  tone = 'neutral',
  disabled,
  onFiles
}) {
  // beforeUpload dipanggil per file; seluruh pilihan diteruskan sekali, saat file pertama
  const beforeUpload = (file, list) => {
    if (file === list[0]) onFiles(list)
    return Upload.LIST_IGNORE
  }
  return (
    <Box $tone={tone}>
      <Upload.Dragger
        accept={accept}
        multiple={multiple}
        showUploadList={false}
        beforeUpload={beforeUpload}
        disabled={disabled}
      >
        <Icon name={icon} className="drop-icon" />
        <p className="drop-title">{title}</p>
        {note && <p className="drop-note">{note}</p>}
      </Upload.Dragger>
    </Box>
  )
}
