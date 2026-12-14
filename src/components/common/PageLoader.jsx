import { Spin } from 'antd'
import styled from 'styled-components'

const Wrap = styled.div`
  min-height: 60vh;
  display: grid;
  place-items: center;
`

export default function PageLoader() {
  return (
    <Wrap>
      <Spin size="large" />
    </Wrap>
  )
}
