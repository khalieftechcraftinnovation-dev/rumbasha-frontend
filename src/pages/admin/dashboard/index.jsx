import { Link } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import { useAuth } from '@/context/AuthContext'
import useFetch from '@/hooks/useFetch'
import { adminDashboardService, taskService } from '@/services'
import { Page, PageHeader } from '@/shared/admin/common'
import DataCard from '@/shared/admin/components/DataCard'
import DataSegment from '@/shared/admin/components/DataSegment'
import StatCard from '@/shared/admin/components/StatCard'
import { taskTime, toTask } from '@/shared/admin/tasks'
import { LineChart } from '@/shared/components/charts'
import { Avatar, Button, Icon, useQuery } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

import Trend from './components/Trend'
import { greeting, pick, toChart } from './utils'

const Wrapper = styled.div`
  .stats {
    gap: 16px;
    display: grid;
    ${up.sm} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    ${up.xl} {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
  .score-card {
    padding: 20px;
    margin-top: 20px;
    ${up.sm} {
      padding: 24px;
    }
  }
  .score-head {
    gap: 12px;
    margin-bottom: 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: space-between;
  }
  .panel-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .panel-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .score-range {
    width: 300px;
  }
  .panels {
    gap: 20px;
    margin-top: 20px;
    display: grid;
    ${up.xl} {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }
  .panel {
    padding: 20px;
    ${up.sm} {
      padding: 24px;
    }
  }
  .panel-head {
    margin-bottom: 8px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .panel-link {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.primary};
      }
    }
  }
  .tasks {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .task {
    gap: 12px;
    padding-block: 12px;
    display: flex;
    align-items: center;
  }
  .task-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .task-title {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .task-title.is-done {
    text-decoration-line: line-through;
  }
  .task-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .priority {
    gap: 6px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    align-items: center;
  }
  .priority-dot {
    border-radius: 9999px;
    width: 6px;
    height: 6px;
  }
  .activity-title {
    margin-bottom: 8px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .activities {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .activity {
    gap: 12px;
    padding-block: 12px;
    display: flex;
    align-items: center;
  }
  .activity-avatar {
    width: 32px;
    height: 32px;
  }
  .activity-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .activity-text {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink};
  }
  .activity-name {
    font-weight: 600;
  }
  .activity-date {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }

  .priority.is-high {
    color: ${({ theme }) => theme.colors.destructiveInk};
  }
  .priority.is-medium {
    color: ${({ theme }) => theme.colors.warningInk};
  }
  .priority.is-low {
    color: ${({ theme }) => theme.colors.subtle};
  }
  .is-high .priority-dot {
    background-color: ${({ theme }) => theme.colors.destructive};
  }
  .is-medium .priority-dot {
    background-color: ${({ theme }) => theme.colors.warning};
  }
  .is-low .priority-dot {
    background-color: ${({ theme }) => theme.colors.faint};
  }
`

const PERIODS = { '12m': '12w', '30h': '30d', '7h': '7d' }
const SUBTITLE = {
  '12m': '12 minggu terakhir',
  '30h': '30 hari terakhir',
  '7h': '7 hari terakhir'
}
const nf = (n) => Number(n).toLocaleString('id-ID')
const show = (n) => (n == null || Number.isNaN(Number(n)) ? '–' : nf(n))

