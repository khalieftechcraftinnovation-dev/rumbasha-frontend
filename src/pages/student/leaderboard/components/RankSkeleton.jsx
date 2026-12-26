import styled from 'styled-components'

import { Bone } from '@/components/common/Skeleton'

const Line = styled.div`
  gap: 12px;
  padding-inline: 12px;
  padding-block: 10px;
  display: flex;
  align-items: center;
  .text {
    min-width: 0;
    flex: 1 1 0%;
    display: grid;
    gap: 6px;
  }
`

/** Kerangka baris peringkat: nomor, avatar, nama + sekolah, poin. */
export default function RankSkeleton({ rows = 3 }) {
  return Array.from({ length: rows }, (_, i) => (
    <Line key={i}>
      <Bone $w="28px" $h="28px" $r="50%" />
      <Bone $w="38px" $h="38px" $r="50%" />
      <div className="text">
        <Bone $w="55%" $h="14px" />
        <Bone $w="35%" $h="10px" />
      </div>
      <Bone $w="40px" $h="16px" />
    </Line>
  ))
}
