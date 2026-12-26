import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useDb } from '@/shared/store'
import { average, dayLabel, monthKey, num } from '@/shared/student/data'
import { printHistory } from '@/shared/student/print'
import { StudentPage, TutorCard } from '@/shared/student/ui'
import { Button, cx, Empty, Icon, MenuSelect, Segment, useQuery } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  .history-head {
    margin-bottom: 16px;
    display: none;
    align-items: flex-end;
    justify-content: space-between;
    ${up.lg} {
      display: flex;
    }
  }
  .history-title {
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
  }
  .month {
    gap: 8px;
    display: flex;
    align-items: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .month-icon {
    width: 16px;
    height: 16px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .month-select {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .history-tabs {
    margin-top: 16px;
  }
  .sums {
    gap: 12px;
    margin-top: 16px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .sum {
    padding: 16px;
    border-radius: 20px;
  }
  .sum-icon {
    border-radius: 9999px;
    width: 36px;
    height: 36px;
    display: grid;
    background-color: ${({ theme }) => theme.colors.card};
    place-items: center;
  }
  .sum-svg {
    width: 16px;
    height: 16px;
  }
  .sum-value {
    margin-top: 12px;
    font-size: 22px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .sum-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .log {
    margin-top: 16px;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .log-row {
    gap: 12px;
    padding-block: 14px;
    display: flex;
    align-items: flex-start;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .log-icon {
    margin-top: 2px;
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .log-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .log-title {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .log-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .log-points {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }

  .sum.is-primary {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .sum.is-accent {
    background-color: ${({ theme }) => theme.colors.accentSoft};
  }
  .sum.is-success {
    background-color: ${({ theme }) => theme.colors.successSoft};
  }
  .is-primary .sum-icon {
    color: ${({ theme }) => theme.colors.primary};
  }
  .is-accent .sum-icon {
    color: ${({ theme }) => theme.colors.accent};
  }
  .is-success .sum-icon {
    color: ${({ theme }) => theme.colors.success};
  }
`

const ICONS = {
  module: 'file-text',
  daily: 'zap',
  rumath: 'calculator',
  ujikom: 'clipboard-check',
  tryout: 'clipboard-check'
}

const months = () => {
  const now = new Date()
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    return {
      value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`,
      label: d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    }
  })
}

export default function History() {
  const q = useQuery()
  const history = useDb('sHistory')
  const results = useDb('sResults')
  const month = q.get('bulan') || monthKey()
  const type = q.get('tipe')
  const options = months()
  const inMonth = history.filter((h) => h.date.startsWith(month))
  const rows = inMonth
    .filter(
      (h) => !type || (type === 'ujikom' ? ['ujikom', 'tryout'].includes(h.type) : h.type === type)
    )
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
  const quizzes = inMonth.filter((h) => h.type !== 'module')
  const scores = results.filter((r) => r.date.startsWith(month)).map((r) => r.score)
  const href = (t) =>
    `/student/profile/history?${new URLSearchParams({ bulan: month, ...(t && { tipe: t }) })}`
  const label = options.find((o) => o.value === month)?.label ?? month

  const exportButton = (
    <Button
      variant="ghost"
      size="sm"
      onClick={() =>
        printHistory(
          `Riwayat belajar ${label}`,
          rows.map((r) => ({ ...r, date: dayLabel(r.date) }))
        )
      }
    >
      <Icon name="file-down" /> Export PDF
    </Button>
  )
  const stats = [
    ['primary', 'chart-line', quizzes.length, 'Quiz bulan ini'],
    ['accent', 'star', Math.round(average(scores)), 'Rata-rata nilai'],
    ['success', 'trophy', `+${num(quizzes.reduce((n, h) => n + h.points, 0))}`, 'Poin bulan ini']
  ]

  return (
    <StudentPage
      title="Riwayat belajar"
      back="/student/profile"
      right={exportButton}
      aside={<TutorCard />}
    >
      <Wrapper className="page-content">
        <div className="history-head">
          <h1 className="history-title">Riwayat belajar</h1>
          {exportButton}
        </div>
        <div className="month">
          <Icon name="calendar-days" className="month-icon" />
          <MenuSelect
            value={month}
            options={options}
            onChange={(v) => q.set({ bulan: v, tipe: '' })}
            aria-label="Bulan"
            className="month-select"
          >
            {options.find((o) => o.value === month)?.label}
            <Icon name="chevron-down" className="month-icon" />
          </MenuSelect>
        </div>
        <Segment
          className="history-tabs"
          flush
          size="lg"
          value={type || 'semua'}
          items={[
            { key: 'semua', label: 'Semua', to: href('') },
            { key: 'daily', label: 'Daily', to: href('daily') },
            { key: 'ujikom', label: 'Uji Kom', to: href('ujikom') },
            { key: 'rumath', label: 'RUMATH', to: href('rumath') }
          ]}
        />
        <div className="sums">
          {stats.map(([tone, icon, value, text]) => (
            <div key={text} className={cx('sum', `is-${tone}`)}>
              <span className="sum-icon">
                <Icon name={icon} className="sum-svg" />
              </span>
              <p className="sum-value">{value}</p>
              <p className="sum-label">{text}</p>
            </div>
          ))}
        </div>
        <div className="log">
          {rows.map((h) => (
            <Link
              key={h.id}
              to={
                h.type === 'module' ? `/student/modules/${h.refId}` : `/student/results/${h.refId}`
              }
              className="log-row"
            >
              <Icon name={ICONS[h.type]} className="log-icon" />
              <div className="log-body">
                <p className="log-title">{h.title}</p>
                <p className="log-meta">
                  {dayLabel(h.date)} · {h.note}
                </p>
              </div>
              {h.points > 0 && <span className="log-points">+{h.points}</span>}
            </Link>
          ))}
        </div>
        {!rows.length && (
          <Empty title="Belum ada riwayat" body="Pilih bulan lain atau mulai belajar hari ini." />
        )}
      </Wrapper>
    </StudentPage>
  )
}
