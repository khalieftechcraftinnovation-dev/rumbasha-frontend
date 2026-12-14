import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

import NotFoundPage from '@/pages/landing/not-found'
import { toggleSavedVideo } from '@/shared/student/actions'
import { StudentPage, TutorCard, useVideos, VideoThumb } from '@/shared/student/ui'
import { Button, Icon } from '@/shared/ui'
import { hover } from '@/styles/theme'

import Player from './components/Player'

const Wrapper = styled.div`
  .watch-meta {
    margin-top: 16px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .watch-title {
    margin-top: 4px;
    font-size: 22px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.01em;
  }
  .watch-text {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .watch-actions {
    gap: 8px;
    margin-top: 16px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }
  .more-title {
    margin-bottom: 8px;
    margin-top: 32px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .more-list {
    gap: 12px;
    display: flex;
    flex-direction: column;
  }
  .more-row {
    padding: 4px;
    border-radius: 16px;
    gap: 16px;
    display: flex;
    align-items: center;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.sidebar};
      }
    }
  }
  .more-thumb {
    height: 72px;
    width: 124px;
    flex-shrink: 0;
  }
  .more-body {
    min-width: 0;
    flex: 1 1 0%;
  }
  .more-name {
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .more-position {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .more-check {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.success};
  }
`

export default function RumathVideo() {
  const { id } = useParams()
  const videos = useVideos()
  const video = videos.find((v) => String(v.id) === id)
  if (!video) return <NotFoundPage overlay />
  const list = videos.filter((v) => v.kind === video.kind)

  return (
    <StudentPage title={video.kind} back="/student/rumath" aside={<TutorCard />}>
      <Wrapper className="page-content">
        <Player key={video.id} video={video} />
        <p className="watch-meta">
          RUMATH · {video.kind} · video {video.position} dari {list.length}
        </p>
        <h1 className="watch-title">{video.title}</h1>
        <p className="watch-text">{video.description}</p>
        <div className="watch-actions">
          <Button to={`/student/rumath?jenis=${encodeURIComponent(video.kind)}`}>
            <Icon name="pencil" /> Latihan {video.kind}
          </Button>
          <Button
            variant="ghost"
            aria-pressed={video.saved}
            onClick={() => toggleSavedVideo(video.id)}
          >
            <Icon name={video.saved ? 'bookmark-check' : 'bookmark'} />{' '}
            {video.saved ? 'Tersimpan' : 'Simpan'}
          </Button>
          {video.url && (
            <Button variant="ghost" href={video.url}>
              <Icon name="external-link" /> Buka video
            </Button>
          )}
        </div>
        {list.length > 1 && (
          <>
            <h2 className="more-title">Video lain</h2>
            <div className="more-list">
              {list
                .filter((v) => v.id !== video.id)
                .map((v) => (
                  <Link key={v.id} to={`/student/rumath/video/${v.id}`} className="more-row">
                    <VideoThumb
                      kind={v.kind}
                      seconds={v.total}
                      progress={v.percent}
                      className="more-thumb"
                    />
                    <div className="more-body">
                      <p className="more-name">{v.title}</p>
                      <p className="more-position">
                        Video {v.position}
                        {v.done && ' · selesai'}
                      </p>
                    </div>
                    {v.done && <Icon name="circle-check" className="more-check" />}
                  </Link>
                ))}
            </div>
          </>
        )}
      </Wrapper>
    </StudentPage>
  )
}
