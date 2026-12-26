// Tab segmen berbasis antd Segmented, tampilannya disamakan dengan Segment lama (shared/ui).
// items: [{ key, label, to?, disabled? }]; item dengan `to` menjadi tautan, selain itu memanggil
// onChange(key). Item `disabled` tampil abu-abu dan tidak bisa diklik.
import { ConfigProvider, Segmented } from 'antd'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useThemeMode } from '@/context/ThemeModeContext'

const segmentTheme = (c) => ({
  components: {
    Segmented: {
      trackBg: c.surface,
      trackPadding: 4,
      itemColor: c.subtle,
      itemHoverColor: c.ink,
      itemHoverBg: 'transparent',
      itemSelectedBg: c.raised,
      itemSelectedColor: c.ink
    }
  }
})

// Jarak bawaan 16px ke bagian di bawahnya; `flush` untuk tab yang berada di dalam baris/toolbar.
const Box = styled.div`
  margin-bottom: ${({ $flush }) => ($flush ? 0 : 16)}px;
  .ant-segmented {
    border-radius: 21px;
    /* Layar sempit: item tidak dipotong, bar bisa digeser ke samping */
    overflow-x: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .ant-segmented-group {
    width: max-content;
    min-width: 100%;
  }
  .ant-segmented-block .ant-segmented-item {
    flex: 1 0 auto;
    min-width: auto;
  }
  .ant-segmented-item {
    border-radius: 17px;
  }
  .ant-segmented-thumb {
    border-radius: 17px;
    box-shadow: 0 1px 3px 0 #0e11681a;
  }
  .ant-segmented-item-selected {
    box-shadow: 0 1px 3px 0 #0e11681a;
    font-weight: 600;
  }
  .ant-segmented-item-label {
    padding: 0;
    min-height: 0;
    height: ${({ $lg }) => ($lg ? 34 : 32)}px;
    line-height: ${({ $lg }) => ($lg ? 34 : 32)}px;
    font-size: ${({ $lg }) => ($lg ? 14 : 13)}px;
  }
  .segment-label {
    display: block;
    height: 100%;
    padding-inline: 12px;
    white-space: nowrap;
    color: inherit;
  }
`

export default function DataSegment({
  items,
  value,
  onChange,
  className,
  size = 'sm',
  flush = false
}) {
  const { palette } = useThemeMode()
  const options = items.map((i) => ({
    value: i.key,
    disabled: i.disabled,
    label:
      i.to && !i.disabled ? (
        <Link to={i.to} replace className="segment-label">
          {i.label}
        </Link>
      ) : (
        <span className="segment-label">{i.label}</span>
      )
  }))
  const box = useRef(null)
  // Tab aktif yang di luar layar ikut digulir ke dalam bar
  useEffect(() => {
    box.current
      ?.querySelector('.ant-segmented-item-selected')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [value])
  return (
    <ConfigProvider theme={segmentTheme(palette)}>
      <Box ref={box} className={className} $lg={size === 'lg'} $flush={flush}>
        <Segmented block value={value} options={options} onChange={(key) => onChange?.(key)} />
      </Box>
    </ConfigProvider>
  )
}
