import styled from 'styled-components'

/** Grid dua kolom (satu kolom di layar sempit) untuk field antd. */
export const FieldGrid = styled.div`
  display: grid;
  gap: 0 16px;
  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`

/** style untuk field yang memakai lebar penuh di FieldGrid. */
export const fullWidth = { gridColumn: '1 / -1' }

/** ["A","B"] -> [{ value, label }] untuk options Select. */
export const toOptions = (list) => list.map((v) => ({ value: v, label: v }))
