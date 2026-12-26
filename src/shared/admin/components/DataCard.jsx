// Kartu putih berbayang memakai Card antd, tampilannya sama dengan Card di shared/ui.
// Padding diatur pemanggil lewat className / styled(DataCard), seperti sebelumnya.
import { Card } from 'antd'
import styled from 'styled-components'

const DataCard = styled(Card)`
  &.ant-card {
    border-radius: 20px;
    border: 1px solid ${({ theme }) => theme.colors.border2};
    background-color: ${({ theme }) => theme.colors.card};
    box-shadow: 0 8px 24px 0 #0e11680f;
  }
  & > .ant-card-body {
    padding: 0;
  }
`

export default DataCard
