// Tombol ikon bulat (naik/turun/hapus/tutup) memakai Button antd; hover abu-abu atau merah lembut.
// icon: nama ikon di shared/ui/Icon; size: diameter tombol (px); danger: hover merah (untuk hapus).
import { Button } from 'antd'
import styled from 'styled-components'

import { Icon } from '@/shared/ui'

const Btn = styled(Button)`
  &.ant-btn {
    width: ${({ $size }) => $size}px;
    min-width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;
    border-radius: 9999px;
    padding: 0;
    flex-shrink: 0;
    color: ${({ $ink, theme }) => theme.colors[$ink]};
  }
  &.ant-btn:not(:disabled):hover,
  &.ant-btn:not(:disabled):active {
    background-color: ${({ $danger, theme }) =>
      $danger ? theme.colors.destructiveSoft : theme.colors.surface};
    color: ${({ $danger, $ink, theme }) =>
      $danger ? theme.colors.destructive : theme.colors[$ink]};
  }
  &.ant-btn:disabled {
    opacity: 0.3;
    background-color: transparent;
  }
  .icon-button-icon {
    width: ${({ $icon }) => $icon}px;
    height: ${({ $icon }) => $icon}px;
  }
`

export default function IconButton({
  icon,
  label,
  size = 32,
  iconSize = 16,
  danger = false,
  ink = 'subtle',
  ...rest
}) {
  return (
    <Btn
      type="text"
      shape="circle"
      aria-label={label}
      $size={size}
      $icon={iconSize}
      $danger={danger}
      $ink={ink}
      icon={<Icon name={icon} className="icon-button-icon" />}
      {...rest}
    />
  )
}
