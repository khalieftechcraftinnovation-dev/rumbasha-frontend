import styled from 'styled-components'

import { num } from '@/shared/student/data'
import { Avatar } from '@/shared/ui'
import { up } from '@/styles/theme'

import Trophy from './Trophy'

const Wrapper = styled.div`
  display: flex;
  min-width: 0;
  flex: 1 1 0%;
  flex-direction: column;
  align-items: center;

  .podium-avatar {
    width: 56px;
    height: 56px;
  }
  .podium-name {
    margin-top: 8px;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: center;
    font-size: 16px;
    line-height: 1.5;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.ink};
  }
  .podium-school {
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: center;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .podium-stats {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 6px 0 44px;
  }
  .podium-nilai {
    margin-top: 2px;
    font-size: 11px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .podium-score {
    border-radius: 9999px;
    background-color: color-mix(
      in oklab,
      ${({ theme }) => theme.colors.inkSurface} 85%,
      transparent
    );
    padding: 2px 10px;
    font-size: 16px;
    line-height: 1.5;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: #fff;
  }
  .podium-block {
    position: relative;
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;
    border-top-left-radius: 16px;
    border-top-right-radius: 16px;
    padding-top: 36px;
    color: ${({ theme }) => theme.colors.ink};
  }
  .podium-medal {
    position: absolute;
    top: 0;
    left: 50%;
    display: grid;
    width: 48px;
    height: 48px;
    place-items: center;
    translate: -50% -50%;
    border-radius: 9999px;
    background-color: #fff;
  }
  .podium-trophy {
    width: 32px;
    height: 32px;
  }
  .podium-place {
    font-size: 26px;
    font-weight: 700;
    line-height: 1;
  }
  .podium-label {
    margin-top: 6px;
    padding-bottom: 8px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.ink2};

    ${up.sm} {
      font-size: 15px;
    }
  }

  &.is-place-1 {
    .podium-avatar {
      width: 68px;
      height: 68px;
      box-shadow: 0 0 0 4px #ffd66b;
    }
    .podium-name {
      font-size: 17px;
    }
    .podium-score {
      background-color: ${({ theme }) => theme.colors.inkSurface};
      font-size: 18px;
      line-height: ${1.75 / 1.125};
    }
    .podium-block {
      height: 144px;
      padding-top: 40px;
      background-image: linear-gradient(to bottom in oklab, #ff9a4d, #f47a22);
      color: #fff;
    }
    .podium-medal {
      width: 56px;
      height: 56px;
      box-shadow:
        0 0 0 4px #ffd66b,
        0 4px 12px rgba(14, 17, 104, 0.18);
    }
    .podium-trophy {
      width: 36px;
      height: 36px;
    }
    .podium-place {
      font-size: 32px;
    }
    .podium-label {
      font-size: 15px;
      line-height: 1.5;
      color: #fff;

      ${up.sm} {
        font-size: 16px;
      }
    }
  }
  &.is-place-2 {
    .podium-avatar {
      box-shadow: 0 0 0 4px #dfe3ec;
    }
    .podium-block {
      height: 116px;
      background-color: #eef1f7;
    }
    .podium-medal {
      box-shadow:
        0 0 0 4px #dfe3ec,
        0 4px 12px rgba(14, 17, 104, 0.18);
    }
  }
  &.is-place-3 {
    .podium-avatar {
      box-shadow: 0 0 0 4px #f6d6bd;
    }
    .podium-block {
      height: 102px;
      background-color: #fdeee2;
    }
    .podium-medal {
      box-shadow:
        0 0 0 4px #f6d6bd,
        0 4px 12px rgba(14, 17, 104, 0.18);
    }
  }
`

export default function PodiumColumn({ row }) {
  return (
    <Wrapper className={`is-place-${row.place}`}>
      <Avatar n={row.avatar} src={row.photo} className="podium-avatar" />
      <p className="podium-name">{row.name}</p>
      <p className="podium-school">{row.school}</p>
      <div className="podium-stats">
        <p className="podium-score">{num(row.score)}</p>
        {row.nilai != null && <p className="podium-nilai">Nilai {num(row.nilai)}</p>}
      </div>
      <div className="podium-block">
        <span className="podium-medal">
          <Trophy rank={row.place} className="podium-trophy" />
        </span>
        <span className="podium-place">{row.place}</span>
        <span className="podium-label">Juara {row.place}</span>
      </div>
    </Wrapper>
  )
}