// Bentuk response summary/trend belum ada contohnya di Swagger/Postman, jadi beberapa nama field
// yang wajar diterima (utils.pick). Nilai yang tidak terbaca tampil "–", bukan angka palsu.
export default function Dashboard() {
  const q = useQuery()
  const { user } = useAuth()
  const range = q.get('rentang') in PERIODS ? q.get('rentang') : '12m'

  const summary = useFetch(() => adminDashboardService.summary(), [])
  const trend = useFetch(
    () => adminDashboardService.dailyQuizTrend({ period: PERIODS[range] }),
    [range]
  )
  const taskList = useFetch(() => taskService.list({ per_page: 100 }), [])
  const s = summary.data ?? {}
  const tasks = (taskList.data?.data ?? []).map(toTask)
  const pending = tasks.filter((t) => !t.done)
  const activities = tasks
    .filter((t) => t.changedAt && t.changedAt !== t.createdAt)
    .sort((a, b) => String(b.changedAt).localeCompare(String(a.changedAt)))
    .slice(0, 5)
  const chart = toChart(trend.data)
  const ujiKom = pick(s, 'uji_kom_today', 'uji_kom.today', 'uji_kom_today_count', 'today_uji_kom')

  const total = (key) => pick(s, `${key}.total`, `${key}_total`)
  const level = (key, name) =>
    pick(s, `${key}.${name.toLowerCase()}`, `${key}.by_level.${name}`, `${key}.${name}`)
  const growth = pick(s, 'users.growth_percent', 'users.monthly_growth_percent', 'users.growth')
  const done = pick(
    s,
    'quiz_completion.percentage',
    'quiz_completion.percent',
    'quiz_completion.rate'
  )
  const doneCount = pick(s, 'quiz_completion.completed', 'quiz_completion.completed_count')
  const notDone = pick(s, 'quiz_completion.not_completed', 'quiz_completion.pending')
  const pair = (key) => {
    const sd = level(key, 'SD')
    const smp = level(key, 'SMP')
    return sd == null && smp == null
      ? 'Rincian belum tersedia'
      : `SD ${show(sd)} · SMP ${show(smp)}`
  }

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader
          title={`${greeting()}, ${user?.name?.split(' ')[0]}`}
          desc={[
            `${pending.length} task menunggu`,
            ujiKom != null && `${nf(ujiKom)} sesi Uji Kom berlangsung hari ini`
          ]
            .filter(Boolean)
            .join(' · ')}
        >
          <Button variant="ghost" to="/admin/quizzes?tipe=ujikom">
            <Icon name="key-round" /> Buat kode akses
          </Button>
          <Button to="/admin/questions/new">
            <Icon name="plus" /> Tambah soal
          </Button>
        </PageHeader>

        <div className="stats">
          <StatCard
            tone="primarySoft"
            icon="users"
            label="Total user"
            value={show(total('users'))}
            sub={
              pick(s, 'users.students', 'users.student') == null
                ? 'Rincian belum tersedia'
                : `Siswa ${show(pick(s, 'users.students', 'users.student'))} · Tutor ${show(pick(s, 'users.tutors', 'users.tutor'))} · Admin ${show(pick(s, 'users.admins', 'users.admin'))}`
            }
            trend={
              typeof growth === 'number' && (
                <Trend down={growth < 0}>
                  {growth > 0 ? '+' : ''}
                  {String(growth).replace('.', ',')}%
                </Trend>
              )
            }
          />
          <StatCard
            tone="accentSoft"
            icon="library-big"
            label="Bank soal"
            value={show(total('questions'))}
            sub={pair('questions')}
          />
          <StatCard
            tone="infoSoft"
            icon="file-text"
            label="Materi PDF"
            value={show(total('modules') ?? total('learning_modules'))}
            sub={pair(s.modules ? 'modules' : 'learning_modules')}
          />
          <StatCard
            tone="successSoft"
            icon="clipboard-check"
            label="Quiz dikerjakan"
            value={done == null ? '–' : `${Math.round(done)}%`}
            sub={
              doneCount == null && notDone == null
                ? 'Rincian belum tersedia'
                : `${show(doneCount)} selesai · ${show(notDone)} belum (30 hari)`
            }
          />
        </div>

        <DataCard className="score-card">
          <div className="score-head">
            <div>
              <p className="panel-title">Rata-rata nilai Daily Quiz</p>
              <p className="panel-sub">{SUBTITLE[range]}, skala 0–100</p>
            </div>
            <DataSegment
              className="score-range"
              flush
              value={range}
              items={[
                { key: '12m', label: '12 minggu', to: '/admin' },
                { key: '30h', label: '30 hari', to: '/admin?rentang=30h' },
                { key: '7h', label: '7 hari', to: '/admin?rentang=7h' }
              ]}
            />
          </div>
          {chart ? (
            <LineChart {...chart} />
          ) : trend.loading ? (
            <PageLoader compact label="Memuat grafik…" />
          ) : (
            <p className="panel-sub">Grafik belum tersedia untuk rentang ini.</p>
          )}
        </DataCard>

        <div className="panels">
          <DataCard className="panel">
            <div className="panel-head">
              <div>
                <p className="panel-title">Task aktif</p>
                <p className="panel-sub">Dari Super Admin</p>
              </div>
              <Link to="/admin/tasks" className="panel-link">
                Semua task
              </Link>
            </div>
            <div className="tasks">
              {taskList.error && <p className="panel-sub">Task belum bisa dimuat.</p>}
              {!taskList.loading && !taskList.error && !pending.length && (
                <p className="panel-sub">Tidak ada task yang menunggu.</p>
              )}
              {pending.slice(0, 4).map((t) => (
                <div key={t.id} className="task">
                  <div className="task-body">
                    <p className="task-title">{t.text}</p>
                    <p className="task-meta">
                      {t.createdBy || 'Super Admin'}
                      {t.createdAt && ` · ${taskTime(t.createdAt)}`}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </DataCard>
          <DataCard className="panel">
            <p className="activity-title">Aktivitas terbaru</p>
            <div className="activities">
              {!activities.length && <p className="panel-sub">Belum ada perubahan status task.</p>}
              {activities.map((t) => (
                <div key={t.id} className="activity">
                  <Avatar n={3} className="activity-avatar" />
                  <div className="activity-body">
                    <p className="activity-text">
                      <span className="activity-name">{t.changedBy || 'Admin'}</span>{' '}
                      {t.done ? 'menyelesaikan' : 'membuka kembali'} task “
                      {t.text.length > 48 ? `${t.text.slice(0, 48)}…` : t.text}”
                    </p>
                    <p className="activity-date">{taskTime(t.changedAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      </Wrapper>
    </Page>
  )
}
