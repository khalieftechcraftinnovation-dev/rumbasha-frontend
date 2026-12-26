import styled from 'styled-components'

import { Bone, SkeletonBox } from '@/components/common/Skeleton'
import { Card } from '@/shared/ui'

const Rows = styled(Card)`
  margin-top: 12px;
  padding-inline: 16px;
  .line {
    padding-block: 14px;
    gap: 12px;
    display: flex;
    align-items: center;
  }
  .text {
    min-width: 0;
    flex: 1 1 0%;
    display: grid;
    gap: 8px;
  }
`

const Block = styled.div`
  margin-top: 24px;
  .stack {
    margin-top: 12px;
    display: grid;
    gap: 8px;
  }
`

/** Kerangka daftar modul. Kelas `bab-grid` memakai gaya halaman Modul supaya kolomnya sama. */
export default function ModuleSkeleton() {
  return (
    <SkeletonBox label="Memuat modul…">
      <Block>
        <Bone $w="140px" $h="18px" />
        <div className="bab-grid">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="stack">
              <Bone $h="112px" $r="16px" />
              <Bone $w="70%" />
              <Bone $h="6px" />
            </div>
          ))}
        </div>
      </Block>
      <Block>
        <Bone $w="180px" $h="18px" />
        <Rows>
          {[0, 1, 2].map((i) => (
            <div key={i} className="line">
              <Bone $w="44px" $h="44px" $r="12px" />
              <div className="text">
                <Bone $w="65%" $h="14px" />
                <Bone $w="40%" />
              </div>
            </div>
          ))}
        </Rows>
      </Block>
    </SkeletonBox>
  )
}
