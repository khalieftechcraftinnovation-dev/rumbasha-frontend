import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { errorText } from '@/shared/admin/apiHelpers'
import { mapelStyle } from '@/shared/curriculum'
import { babGroups } from '@/shared/student/data'
import { recentOpened } from '@/shared/student/modules'
import { Bar, Cover, Heading, MapelPicker, PdfRow, StudentPage } from '@/shared/student/ui'
import { Button, cx, Empty, Icon, useQuery } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import Aside from './components/Aside'
import Crumbs from './components/Crumbs'
import FilterButton from './components/FilterButton'
import ModuleSkeleton from './components/ModuleSkeleton'
import useModules from './useModules'
import { link, mapelOptions, uniqueOf, useDownload } from './utils'

const Wrapper = styled.div`
  .toolbar {
    gap: 12px;
    margin-top: 20px;
    display: flex;
    align-items: center;
  }
  .finder {
    flex: 1 1 0%;
    position: relative;
  }
  .finder-icon {
    width: 18px;
    height: 18px;
    left: 16px;
    top: 50%;
    position: absolute;
    color: ${({ theme }) => theme.colors.subtle};
    translate: 0 calc(50% * -1);
  }
  .finder-input {
    border-radius: 22px;
    padding-left: 44px;
    padding-right: 16px;
    height: 44px;
    width: 100%;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    background-color: ${({ theme }) => theme.colors.surface};
    outline-style: none;
    color: ${({ theme }) => theme.colors.ink};
    &:focus {
      box-shadow: 0 0 0 2px
        color-mix(in oklab, ${({ theme }) => theme.colors.primary} 25%, transparent);
    }
    &::placeholder {
      color: ${({ theme }) => theme.colors.subtle};
    }
  }
  .trail {
    border-radius: 16px;
    padding-inline: 8px;
    padding-block: 6px;
    margin-top: 16px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.border2};
  }
  .trail.is-hidden {
    display: none;
  }
  .mapel-title {
    margin-bottom: 8px;
    margin-top: 24px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .mapel-picker {
    margin-inline: calc(16px * -1);
    padding-inline: 16px;
    ${up.sm} {
      margin-inline: 0;
      padding-inline: 0;
    }
  }
  .bidang-title {
    margin-bottom: 8px;
    margin-top: 24px;
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink2};
  }
  .bidang-list {
    gap: 8px;
    display: flex;
    flex-wrap: wrap;
  }
  .bidang {
    border-radius: 18px;
    padding-inline: 16px;
    height: 36px;
    display: inline-flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    align-items: center;
    ${transition};
  }
  .bidang.is-on {
    background-color: ${({ theme }) => theme.colors.primaryFill};
    color: #ffffff;
    box-shadow: 0 6px 14px 0 #3f419759;
  }
  .bidang.is-off {
    color: ${({ theme }) => theme.colors.ink};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .found {
    margin-top: 28px;
  }
  .found-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .found-count {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .found-list {
    padding-inline: 16px;
    margin-top: 12px;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
  .bab {
    margin-top: 28px;
  }
  .bab-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .bab-sub {
    margin-bottom: 12px;
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bab-grid {
    gap: 12px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    ${up.sm} {
      gap: 16px;
    }
    ${up.xl} {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
  .bab-card {
    padding: 8px;
    border-radius: 20px;
    border-width: 2px;
    background-color: ${({ theme }) => theme.colors.card};
    ${transition};
    box-shadow: 0 8px 24px 0 #0e11680f;
    ${hover} {
      &:hover {
        translate: 0 calc(2px * -1);
      }
    }
  }
  .bab-card.is-on {
    border-color: ${({ theme }) => theme.colors.primary};
  }
  .bab-card.is-off {
    border-color: transparent;
  }
  .bab-cover {
    height: 112px;
  }
  .bab-meta {
    padding-inline: 6px;
    margin-top: 10px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .bab-bar {
    margin-inline: 6px;
    margin-bottom: 6px;
    margin-top: 8px;
  }
  .sub {
    margin-top: 32px;
  }
  .sub-title {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .sub-note {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .sub-list {
    padding-inline: 16px;
    margin-top: 12px;
    & > :not(:last-child) {
      border-color: ${({ theme }) => theme.colors.border2};
      border-bottom-width: 1px;
    }
  }
`

