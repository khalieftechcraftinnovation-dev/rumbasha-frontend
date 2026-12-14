import { useState } from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import {
  HierarchyBar,
  match,
  Page,
  PageHeader,
  Pager,
  RowActions,
  Toolbar,
  usePaged
} from '@/shared/admin/common'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, cx, Dialog, Field, FormDialog, Icon, Select, useQuery } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import ImageTable from './tables/ImageTable'
import { caption, FOLDERS, imageSize, readFile, today } from './utils'

const Wrapper = styled.div`
  .gallery {
    gap: 16px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    ${up.sm} {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    ${up.xl} {
      grid-template-columns: repeat(5, minmax(0, 1fr));
    }
  }
  .shot-frame {
    border-radius: 16px;
    display: grid;
    aspect-ratio: 4/3;
    background-color: ${({ theme }) => theme.colors.surface};
    overflow: hidden;
    place-items: center;
    position: relative;
  }
  .shot-image {
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
  }
  .shot-actions {
    gap: 4px;
    right: 8px;
    top: 8px;
    display: flex;
    position: absolute;
    opacity: 0;
    ${transition};
  }
  .shot-button {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    background-color: #ffffff;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    box-shadow: 0 1px 3px 0 #0e11681a;
  }
  .shot-icon {
    width: 14px;
    height: 14px;
  }
  .shot-name {
    margin-top: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .shot-meta {
    display: flex;
    font-size: 12px;
    line-height: ${1 / 0.75};
    justify-content: space-between;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .shot-caption {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .upload-stack {
    gap: 16px;
    display: flex;
    flex-direction: column;
  }
  .drop-label {
    border-radius: 16px;
    gap: 8px;
    padding-block: 32px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    border-width: 1px;
    border-style: dashed;
    border-color: ${({ theme }) => theme.colors.appBorder};
    cursor: pointer;
    flex-direction: column;
    font-weight: 600;
    align-items: center;
    color: ${({ theme }) => theme.colors.primary};
  }
  .drop-icon {
    width: 24px;
    height: 24px;
  }
  .drop-input {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border-width: 0;
  }

  ${hover} {
    .shot:hover .shot-actions {
      opacity: 1;
    }
  }
`

const Actions = styled.div`
  gap: 6px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  .round-button {
    border-radius: 9999px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .round-icon {
    width: 14px;
    height: 14px;
  }
`

const ViewSwitch = styled.div`
  padding: 4px;
  border-radius: 12px;
  display: flex;
  background-color: ${({ theme }) => theme.colors.surface};
  .view-option {
    border-radius: 8px;
    width: 32px;
    height: 32px;
    display: grid;
    place-items: center;
  }
  .view-option.is-on {
    background-color: #ffffff;
    color: ${({ theme }) => theme.colors.ink};
    box-shadow: 0 1px 3px 0 #0e11681a;
  }
  .view-option.is-off {
    color: ${({ theme }) => theme.colors.subtle};
  }
  .view-icon {
    width: 16px;
    height: 16px;
  }
`

