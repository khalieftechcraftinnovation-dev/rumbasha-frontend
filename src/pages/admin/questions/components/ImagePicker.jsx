import { Button } from 'antd'
import styled from 'styled-components'

import DataModal from '@/shared/admin/components/DataModal'
import * as db from '@/shared/store'
import { up } from '@/styles/theme'

const Wrapper = styled.div`
  gap: 12px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  ${up.sm} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .pick.ant-btn {
    padding: 8px;
    height: auto;
    display: block;
    border-radius: 16px;
    border: 1px solid ${({ theme }) => theme.colors.border2};
    background-color: transparent;
    text-align: left;
    white-space: normal;
    font-weight: 400;
    box-shadow: none;
  }
  .pick.ant-btn:not(:disabled):hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background-color: transparent;
  }
  .pick-frame {
    border-radius: 12px;
    display: grid;
    aspect-ratio: 4/3;
    background-color: ${({ theme }) => theme.colors.surface};
    overflow: hidden;
    place-items: center;
  }
  .pick-image {
    background-color: #fff;
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
  }
  .pick-name {
    margin-top: 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`

export default function ImagePicker({ open, onClose, onPick }) {
  const images = db.useDb('images')
  return (
    <DataModal
      open={open}
      onClose={onClose}
      size="lg"
      title="Pilih gambar"
      description="Dari menu Image. Upload gambar baru di menu Image dulu."
    >
      <Wrapper>
        {images.map((i) => (
          <Button
            key={i.id}
            type="text"
            onClick={() => {
              onPick(i.id)
              onClose()
            }}
            className="pick"
          >
            <div className="pick-frame">
              <img src={i.src} alt="" className="pick-image" />
            </div>
            <p className="pick-name">{i.file}</p>
          </Button>
        ))}
      </Wrapper>
    </DataModal>
  )
}
