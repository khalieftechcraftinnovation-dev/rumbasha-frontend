// Titik + label status (mis. Aktif / Draft) memakai Badge antd, sama seperti Status lama di shared/ui.
import { Badge } from 'antd'
import styled from 'styled-components'

import { theme } from '@/styles/theme'

const c = theme.colors

// tone: [warna teks, warna titik]
const TONES = {
  success: [c.successInk, c.success],
  muted: [c.subtle, c.faint],
  warning: [c.warningInk, c.warning],
  danger: [c.destructiveInk, c.destructive]
}

const Box = styled.span`
  white-space: nowrap;
  .ant-badge-status-dot {
    width: 6px;
    height: 6px;
  }
  .ant-badge-status-text {
    margin-inline-start: 6px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ $ink }) => $ink};
  }
`

export default function DataStatus({ tone = 'success', children }) {
  const [ink, dot] = TONES[tone] ?? TONES.muted
  return (
    <Box $ink={ink}>
      <Badge color={dot} text={children} />
    </Box>
  )
}