export default function Images() {
  const q = useQuery()
  const all = db.useDb('images')
  const view = q.get('view', 'grid')
  const rows = all.filter(
    (i) =>
      match(`${i.file} ${i.tags}`, q.get('q')) &&
      (!q.get('folder') || i.category === q.get('folder')) &&
      ['mapel', 'bidang', 'bab'].every((k) => !q.get(k) || i.hierarchy.includes(q.get(k)))
  )
  const paged = usePaged(rows, 15)
  const [editing, setEditing] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [folder, setFolder] = useState('Soal')
  const [copied, setCopied] = useState(null)
  const toolbar = prop('/admin/images', 'Toolbar')
  const hierarchyRows = db.useDb('questions')

  const upload = async (e) => {
    const files = [...(e.target.files ?? [])]
    for (const file of files) {
      if (file.size > 1024 * 1024) continue
      const src = await readFile(file)
      db.insert('images', {
        file: file.name,
        dim: await imageSize(src),
        category: folder,
        hierarchy: '',
        tags: '',
        size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
        by: 'Rina Sari',
        date: today(),
        src
      })
    }
    setUploading(false)
  }
  const copy = (i) => {
    navigator.clipboard?.writeText(String(i.id))
    setCopied(i.id)
    setTimeout(() => setCopied(null), 1200)
  }
  const actions = (i) => (
    <Actions>
      <button
        type="button"
        onClick={() => copy(i)}
        title="Salin ID gambar"
        aria-label="Salin ID gambar"
        className="round-button"
      >
        <Icon name={copied === i.id ? 'check' : 'link-2'} className="round-icon" />
      </button>
      <RowActions
        what={i.file}
        onEdit={() => setEditing(i)}
        onDelete={() => db.remove('images', i.id)}
      />
    </Actions>
  )

  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Gambar untuk soal, materi, dan landing page.">
          <Button onClick={() => setUploading(true)}>
            <Icon name="upload" /> Upload gambar
          </Button>
        </PageHeader>
        <HierarchyBar rows={hierarchyRows} depth={3} />
        <Toolbar
          placeholder={toolbar.placeholder}
          filters={toolbar.filters}
          right={
            <ViewSwitch>
              {[
                ['grid', 'layout-grid', 'Tampilan grid'],
                ['list', 'list', 'Tampilan daftar']
              ].map(([key, icon, label]) => (
                <Link
                  key={key}
                  to={q.href({ view: key === 'grid' ? '' : key })}
                  replace
                  aria-label={label}
                  className={cx('view-option', view === key ? 'is-on' : 'is-off')}
                >
                  <Icon name={icon} className="view-icon" />
                </Link>
              ))}
            </ViewSwitch>
          }
        />
        {view === 'list' ? (
          <ImageTable rows={paged.rows} actions={actions} />
        ) : (
          <div className="gallery">
            {paged.rows.map((i) => (
              <div key={i.id} className="shot">
                <div className="shot-frame">
                  <img src={i.src} alt={i.file} className="shot-image" />
                  <div className="shot-actions">
                    <button
                      type="button"
                      onClick={() => copy(i)}
                      aria-label="Salin link gambar"
                      title="Salin ID gambar"
                      className="shot-button"
                    >
                      <Icon name={copied === i.id ? 'check' : 'link-2'} className="shot-icon" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditing(i)}
                      aria-label={`Edit info ${i.file}`}
                      className="shot-button"
                    >
                      <Icon name="pencil" className="shot-icon" />
                    </button>
                    <RowActions what={i.file} onDelete={() => db.remove('images', i.id)} />
                  </div>
                </div>
                <p className="shot-name">{i.file}</p>
                <p className="shot-meta">
                  <span>
                    IMG-{i.id} · {i.category}
                  </span>
                  <span>{i.size}</span>
                </p>
                <p className="shot-caption">{caption(i)}</p>
              </div>
            ))}
          </div>
        )}
        <Pager {...paged} />

        <Dialog
          open={uploading}
          onClose={() => setUploading(false)}
          size="sm"
          title="Upload gambar"
          description="PNG, JPG, WebP, atau SVG. Maksimal 1 MB per file."
        >
          <div className="upload-stack">
            <Field label="Kategori" htmlFor="folder">
              <Select
                id="folder"
                value={folder}
                onChange={(e) => setFolder(e.target.value)}
                options={FOLDERS}
              />
            </Field>
            <label className="drop-label">
              <Icon name="image-plus" className="drop-icon" />
              Pilih gambar
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={upload}
                className="drop-input"
              />
            </label>
          </div>
        </Dialog>

        <FormDialog
          key={editing?.id ?? 'none'}
          open={Boolean(editing)}
          onClose={() => setEditing(null)}
          title="Info gambar"
          fields={[
            { name: 'file', label: 'Nama file', required: true, wide: true },
            {
              name: 'category',
              label: 'Kategori',
              type: 'select',
              options: FOLDERS.map((f) => ({ value: f, label: f }))
            },
            { name: 'tags', label: 'Tag', hint: 'Pisahkan dengan koma.' },
            {
              name: 'hierarchy',
              label: 'Hirarki',
              wide: true,
              placeholder: 'IPA › Fisika › Listrik'
            }
          ]}
          values={editing ?? {}}
          onSubmit={(data) => db.update('images', editing.id, data)}
        />
      </Wrapper>
    </Page>
  )
}
