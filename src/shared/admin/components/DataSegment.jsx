// Tab segmen berbasis antd Segmented, tampilannya disamakan dengan Segment lama (shared/ui).
// items: [{ key, label, to? }]; item dengan `to` menjadi tautan, selain itu memanggil onChange(key).
import { ConfigProvider, Segmented } from 'antd'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { theme } from '@/styles/theme'

const c = theme.colors

const segmentTheme = {
  components: {
    Segmented: {
      trackBg: c.surface,
      trackPadding: 4,
      itemColor: c.subtle,
      itemHoverColor: c.ink,
      itemHoverBg: 'transparent',
      itemSelectedBg: '#ffffff',
      itemSelectedColor: c.ink
    }
  }
}

const Box = styled.div`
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

export default function DataSegment({ items, value, onChange, className, size = 'sm' }) {
  const options = items.map((i) => ({
    value: i.key,
    label: i.to ? (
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
    <ConfigProvider theme={segmentTheme}>
      <Box ref={box} className={className} $lg={size === 'lg'}>
        <Segmented block value={value} options={options} onChange={(key) => onChange?.(key)} />
      </Box>
    </ConfigProvider>
  )
}
