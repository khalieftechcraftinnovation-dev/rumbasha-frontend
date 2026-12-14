import styled from 'styled-components'

const Wrapper = styled.span`
  gap: 12px;
  margin-left: auto;
  display: flex;
  font-size: 12px;
  line-height: ${1 / 0.75};
  flex-shrink: 0;
  color: ${({ theme }) => theme.colors.subtle};
`

export default function Counts({ pdf, soal, img }) {
  return (
    <Wrapper>
      <span>{pdf} PDF</span>
      <span>{soal} soal</span>
      <span>{img} gambar</span>
    </Wrapper>
  )
}
