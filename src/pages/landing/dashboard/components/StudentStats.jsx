import { BookOutlined, CrownOutlined, FireOutlined } from '@ant-design/icons'
import { Col, List, Row, Statistic } from 'antd'
import { useTranslation } from 'react-i18next'

import { StatCard } from '../styles'

export default function StudentStats({ data }) {
  const { t } = useTranslation()

  return (
    <Row gutter={[20, 20]}>
      <Col xs={24} md={6}>
        <StatCard>
          <Statistic
            title={t('dashboard.points')}
            value={data.points}
            prefix={<FireOutlined style={{ color: '#F5862A' }} />}
          />
        </StatCard>
      </Col>
      <Col xs={24} md={6}>
        <StatCard>
          <Statistic
            title={t('dashboard.rank')}
            value={`#${data.rank}`}
            prefix={<CrownOutlined style={{ color: '#4B45B5' }} />}
          />
        </StatCard>
      </Col>
      <Col xs={24} md={6}>
        <StatCard>
          <Statistic
            title={t('dashboard.package')}
            value={data.package}
            valueStyle={{ fontSize: 20 }}
          />
        </StatCard>
      </Col>
      <Col xs={24} md={6}>
        <StatCard>
          <Statistic
            title={t('dashboard.dailyQuiz')}
            value={data.dailyQuiz.remaining}
            suffix={`/ ${data.dailyQuiz.total}`}
          />
        </StatCard>
      </Col>
      <Col span={24}>
        <StatCard>
          <List
            header={<strong>{t('dashboard.modules')}</strong>}
            dataSource={data.modules}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  avatar={<BookOutlined style={{ fontSize: 20, color: '#4B45B5' }} />}
                  title={item}
                />
              </List.Item>
            )}
          />
        </StatCard>
      </Col>
    </Row>
  )
}
