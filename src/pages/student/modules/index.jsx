import { useEffect, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { CURRICULUM, MAPEL, mapelStyle } from '@/shared/curriculum'
import { useDb } from '@/shared/store'
import { babGroups, recentModules, useMaterials } from '@/shared/student/data'
import { pageOfTopic, TOPICS } from '@/shared/student/pdf'
import { useStudent } from '@/shared/student/profile'
import { Bar, Cover, Heading, MapelPicker, PdfRow, StudentPage } from '@/shared/student/ui'
import { Button, cx, Empty, Icon, useQuery } from '@/shared/ui'
import { Card } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

import Aside from './components/Aside'
import Crumbs from './components/Crumbs'
import FilterButton from './components/FilterButton'
import { download, link } from './utils'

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
    background-color: ${({ theme }) => theme.colors.primary};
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
    background-color: #ffffff;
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

const topicLinks = (m) => TOPICS.map((t) => [t, pageOfTopic(t, m.pages)])

export default function Modules() {
  const q = useQuery()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const history = useDb('sHistory')
  const user = useStudent()
  const all = useMaterials()
  const materials = all.filter((m) => m.jenjang === user.jenjang)
  const [search, setSearch] = useState(q.get('q'))
  const currentQuery = q.get('q')
  useEffect(() => setSearch(currentQuery), [currentQuery])

  if (params.get('lanjut')) {
    const last = recentModules(materials, history)[0] ?? materials[0]
    if (last) return <Navigate to={`/student/modules/${last.id}?hal=${last.page}`} replace />
  }

  const mapel = q.get('mapel', 'Matematika')
  const semua = mapel === 'Semua'
  const bidang = q.get('bidang')
  const filters = { kelas: q.get('kelas'), status: q.get('status'), sub: q.get('sub') }
  const filtering = Boolean(currentQuery || filters.kelas || filters.status || filters.sub)
  const passes = (m) =>
    (!filters.kelas || String(m.kelas) === filters.kelas) &&
    (!filters.status ||
      (filters.status === 'dibuka' ? m.state !== 'belum' : m.state === filters.status)) &&
    (!filters.sub || m.title === filters.sub) &&
    (!currentQuery || m.title.toLowerCase().includes(currentQuery.toLowerCase()))

  const scope = materials.filter(
    (m) => (semua || m.mapel === mapel) && (!bidang || m.bidang === bidang)
  )
  const groups = babGroups(scope)
  const selected = groups.find((g) => g.bab === q.get('bab')) ?? groups[0]
  const matches = scope.filter((m) => (!q.get('bab') || m.bab === q.get('bab')) && passes(m))

  return (
    <StudentPage title="Modul" aside={<Aside materials={materials} history={history} />}>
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
            grades={[...new Set(materials.map((m) => String(m.kelas)))].sort()}
            initial={{
              mapel: semua ? '' : mapel,
              bidang,
              bab: q.get('bab'),
              topik: '',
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
              ['Bab', selected?.bab ?? 'Semua', link({ mapel, bab: selected?.bab })],
              ['Subbab', filters.sub || 'Semua PDF'],
              ['Topik', 'Semua']
            ]}
          />
        </div>
        <p className="mapel-title">Mapel</p>
        <MapelPicker
          className="mapel-picker"
          items={['Semua', ...MAPEL]}
          value={mapel}
          to={(m) => link({ mapel: m })}
        />
        {!semua && (
          <>
            <p className="bidang-title">Bidang materi</p>
            <div className="bidang-list">
              {['', ...(CURRICULUM[mapel] ?? []).map((b) => b.name)].map((b) => (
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

        {filtering ? (
          <section className="found">
            <h2 className="found-title">
              {currentQuery ? `Hasil untuk “${currentQuery}”` : 'Hasil filter'}
            </h2>
            <p className="found-count">{matches.length} PDF</p>
            {matches.length ? (
              <Card className="found-list">
                {matches.map((m) => (
                  <PdfRow
                    key={m.id}
                    material={m}
                    showGrade
                    topics={topicLinks(m)}
                    onDownload={download}
                  />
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
                    <Bar value={g.percent} color={mapelStyle(g.mapel).color} className="bab-bar" />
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
                    <PdfRow
                      key={m.id}
                      material={m}
                      showGrade
                      topics={topicLinks(m)}
                      onDownload={download}
                    />
                  ))}
                </Card>
              </section>
            )}
          </>
        )}
      </Wrapper>
    </StudentPage>
  )
}
