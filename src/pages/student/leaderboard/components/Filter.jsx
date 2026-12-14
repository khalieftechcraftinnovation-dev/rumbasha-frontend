import styled from 'styled-components'

import { Icon, MenuSelect } from '@/shared/ui'

const Wrapper = styled.span`
  display: inline-flex;
  .filter-field {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .filter-caret {
    width: 14px;
    height: 14px;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function Filter({ label, value, onChange, options }) {
  return (
    <Wrapper>
      <MenuSelect
        value={value}
        options={options.map(([v, text]) => ({ value: v, label: text }))}
        onChange={onChange}
        aria-label={label}
        className="filter-field"
      >
        {options.find(([v]) => v === value)?.[1] ?? label}
        <Icon name="chevron-down" className="filter-caret" />
      </MenuSelect>
    </Wrapper>
  )
}
