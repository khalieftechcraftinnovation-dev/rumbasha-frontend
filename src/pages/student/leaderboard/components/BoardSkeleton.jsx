import styled from 'styled-components'

import { Bone, SkeletonBox } from '@/components/common/Skeleton'
import { up } from '@/styles/theme'

import RankSkeleton from './RankSkeleton'

const Podium = styled.div`
  gap: 8px;
  margin-block: 40px 20px;
  display: flex;
  align-items: flex-end;
  ${up.sm} {
    gap: 12px;
  }
  .column {
    min-width: 0;
    flex: 1 1 0%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }
`

// Urutan podium: juara 2, 1, 3 (tinggi balok sama dengan PodiumColumn)
const PODIUM = [
  { avatar: '56px', block: '116px' },
  { avatar: '68px', block: '144px' },
  { avatar: '56px', block: '102px' }
]

export default function BoardSkeleton() {
  return (
    <SkeletonBox label="Memuat peringkat…">
      <Podium>
        {PODIUM.map((p) => (
          <div key={p.block} className="column">
            <Bone $w={p.avatar} $h={p.avatar} $r="50%" />
            <Bone $w="70%" $h="14px" />
            <Bone $w="48px" $h="22px" $r="999px" />
            <Bone $h={p.block} $r="16px 16px 0 0" />
          </div>
        ))}
      </Podium>
      <RankSkeleton rows={5} />
    </SkeletonBox>
  )
}
