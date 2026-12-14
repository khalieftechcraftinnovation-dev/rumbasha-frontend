import { ShopOutlined, TeamOutlined, WhatsAppOutlined } from '@ant-design/icons'
import { Col, Row, Statistic } from 'antd'
import { useTranslation } from 'react-i18next'

import { StatCard } from '../styles'

export default function AdminStats({ data }) {
  const { t } = useTranslation()

  return (
    <Row gutter={[20, 20]}>
      <Col xs={24} md={8}>
        <StatCard>
          <Statistic
            title={t('dashboard.leads')}
            value={data.leads}
            prefix={<WhatsAppOutlined />}
          />
        </StatCard>
      </Col>
      <Col xs={24} md={8}>
        <StatCard>
          <Statistic
            title={t('dashboard.students')}
            value={data.students}
            prefix={<TeamOutlined />}
          />
        </StatCard>
      </Col>
      <Col xs={24} md={8}>
        <StatCard>
          <Statistic title={t('nav.branches')} value={data.branches} prefix={<ShopOutlined />} />
        </StatCard>
      </Col>
    </Row>
  )
}
