import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import DataCard from '@/shared/admin/components/DataCard'
import IconButton from '@/shared/admin/components/IconButton'

import { DIFFICULTY_LABEL } from '../../questions/importQuestions'

const Wrapper = styled(DataCard)`
  padding: 20px;
  .picked-head {
    gap: 8px;
    margin-bottom: 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
  }
  .picked-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .picked-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .picked-levels {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .picked-empty {
    padding-block: 40px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    text-align: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .picked-list {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .picked-item {
    gap: 12px;
    padding-block: 10px;
    display: flex;
    align-items: center;
  }
  .picked-number {
    width: 20px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .picked-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .picked-text {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .picked-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function PickedQuestions({ picked, setPicked }) {
  const countLevel = (l) => picked.filter((item) => item.difficulty === l).length
  const swap = (i, d) => {
    const next = [...picked]
    ;[next[i], next[i + d]] = [next[i + d], next[i]]
    setPicked(next)
  }

  return (
    <Wrapper>
      <div className="picked-head">
        <div>
          <p className="picked-title">Soal terpilih</p>
          <p className="picked-sub">{picked.length} soal · urutan diacak per siswa</p>
        </div>
        <p className="picked-levels">
          Mudah {countLevel('easy')} · Sedang {countLevel('medium')} · Sulit {countLevel('hard')}
        </p>
      </div>
      {picked.length === 0 && (
        <p className="picked-empty">Belum ada soal. Pilih dari bank soal di samping.</p>
      )}
      <ol className="picked-list">
        {picked.map((item, i) => {
          const { id } = item
          return (
            <li key={id} className="picked-item">
              <span className="picked-number">{i + 1}</span>
              <div className="picked-body">
                <p className="picked-text">
                  {item.text ? <MathText text={item.text} /> : `Soal ${item.code ?? ''}`}
                </p>
                <p className="picked-meta">
                  {[item.code, item.chapter, DIFFICULTY_LABEL[item.difficulty]]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
              <IconButton
                icon="arrow-up"
                size={28}
                iconSize={14}
                label="Naikkan"
                disabled={i === 0}
                onClick={() => swap(i, -1)}
              />
              <IconButton
                icon="arrow-down"
                size={28}
                iconSize={14}
                label="Turunkan"
                disabled={i === picked.length - 1}
                onClick={() => swap(i, 1)}
              />
              <IconButton
                icon="x"
                size={28}
                ink="ink"
                label="Hapus dari quiz"
                onClick={() => setPicked(picked.filter((v) => v.id !== id))}
              />
            </li>
          )
        })}
      </ol>
    </Wrapper>
  )
}
