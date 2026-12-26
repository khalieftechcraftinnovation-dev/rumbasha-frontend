import dayjs from 'dayjs'
import { useState } from 'react'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import { notificationService } from '@/services'
import {
  readAllNotifications,
  readNotification,
  toNotification
} from '@/shared/student/notifications'
import { StudentPage, TutorCard } from '@/shared/student/ui'
import { cx, Empty, Icon } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  .notif-head {
    margin-bottom: 8px;
    display: none;
    align-items: flex-end;
    justify-content: space-between;
    ${up.lg} {
      display: flex;
    }
  }
  .notif-title {
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
  }
  .notif-sub {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .notif-group {
    margin-top: 20px;
  }
  .notif-group-title {
    margin-bottom: 8px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .notif-list {
    overflow: hidden;
  }
  .notif {
    gap: 12px;
    padding-inline: 16px;
    padding-block: 14px;
    width: 100%;
    display: flex;
    border-bottom-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
    align-items: flex-start;
    text-align: left;
    &:last-child {
      border-width: 0px;
    }
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .notif.is-unread {
    background-color: ${({ theme }) => theme.colors.highlight};
  }
  .notif-icon {
    border-radius: 9999px;
    width: 44px;
    height: 44px;
    display: grid;
    place-items: center;
    flex-shrink: 0;
  }
  .notif-svg {
    width: 20px;
    height: 20px;
  }
  .notif-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .notif-name {
    display: block;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .notif-text {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    overflow: hidden;
    white-space: pre-line;
    overflow-wrap: anywhere;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .notif.is-open .notif-text {
    -webkit-line-clamp: unset;
    overflow: visible;
  }
  .notif-state {
    margin-top: 20px;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .notif-date {
    margin-top: 2px;
    display: block;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .notif-dot {
    border-radius: 9999px;
    margin-top: 8px;
    width: 10px;
    height: 10px;
    background-color: ${({ theme }) => theme.colors.accent};
    flex-shrink: 0;
  }

  ${hover} {
    .notif.is-unread:hover {
      background-color: ${({ theme }) => theme.colors.sidebar};
    }
  }
  .notif-icon.is-accent {
    background-color: ${({ theme }) => theme.colors.accentSoft};
    color: ${({ theme }) => theme.colors.accent};
  }
  .notif-icon.is-warning {
    background-color: ${({ theme }) => theme.colors.cream};
    color: ${({ theme }) => theme.colors.warning};
  }
  .notif-icon.is-primary {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .notif-icon.is-success {
    background-color: ${({ theme }) => theme.colors.successSoft};
    color: ${({ theme }) => theme.colors.success};
  }
`

const MarkAll = styled.button`
  padding-inline: 12px;
  font-size: 14px;
  line-height: ${1.25 / 0.875};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.primary};
  &:disabled {
    opacity: 0.5;
  }
`

const PER_PAGE = 50

export default function Notifications() {
  const { data, loading, error, refetch } = useFetch(
    () => notificationService.list({ per_page: PER_PAGE }),
    []
  )
  // Dibaca di layar ini langsung terlihat; backend dicatat di belakang lalu daftar dimuat ulang
  const [seen, setSeen] = useState(() => new Set())
  const [open, setOpen] = useState(() => new Set())
  const list = (data?.data ?? []).map(toNotification).map((n) => ({
    ...n,
    unread: n.unread && !seen.has(n.id)
  }))
  const unread = list.filter((n) => n.unread).length

  const toggle = (n) => {
    setOpen((o) => {
      const next = new Set(o)
      if (next.has(n.id)) next.delete(n.id)
      else next.add(n.id)
      return next
    })
    if (!n.unread) return
    setSeen((x) => new Set(x).add(n.id))
    readNotification(n.id).catch(refetch)
  }
  const markEvery = () => {
    setSeen(new Set(list.map((n) => n.id)))
    readAllNotifications().catch(refetch)
  }

  const markAll = (
    <MarkAll type="button" onClick={markEvery} disabled={!unread}>
      Tandai dibaca
    </MarkAll>
  )
  return (
    <StudentPage title="Notifikasi" right={markAll} aside={<TutorCard />}>
      <Wrapper className="page-content">
        <div className="notif-head">
          <div>
            <h1 className="notif-title">Notifikasi</h1>
            <p className="notif-sub">{unread ? `${unread} belum dibaca` : 'Semua sudah dibaca'}</p>
          </div>
          {markAll}
        </div>
        {loading && !data && <PageLoader compact label="Memuat pengumuman…" />}
        {error && (
          <Empty title="Pengumuman belum bisa dimuat" body="Periksa koneksi, lalu coba lagi.">
            <MarkAll type="button" onClick={refetch}>
              Coba lagi
            </MarkAll>
          </Empty>
        )}
        {!loading && !error && !list.length && (
          <Empty
            title="Belum ada pengumuman"
            body="Pengumuman dari tim Rumbasha akan muncul di sini."
          />
        )}
        {['Minggu ini', 'Lebih lama'].map((group) => {
          const rows = list.filter((n) => n.group === group)
          if (!rows.length) return null
          return (
            <section key={group} className="notif-group">
              <h2 className="notif-group-title">{group}</h2>
              <Card className="notif-list">
                {rows.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    aria-expanded={open.has(n.id)}
                    onClick={() => toggle(n)}
                    className={cx('notif', n.unread && 'is-unread', open.has(n.id) && 'is-open')}
                  >
                    <span className="notif-icon is-primary">
                      <Icon name="megaphone" className="notif-svg" />
                    </span>
                    <span className="notif-body">
                      <span className="notif-name">{n.title}</span>
                      <span className="notif-text">{n.body}</span>
                      {n.at && (
                        <span className="notif-date">
                          {dayjs(n.at).format('D MMM YYYY, HH:mm')}
                        </span>
                      )}
                    </span>
                    {n.unread && <span aria-label="Belum dibaca" className="notif-dot" />}
                  </button>
                ))}
              </Card>
            </section>
          )
        })}
      </Wrapper>
    </StudentPage>
  )
}
