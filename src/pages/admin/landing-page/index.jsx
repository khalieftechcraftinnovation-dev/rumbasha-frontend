import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { Page, PageHeader, RowActions } from '@/shared/admin/common'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Card, cx, FormDialog, Icon, Status, Switch } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  .site-tabs {
    gap: 24px;
    margin-bottom: 16px;
    display: flex;
    border-bottom-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    overflow-x: auto;
  }
  .site-tab {
    gap: 6px;
    margin-bottom: calc(1px * -1);
    height: 40px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    border-bottom-width: 2px;
    font-weight: 600;
    align-items: center;
    ${transition};
    white-space: nowrap;
  }
  .site-tab.is-on {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
  .site-tab.is-off {
    border-color: transparent;
    color: ${({ theme }) => theme.colors.subtle};
    ${hover} {
      &:hover {
        color: ${({ theme }) => theme.colors.ink};
      }
    }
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
        <div className="site-tabs">
          {tabs.map((t) => (
            <Link
              key={t.value}
              to={t.href}
              aria-selected={t.value === 'beranda'}
              className={cx('site-tab', t.value === 'beranda' ? 'is-on' : 'is-off')}
            >
              {t.label}
            </Link>
          ))}
        </div>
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
                <Status tone={s.visible ? 'success' : 'muted'}>
                  {s.visible ? 'Tampil' : 'Disembunyikan'}
                </Status>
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
                  <RowActions what="Hero" onEdit={() => setEditing(true)} />
                ) : (
                  <span className="section-spacer" />
                )}
              </div>
            ))}
          </div>
          <Card className="publish-card">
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
          </Card>
        </div>
        <FormDialog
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
