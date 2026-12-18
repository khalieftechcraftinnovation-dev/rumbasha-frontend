// Chip abu-abu kecil (kategori, jenis, sumber) memakai Tag antd, sama seperti Tag lama di common.
import { Tag } from 'antd'
import styled from 'styled-components'

const Chip = styled(Tag)`
  display: inline-flex;
  margin: 0;
  border: 0;
  border-radius: 8px;
  padding-inline: 8px;
  padding-block: 2px;
  font-size: 12px;
  line-height: ${1 / 0.75};
  font-weight: 600;
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.ink2};
`

export default function DataTag({ children, className }) {
  return (
    <Chip bordered={false} className={className}>
      {children}
    </Chip>
  )
}
