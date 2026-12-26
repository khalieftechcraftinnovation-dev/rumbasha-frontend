import { ConfigProvider, Tabs } from 'antd'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { useThemeMode } from '@/context/ThemeModeContext'
import { Page, PageHeader } from '@/shared/admin/common'
import DataActions from '@/shared/admin/components/DataActions'
import DataCard from '@/shared/admin/components/DataCard'
import DataFormDialog from '@/shared/admin/components/DataFormDialog'
import DataStatus from '@/shared/admin/components/DataStatus'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, cx, Icon, Switch } from '@/shared/ui'
import { up } from '@/styles/theme'

// Tab bergaris bawah: tema lokal supaya tidak ikut tema Tabs global (oranye).
const tabsTheme = (c) => ({
  components: {
    Tabs: {
      itemColor: c.subtle,
      itemHoverColor: c.ink,
      itemSelectedColor: c.primary,
      inkBarColor: c.primary,
      horizontalItemGutter: 24
    }
  }
})

const Wrapper = styled.div`
  .site-tabs {
    margin-bottom: 16px;
  }
  .site-tabs .ant-tabs-nav {
    margin: 0;
  }
  .site-tabs .ant-tabs-nav::before {
    border-bottom: 1px solid ${({ theme }) => theme.colors.appBorder};
  }
  .site-tabs .ant-tabs-tab {
    gap: 6px;
    height: 40px;
    padding: 0;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    white-space: nowrap;
  }
  .site-tabs .ant-tabs-tab-btn a {
    color: inherit;
  }
  .site-grid {
    gap: 20px;
    display: grid;
    ${up.xl} {
      grid-template-columns: minmax(0, 1fr) 300px;
    }
  }
  .sections {
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
    border-radius: 20px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .section-row {
    gap: 12px;
    padding-inline: 16px;
    padding-block: 14px;
    display: flex;
    align-items: center;
  }
  .section-row.is-dragging {
    opacity: 0.6;
  }
  .drag-icon {
    width: 16px;
    height: 16px;
    cursor: grab;
    color: ${({ theme }) => theme.colors.faint};
  }
  .section-number {
    width: 20px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .section-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .section-name {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .section-desc {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .section-spacer {
    width: 72px;
  }
  .publish-card {
    padding: 20px;
    height: fit-content;
  }
  .publish-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .publish-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .changes {
    padding: 12px;
    border-radius: 12px;
    margin-top: 12px;
    font-size: 13px;
    background-color: ${({ theme }) => theme.colors.sidebar};
    color: ${({ theme }) => theme.colors.ink};
    & > :not(:last-child) {
      margin-bottom: 4px;
    }
  }
  .publish-time {
    gap: 6px;
    margin-top: 12px;
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    align-items: center;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .publish-icon {
    width: 14px;
    height: 14px;
  }
`

export default function LandingPage() {
  const { palette } = useThemeMode()
  const state = db.useDb('landing')
  const [dragging, setDragging] = useState(null)
  const [editing, setEditing] = useState(false)
  const { initial, hero } = state

  const change = (sections, note) =>
    db.set('landing', {
      ...state,
      initial: { ...initial, sections, changes: [note, ...initial.changes].slice(0, 6) }
    })
  const drop = (to) => {
    if (dragging === null || dragging === to) return
    const next = [...initial.sections]
    const [moved] = next.splice(dragging, 1)
    next.splice(to, 0, moved)
    setDragging(null)
    change(next, 'Urutan section diubah')
  }
  const publish = () =>
    db.set('landing', {
      ...state,
      initial: {
        ...initial,
        changes: [],
        publishedAt: new Date().toISOString(),
        publishedBy: 'Rina Sari'
      }
    })
  const tabs = prop('/admin/landing-page', 'UnderlineTabs')?.items ?? []

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Atur isi halaman publik. Geser untuk mengubah urutan section.">
          <Button variant="ghost" href="/">
            <Icon name="external-link" /> Lihat halaman
          </Button>
          <Button onClick={publish} disabled={!initial.changes.length}>
            <Icon name="send" /> Publish
          </Button>
        </PageHeader>
        <ConfigProvider theme={tabsTheme(palette)}>
          <Tabs
            className="site-tabs"
            activeKey="beranda"
            items={tabs.map((t) => ({
              key: t.value,
              label: <Link to={t.href}>{t.label}</Link>
            }))}
          />
        </ConfigProvider>
        <div className="site-grid">
          <div className="sections">
            {initial.sections.map((s, i) => (
              <div
                key={s.key}
                draggable
                onDragStart={() => setDragging(i)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => drop(i)}
                className={cx('section-row', dragging === i && 'is-dragging')}
              >
                <Icon name="grip-vertical" className="drag-icon" />
                <span className="section-number">{i + 1}</span>
                <div className="section-body">
                  <p className="section-name">{s.name}</p>
                  <p className="section-desc">{s.desc}</p>
                </div>
                <DataStatus tone={s.visible ? 'success' : 'muted'}>
                  {s.visible ? 'Tampil' : 'Disembunyikan'}
                </DataStatus>
                <Switch
                  aria-label={`Tampilkan ${s.name}`}
                  checked={s.visible}
                  onChange={() =>
                    change(
                      initial.sections.map((o, k) => (k === i ? { ...o, visible: !o.visible } : o)),
                      `${s.name} · ${s.visible ? 'disembunyikan' : 'ditampilkan'}`
                    )
                  }
                />
                {s.key === 'hero' ? (
                  <DataActions what="Hero" onEdit={() => setEditing(true)} />
                ) : (
                  <span className="section-spacer" />
                )}
              </div>
            ))}
          </div>
          <DataCard className="publish-card">
            <p className="publish-title">
              {initial.changes.length ? 'Belum dipublish' : 'Sudah dipublish'}
            </p>
            {initial.changes.length > 0 ? (
              <>
                <p className="publish-sub">Perubahan menunggu publish</p>
                <ul className="changes">
                  {initial.changes.map((c, i) => (
                    <li key={c + i}>{c}</li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="publish-sub">Tidak ada perubahan baru.</p>
            )}
            <p className="publish-time">
              <Icon name="clock" className="publish-icon" /> Terakhir publish{' '}
              {new Date(initial.publishedAt).toLocaleDateString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}{' '}
              oleh {initial.publishedBy}
            </p>
          </DataCard>
        </div>
        <DataFormDialog
          key={editing ? 'open' : 'closed'}
          open={editing}
          onClose={() => setEditing(false)}
          title="Edit Hero"
          description="Bagian paling atas Beranda."
          fields={[
            { name: 'title', label: 'Judul', required: true, wide: true },
            { name: 'subtitle', label: 'Subjudul', type: 'textarea' },
            { name: 'cta', label: 'Teks tombol' },
            { name: 'ctaHref', label: 'Link tombol' }
          ]}
          values={hero}
          onSubmit={(values) =>
            db.set('landing', {
              ...state,
              hero: { ...hero, ...values },
              initial: {
                ...initial,
                changes: ['Hero · judul diubah', ...initial.changes].slice(0, 6)
              }
            })
          }
        />
      </Wrapper>
    </Page>
  )
}
