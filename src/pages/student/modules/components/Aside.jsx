import { Link } from 'react-router-dom'
import styled from 'styled-components'

import { MAPEL, mapelStyle } from '@/shared/curriculum'
import { dayLabel, recentModules } from '@/shared/student/data'
import { Bar, Cover, TutorCard } from '@/shared/student/ui'
import { hover } from '@/styles/theme'

const Recent = styled.section`
  .recent-title {
    margin-bottom: 12px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .recent-list {
    gap: 12px;
    display: flex;
    flex-direction: column;
  }
  .recent-row {
    padding: 4px;
    border-radius: 16px;
    gap: 12px;
    display: flex;
    align-items: center;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .recent-cover {
    height: 48px;
    width: 64px;
    flex-shrink: 0;
  }
  .recent-body {
    min-width: 0;
  }
  .recent-name {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .recent-meta {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .recent-empty {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const MapelProgress = styled.section`
  .progress-title {
    margin-bottom: 12px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .progress-list {
    gap: 16px;
    display: flex;
    flex-direction: column;
  }
  .progress-row {
    margin-bottom: 6px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    justify-content: space-between;
  }
  .progress-mapel {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .progress-count {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function Aside({ materials, history }) {
  const recent = recentModules(materials, history).slice(0, 3)
  return (
    <>
      <Recent>
        <h2 className="recent-title">Terakhir kamu buka</h2>
        <div className="recent-list">
          {recent.map((m) => (
            <Link key={m.id} to={`/student/modules/${m.id}?hal=${m.page}`} className="recent-row">
              <Cover mapel={m.mapel} small className="recent-cover" />
              <div className="recent-body">
                <p className="recent-name">{m.title}</p>
                <p className="recent-meta">
                  {m.state === 'selesai'
                    ? 'Sudah selesai'
                    : `${dayLabel(m.openedAt)} · hal. ${m.page}/${m.pages}`}
                </p>
              </div>
            </Link>
          ))}
          {!recent.length && <p className="recent-empty">Belum ada PDF yang dibuka.</p>}
        </div>
      </Recent>
      <MapelProgress>
        <h2 className="progress-title">Progres modul</h2>
        <div className="progress-list">
          {MAPEL.map((mapel) => {
            const list = materials.filter((m) => m.mapel === mapel)
            const opened = list.filter((m) => m.state !== 'belum').length
            return (
              <div key={mapel}>
                <div className="progress-row">
                  <span className="progress-mapel">{mapel}</span>
                  <span className="progress-count">
                    {opened}/{list.length} PDF
                  </span>
                </div>
                <Bar
                  value={list.length ? (opened / list.length) * 100 : 0}
                  color={mapelStyle(mapel).color}
                />
              </div>
            )
          })}
        </div>
      </MapelProgress>
      <TutorCard />
    </>
  )
}
