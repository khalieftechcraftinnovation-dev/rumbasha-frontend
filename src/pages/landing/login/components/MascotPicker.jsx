import { Select } from 'antd'
import styled from 'styled-components'

import { MASCOTS } from '../hooks/useMascot'

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  color: ${({ theme }) => theme.colors.subtle};

  .picker {
    width: 220px;
  }
  .picker .ant-select-selection-item {
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
`

const OPTIONS = MASCOTS.map((m) => ({ value: m.id, label: m.label }))

export default function MascotPicker({ value, onChange }) {
  return (
    <Wrapper>
      <span>Maskot</span>
      <Select
        className="picker"
        aria-label="Maskot"
        size="small"
        value={value}
        onChange={onChange}
        options={OPTIONS}
      />
    </Wrapper>
  )
}
