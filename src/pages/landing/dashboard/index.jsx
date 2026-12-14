import { LogoutOutlined } from '@ant-design/icons'
import { Alert, Avatar, Tag } from 'antd'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import { Container, OutlineButton, Section, Title } from '@/components/common/Layout.styles'
import { useAuth } from '@/context/AuthContext'
import useDocumentTitle from '@/hooks/useDocumentTitle'
// import useFetch from '@/hooks/useFetch'
// import { dashboardService } from '@/services'
import { USE_MOCK } from '@/services/api'

// import AdminStats from './components/AdminStats'
// import StudentStats from './components/StudentStats'
import { Head } from './styles'

export default function DashboardPage() {
  const { t } = useTranslation()
  useDocumentTitle('dashboard')
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  // Dimatikan sementara: backend belum punya GET /dashboard (404)
  // const { data, loading } = useFetch(() => dashboardService.get(), [])
  const isAdmin = user?.role === 'admin'

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <Section $pad="48px">
      <Container>
        <Head>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <Avatar size={56} style={{ background: '#4B45B5', fontSize: 22 }}>
              {user?.name?.[0]}
            </Avatar>
            <div>
              <Title $size={28}>{t('dashboard.hello', { name: user?.name })}</Title>
              <Tag color={isAdmin ? 'purple' : 'orange'} style={{ marginTop: 6 }}>
                {t(`dashboard.role.${user?.role}`)}
              </Tag>
            </div>
          </div>
          <OutlineButton icon={<LogoutOutlined />} onClick={handleLogout}>
            {t('dashboard.logout')}
          </OutlineButton>
        </Head>

        {USE_MOCK && (
          <Alert
            type="info"
            showIcon
            message={t('dashboard.adminNote')}
            style={{ marginBottom: 24, borderRadius: 12 }}
          />
        )}

        {/* Ikut dimatikan selama GET /dashboard belum ada (aktifkan lagi import Skeleton)
        {loading || !data ? (
          <Skeleton active paragraph={{ rows: 6 }} />
        ) : isAdmin ? (
          <AdminStats data={data} />
        ) : (
          <StudentStats data={data} />
        )}
        */}
      </Container>
    </Section>
  )
}
