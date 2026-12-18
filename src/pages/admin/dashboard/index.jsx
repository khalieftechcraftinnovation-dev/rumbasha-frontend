import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useAuth } from '@/context/AuthContext'
import { Page, PageHeader } from '@/shared/admin/common'
import DataCard from '@/shared/admin/components/DataCard'
import DataSegment from '@/shared/admin/components/DataSegment'
import StatCard from '@/shared/admin/components/StatCard'
import { LineChart } from '@/shared/components/charts'
import * as db from '@/shared/store'
import { Avatar, Button, Checkbox, cx, Icon, useQuery } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

import Trend from './components/Trend'
import { ACTIVITIES, dueText, greeting, PRIORITY } from './utils'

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

export default function Dashboard() {
  const q = useQuery()
  const { user } = useAuth()
  const users = db.useDb('users')
  const questions = db.useDb('questions')
  const materials = db.useDb('materials')
  const tasks = db.useDb('tasks')
  const ranges = db.useDb('ranges')
  const range = ['30h', '7h'].includes(q.get('rentang')) ? q.get('rentang') : '12m'
  const mine = tasks.filter((t) => t.mine && !t.done)
  const countRole = (r) => users.filter((u) => u.role === r).length
  const subtitle = {
    '12m': '12 minggu terakhir',
    '30h': '30 hari terakhir',
    '7h': '7 hari terakhir'
  }[range]

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader
          title={`${greeting()}, ${user?.name?.split(' ')[0]}`}
          desc={`${mine.length} task aktif dari Super Admin · 1 sesi Uji Kom berlangsung hari ini.`}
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
            value={users.length}
            title="Naik 10 akun bulan ini"
            sub={`Siswa ${countRole('Siswa')} · Tutor ${countRole('Tutor')} · Admin ${countRole('Admin') + countRole('Super Admin')}`}
            trend={<Trend>+18,2%</Trend>}
          />
          <StatCard
            tone="accentSoft"
            icon="library-big"
            label="Bank soal"
            value={questions.length}
            title="0 soal baru minggu ini"
            sub={`SD ${questions.filter((s) => s.detail?.jenjang === 'SD').length} · SMP ${questions.filter((s) => s.detail?.jenjang === 'SMP').length}`}
            trend={<Trend>+0</Trend>}
          />
          <StatCard
            tone="infoSoft"
            icon="file-text"
            label="Materi PDF"
            value={materials.length}
            title="0 PDF dipublish minggu ini"
            sub={`SD ${materials.filter((m) => m.jenjang === 'SD').length} · SMP ${materials.filter((m) => m.jenjang === 'SMP').length}`}
            trend={<Trend>+0</Trend>}
          />
          <StatCard
            tone="successSoft"
            icon="clipboard-check"
            label="Quiz dikerjakan"
            value="99%"
            title="249 dari 252 quiz"
            sub="3 belum dikerjakan (30 hari)"
            trend={<Trend down>−28%</Trend>}
          />
        </div>

        <DataCard className="score-card">
          <div className="score-head">
            <div>
              <p className="panel-title">Rata-rata nilai Daily Quiz</p>
              <p className="panel-sub">{subtitle}, skala 0–100</p>
            </div>
            <DataSegment
              className="score-range"
              value={range}
              items={[
                { key: '12m', label: '12 minggu', to: '/admin' },
                { key: '30h', label: '30 hari', to: '/admin?rentang=30h' },
                { key: '7h', label: '7 hari', to: '/admin?rentang=7h' }
              ]}
            />
          </div>
          {ranges[range] && <LineChart {...ranges[range]} />}
        </DataCard>

        <div className="panels">
          <DataCard className="panel">
            <div className="panel-head">
              <div>
                <p className="panel-title">Task kamu</p>
                <p className="panel-sub">Dari Super Admin</p>
              </div>
              <Link to="/admin/tasks" className="panel-link">
                Semua task
              </Link>
            </div>
            <div className="tasks">
              {tasks
                .filter((t) => t.mine)
                .slice(0, 4)
                .map((t) => (
                  <div key={t.id} className="task">
                    <Checkbox
                      aria-label="Tandai selesai"
                      checked={t.done}
                      onChange={(e) => db.update('tasks', t.id, { done: e.target.checked })}
                    />
                    <div className="task-body">
                      <p className={cx('task-title', t.done && 'is-done')}>{t.title}</p>
                      <p className="task-meta">
                        {t.category} · {dueText(t.due)}
                      </p>
                    </div>
                    <span className={cx('priority', PRIORITY[t.priority])}>
                      <span className="priority-dot" />
                      {t.priority}
                    </span>
                  </div>
                ))}
            </div>
          </DataCard>
          <DataCard className="panel">
            <p className="activity-title">Aktivitas terbaru</p>
            <div className="activities">
              {ACTIVITIES.map(([what, date], i) => (
                <div key={i} className="activity">
                  <Avatar n={3} className="activity-avatar" />
                  <div className="activity-body">
                    <p className="activity-text">
                      <span className="activity-name">Rina Sari</span> {what}
                    </p>
                    <p className="activity-date">{date}</p>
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
