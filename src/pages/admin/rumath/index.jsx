import styled from 'styled-components'

import { match, Page, PageHeader, usePaged } from '@/shared/admin/common'
import DataPager from '@/shared/admin/components/DataPager'
import DataSegment from '@/shared/admin/components/DataSegment'
import DataToolbar from '@/shared/admin/components/DataToolbar'
import { prop } from '@/shared/admin/data'
import * as db from '@/shared/store'
import { Button, Icon, useQuery } from '@/shared/ui'

import RumathTable from './tables/RumathTable'

const Wrapper = styled.div`
  .kind-tabs {
    margin-bottom: 16px;
    max-width: 420px;
  }
`

export default function Rumath() {
  const q = useQuery()
  const videos = db.useDb('videos')
  const questions = db.useDb('rumathQuestions')
  const tab = q.get('tab') === 'soal' ? 'soal' : 'video'
  const toolbar = prop('/admin/rumath', 'Toolbar')
  const bank = db.useDb('questions')
  const levelOf = (id) => bank.find((s) => s.id === id)?.detail?.jenjang
  const rows =
    tab === 'video'
      ? videos.filter(
          (v) =>
            match(v.title, q.get('q')) &&
            (!q.get('jenis') || v.kind === q.get('jenis')) &&
            (!q.get('jenjang') || v.jenjang === q.get('jenjang'))
        )
      : questions.filter(
          (s) =>
            match(`${s.code} ${s.text}`, q.get('q')) &&
            (!q.get('jenis') || s.kind === q.get('jenis')) &&
            (!q.get('jenjang') || levelOf(s.id) === q.get('jenjang'))
        )
  const paged = usePaged(rows)
  return (
    <Page>
      <Wrapper className="page-content">
        <PageHeader desc="Video materi dan soal isian hitung cepat.">
          <Button variant="ghost" to="/admin/questions/new?tipe=isian">
            <Icon name="plus" /> Tambah soal
          </Button>
          <Button to="/admin/rumath/video/new">
            <Icon name="plus" /> Tambah video
          </Button>
        </PageHeader>
        <DataSegment
          className="kind-tabs"
          size="lg"
          value={tab}
          items={[
            { key: 'video', label: `Video materi ${videos.length}`, to: '/admin/rumath' },
            { key: 'soal', label: `Soal isian ${questions.length}`, to: '/admin/rumath?tab=soal' }
          ]}
        />
        <DataToolbar
          placeholder={tab === 'video' ? toolbar.placeholder : 'Cari soal…'}
          filters={toolbar.filters}
        />
        <RumathTable rows={paged.rows} tab={tab} />
        <DataPager {...paged} />
      </Wrapper>
    </Page>
  )
}
