import { useEffect, useRef } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import useFetch from '@/hooks/useFetch'
import NotFoundPage from '@/pages/landing/not-found'
import { studentModuleService } from '@/services'
import { errorText } from '@/shared/admin/apiHelpers'
import { NO_BAB, toModule } from '@/shared/student/modules'
import { PdfRow, StudentPage } from '@/shared/student/ui'
import { Button, Icon, Rumbi } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { up } from '@/styles/theme'

import Crumbs from '../components/Crumbs'
import useModules from '../useModules'
import { link, useDownload } from '../utils'
import Viewer from './components/Viewer'

const Wrapper = styled.div`
  .reader-head {
    gap: 16px;
    margin-bottom: 16px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .reader-headline {
    min-width: 0;
  }
  .reader-title {
    margin-top: 8px;
    display: none;
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
    ${up.lg} {
      display: block;
    }
  }
  .cta {
    padding: 20px;
    border-radius: 20px;
    gap: 16px;
    margin-top: 20px;
    padding-left: 112px;
    display: flex;
    background-color: ${({ theme }) => theme.colors.accentSoft};
    align-items: center;
    overflow: hidden;
    position: relative;
  }
  .cta-rumbi {
    height: 88px;
    bottom: 0;
    left: 16px;
    position: absolute;
  }
  .cta-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .cta-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .cta-button {
    margin-top: 10px;
  }
  .others {
    margin-top: 28px;
  }
  .others-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .others-list {
    padding-inline: 16px;
    margin-top: 12px;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
`

/** Buka modul (mencatat riwayat buka di backend) lalu ambil isi PDF-nya. */
async function openModule(id) {
  const data = await studentModuleService.open(id)
  const blob = await studentModuleService.file(id)
  return { material: toModule(data), url: URL.createObjectURL(blob) }
}

export default function ModuleReader() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const download = useDownload()
  const { modules } = useModules()
  const { data, loading, error, refetch } = useFetch(() => openModule(id), [id])
  const url = data?.url
  const material = data?.material
  const wantsDownload = params.get('unduh')
  const printed = useRef(false)

  // Lepas blob PDF saat pindah modul atau meninggalkan halaman.
  useEffect(() => () => url && URL.revokeObjectURL(url), [url])

  useEffect(() => {
    if (wantsDownload && material && !printed.current) {
      printed.current = true
      download(material)
    }
  }, [wantsDownload, material, download])

  if (error?.status === 404) return <NotFoundPage overlay />
  if (error) {
    return (
      <StudentPage title="Modul" back={link({})}>
        <Wrapper className="page-content">
          <p role="alert">{errorText(error)}</p>
          {error.status === 403 ? (
            <Button variant="accent" to="/student/plans">
              Lihat paket
            </Button>
          ) : (
            <Button variant="outline" size="sm" onClick={refetch}>
              Coba lagi
            </Button>
          )}
        </Wrapper>
      </StudentPage>
    )
  }
  if (loading || !material) {
    return (
      <StudentPage title="Modul" back={link({})}>
        <Wrapper className="page-content">
          <PageLoader label="Memuat modul…" />
        </Wrapper>
      </StudentPage>
    )
  }

  const { mapel, bidang, bab, title } = material
  const others = modules.filter((m) => m.bab === bab && m.mapel === mapel && m.id !== material.id)
  const back = link({ mapel, bab: bab === NO_BAB ? '' : bab })
  const quiz = new URLSearchParams(
    Object.entries({ mapel, bidang, bab: bab === NO_BAB ? '' : bab, level: 'Mudah' }).filter(
      ([, v]) => v
    )
  )

  return (
    <StudentPage
      title={title}
      back={back}
      right={
        <Button
          variant="ghost"
          size="icon"
          onClick={() => download(material)}
          aria-label="Unduh PDF"
        >
          <Icon name="download" />
        </Button>
      }
    >
      <Wrapper className="page-content">
        <div className="reader-head">
          <div className="reader-headline">
            <Crumbs
              items={[
                ['Mapel', mapel, link({ mapel })],
                ['Bidang', bidang || '—', link({ mapel, bidang })],
                ['Bab', bab, back]
              ]}
            />
            <h1 className="reader-title">{title}</h1>
          </div>
          <Button variant="ghost" onClick={() => download(material)}>
            <Icon name="download" /> Unduh PDF
          </Button>
        </div>
        <Viewer key={material.id} url={url} title={title} startPage={params.get('hal')} />
        <div className="cta">
          <Rumbi pose="mikir" className="cta-rumbi" />
          <div>
            <p className="cta-title">Sudah paham? Coba 5 soal</p>
            <p className="cta-sub">Daily Quiz dari materi ini, level Mudah.</p>
            <Button
              variant="accent"
              size="sm"
              className="cta-button"
              to={`/student/daily-quiz?${quiz}`}
            >
              <Icon name="zap" /> Buat Daily Quiz
            </Button>
          </div>
        </div>
        {others.length > 0 && (
          <section className="others">
            <h2 className="others-title">PDF lain di bab ini</h2>
            <Card className="others-list">
              {others.map((m) => (
                <PdfRow key={m.id} material={m} onDownload={download} />
              ))}
            </Card>
          </section>
        )}
      </Wrapper>
    </StudentPage>
  )
}
