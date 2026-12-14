import styled from 'styled-components'

import Block from '@/shared/admin/components/Block'
import HierarchyFields from '@/shared/admin/components/HierarchyFields'
import { Checkbox, Field, Select } from '@/shared/ui'
import { up } from '@/styles/theme'

const Wrapper = styled.div`
  gap: 16px;
  margin-top: 16px;
  display: grid;
  ${up.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .usage-title {
    margin-bottom: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .usage-list {
    gap: 16px;
    display: flex;
    flex-wrap: wrap;
  }
`

const USAGE = ['Daily Quiz', 'Uji Kom', 'Tryout', 'RUMATH']

export default function PlacementSection({ meta, setMeta, usage, setUsage }) {
  return (
    <Block title="Letak soal" hint="Hirarki mapel. Dipakai untuk generate Daily Quiz otomatis.">
      <HierarchyFields value={meta} onChange={setMeta} deep />
      <Wrapper>
        <Field label="Level" htmlFor="level">
          <Select
            value={meta.level}
            onChange={(e) => setMeta({ ...meta, level: e.target.value })}
            options={['Mudah', 'Sedang', 'Sulit']}
          />
        </Field>
        <div>
          <p className="usage-title">Dipakai untuk</p>
          <div className="usage-list">
            {USAGE.map((u) => (
              <Checkbox
                key={u}
                label={u}
                checked={usage.includes(u)}
                onChange={(e) =>
                  setUsage(e.target.checked ? [...usage, u] : usage.filter((v) => v !== u))
                }
              />
            ))}
          </div>
        </div>
      </Wrapper>
    </Block>
  )
}
