import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { Card, Icon } from '@/shared/ui'
import { hover } from '@/styles/theme'

const Wrapper = styled(Card)`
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
  .picked-move {
    border-radius: 9999px;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.subtle};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
    &:disabled {
      opacity: 0.3;
    }
  }
  .move-icon {
    width: 14px;
    height: 14px;
  }
  .picked-remove {
    border-radius: 9999px;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .remove-icon {
    width: 16px;
    height: 16px;
  }
`

export default function PickedQuestions({ picked, setPicked, byId }) {
  const countLevel = (l) => picked.filter((id) => byId.get(id)?.level === l).length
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
          Mudah {countLevel('Mudah')} · Sedang {countLevel('Sedang')} · Sulit {countLevel('Sulit')}
        </p>
      </div>
      {picked.length === 0 && (
        <p className="picked-empty">Belum ada soal. Pilih dari bank soal di samping.</p>
      )}
      <ol className="picked-list">
        {picked.map((id, i) => {
          const item = byId.get(id)
          return (
            <li key={id} className="picked-item">
              <span className="picked-number">{i + 1}</span>
              <div className="picked-body">
                <p className="picked-text">
                  {item ? <MathText text={item.prompt} /> : `Soal #${id}`}
                </p>
                <p className="picked-meta">
                  Q-{1000 + id} · {item?.bab} · {item?.level}
                </p>
              </div>
              <button
                type="button"
                disabled={i === 0}
                onClick={() => swap(i, -1)}
                aria-label="Naikkan"
                className="picked-move"
              >
                <Icon name="arrow-up" className="move-icon" />
              </button>
              <button
                type="button"
                disabled={i === picked.length - 1}
                onClick={() => swap(i, 1)}
                aria-label="Turunkan"
                className="picked-move"
              >
                <Icon name="arrow-down" className="move-icon" />
              </button>
              <button
                type="button"
                onClick={() => setPicked(picked.filter((v) => v !== id))}
                aria-label="Hapus dari quiz"
                className="picked-remove"
              >
                <Icon name="x" className="remove-icon" />
              </button>
            </li>
          )
        })}
      </ol>
    </Wrapper>
  )
}