export default function Modules() {
  const q = useQuery()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { modules: materials, loading, error, refetch } = useModules()
  const download = useDownload()
  const [search, setSearch] = useState(q.get('q'))
  const currentQuery = q.get('q')
  useEffect(() => setSearch(currentQuery), [currentQuery])

  if (params.get('lanjut')) {
    const last = recentOpened(materials).find((m) => !m.locked) ?? materials.find((m) => !m.locked)
    if (last) return <Navigate to={`/student/modules/${last.id}`} replace />
  }

  const mapels = mapelOptions(materials)
  const mapel =
    q.get('mapel') || (mapels.includes('Matematika') ? 'Matematika' : (mapels[0] ?? 'Semua'))
  const semua = mapel === 'Semua'
  const bidang = q.get('bidang')
  const filters = { kelas: q.get('kelas'), status: q.get('status') }
  const filtering = Boolean(currentQuery || filters.kelas || filters.status)
  const passes = (m) =>
    (!filters.kelas || String(m.kelas) === filters.kelas) &&
    (!filters.status || m.state === filters.status) &&
    (!currentQuery || m.title.toLowerCase().includes(currentQuery.toLowerCase()))

  const scope = materials.filter(
    (m) => (semua || m.mapel === mapel) && (!bidang || m.bidang === bidang)
  )
  const groups = babGroups(scope)
  const selected = groups.find((g) => g.bab === q.get('bab')) ?? groups[0]
  const matches = scope.filter((m) => (!q.get('bab') || m.bab === q.get('bab')) && passes(m))

  return (
    <StudentPage title="Modul" aside={<Aside materials={materials} mapels={mapels} />}>
      <Wrapper className="page-content">
        <Heading
          title="Modul pembelajaran"
          sub="PDF materi dari tutor Rumbasha. Pilih mapel dulu, lalu bab."
        />
        <div className="toolbar">
          <form
            className="finder"
            onSubmit={(e) => {
              e.preventDefault()
              navigate(link({ mapel, q: search.trim() }))
            }}
          >
            <Icon name="search" className="finder-icon" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              name="q"
              placeholder="Cari judul PDF"
              className="finder-input"
            />
          </form>
          <FilterButton
            materials={materials}
            grades={uniqueOf(materials, 'kelas').sort((a, b) =>
              a.localeCompare(b, 'id', { numeric: true })
            )}
            initial={{
              mapel: semua ? '' : mapel,
              bidang,
              bab: q.get('bab'),
              ...filters
            }}
          />
        </div>
        <div className={cx('trail', semua && 'is-hidden')}>
          <Crumbs
            items={[
              ['Mapel', mapel, link({ mapel })],
              [
                'Bidang materi',
                selected?.bidang ?? 'Semua',
                link({ mapel, bidang: selected?.bidang })
              ],
              ['Bab', selected?.bab ?? 'Semua', link({ mapel, bab: selected?.bab })]
            ]}
          />
        </div>
        <p className="mapel-title">Mapel</p>
        <MapelPicker
          className="mapel-picker"
          items={['Semua', ...mapels]}
          value={mapel}
          to={(m) => link({ mapel: m })}
        />
        {!semua && (
          <>
            <p className="bidang-title">Bidang materi</p>
            <div className="bidang-list">
              {[
                '',
                ...uniqueOf(
                  materials.filter((m) => m.mapel === mapel),
                  'bidang'
                )
              ].map((b) => (
                <Link
                  key={b}
                  to={link({ mapel, bidang: b })}
                  preventScrollReset
                  className={cx('bidang', b === bidang ? 'is-on' : 'is-off')}
                >
                  {b || 'Semua'}
                </Link>
              ))}
            </div>
          </>
        )}

        {error && (
          <>
            <p role="alert">Gagal memuat modul: {errorText(error)}</p>
            <Button variant="outline" size="sm" onClick={refetch}>
              Coba lagi
            </Button>
          </>
        )}
        {loading && <ModuleSkeleton />}
        {!loading && !error && materials.length === 0 && (
          <Empty
            title="Belum ada modul"
            body="Modul untuk jenjangmu belum tersedia. Coba lagi nanti."
          />
        )}
        {!loading &&
          !error &&
          materials.length > 0 &&
          (filtering ? (
            <section className="found">
              <h2 className="found-title">
                {currentQuery ? `Hasil untuk “${currentQuery}”` : 'Hasil filter'}
              </h2>
              <p className="found-count">{matches.length} PDF</p>
              {matches.length ? (
                <Card className="found-list">
                  {matches.map((m) => (
                    <PdfRow key={m.id} material={m} showGrade onDownload={download} />
                  ))}
                </Card>
              ) : (
                <Empty title="PDF tidak ditemukan" body="Coba kata kunci lain atau reset filter.">
                  <Button variant="secondary" to={link({ mapel })}>
                    Reset
                  </Button>
                </Empty>
              )}
            </section>
          ) : (
            <>
              <section className="bab">
                <h2 className="bab-title">{semua ? 'Semua bab' : `Bab di ${bidang || mapel}`}</h2>
                <p className="bab-sub">Urut sesuai kurikulum</p>
                <div className="bab-grid">
                  {groups.map((g) => (
                    <Link
                      key={g.bab}
                      to={link({ mapel, bab: g.bab })}
                      preventScrollReset
                      className={cx('bab-card', g === selected ? 'is-on' : 'is-off')}
                    >
                      <Cover
                        mapel={g.mapel}
                        bab={g.bab}
                        badge="Bab"
                        title={g.bab}
                        className="bab-cover"
                      />
                      <p className="bab-meta">
                        {g.list.length} PDF · {g.opened ? `${g.opened} dibuka` : 'belum dibuka'}
                      </p>
                      <Bar
                        value={g.percent}
                        color={mapelStyle(g.mapel).color}
                        className="bab-bar"
                      />
                    </Link>
                  ))}
                </div>
              </section>
              {selected && (
                <section className="sub">
                  <h2 className="sub-title">Subbab · {selected.bab}</h2>
                  <p className="sub-note">
                    {selected.list.length} PDF · {selected.opened} sudah dibuka · tiap PDF berisi
                    topik: pengertian, contoh soal, langkah, latihan, rangkuman
                  </p>
                  <Card className="sub-list">
                    {selected.list.map((m) => (
                      <PdfRow key={m.id} material={m} showGrade onDownload={download} />
                    ))}
                  </Card>
                </section>
              )}
            </>
          ))}
      </Wrapper>
    </StudentPage>
  )
}
