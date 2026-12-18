// Pembahasan soal benar/salah: kunci dan jawaban siswa per pernyataan.
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { OptionImage } from '@/shared/components/Question'
import { Badge, cx } from '@/shared/ui'

const Wrapper = styled.div`
  gap: 8px;
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  .statement {
    border-radius: 16px;
    padding: 12px;
    gap: 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    border-width: 1px;
  }
  .statement.is-ok {
    border-color: ${({ theme }) => theme.colors.success};
    background-color: ${({ theme }) => theme.colors.successSoft};
  }
  .statement.is-wrong {
    border-color: ${({ theme }) => theme.colors.destructive};
    background-color: ${({ theme }) => theme.colors.destructiveSoft};
  }
  .statement.is-empty {
    border-color: ${({ theme }) => theme.colors.border2};
    background-color: ${({ theme }) => theme.colors.surface};
  }
  .statement-text {
    min-width: 200px;
    gap: 6px;
    display: flex;
    flex: 1 1 0%;
    flex-direction: column;
    color: ${({ theme }) => theme.colors.ink};
  }
  .statement-badges {
    gap: 6px;
    display: flex;
  }
`

const word = (v) => (v ? 'Benar' : 'Salah')

export default function Statements({ statements }) {
  return (
    <Wrapper>
      {statements.map((s, i) => {
        const tone = s.mine === null ? 'is-empty' : s.mine === s.key ? 'is-ok' : 'is-wrong'
        return (
          <div key={i} className={cx('statement', tone)}>
            <span className="statement-text">
              <MathText text={s.text} />
              {s.src && <OptionImage src={s.src} />}
            </span>
            <span className="statement-badges">
              <Badge variant="success">Kunci: {word(s.key)}</Badge>
              <Badge
                variant={tone === 'is-ok' ? 'success' : tone === 'is-wrong' ? 'danger' : undefined}
              >
                Kamu: {s.mine === null ? '–' : word(s.mine)}
              </Badge>
            </span>
          </div>
        )
      })}
    </Wrapper>
  )
}
