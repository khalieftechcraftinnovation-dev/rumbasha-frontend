import styled from 'styled-components'

import { Icon } from '@/shared/ui'

export const CARD_STYLE = {
  daily: [
    ['primarySoft', 'clipboard-check'],
    ['accentSoft', 'chart-line'],
    ['infoSoft', 'alarm-clock'],
    ['destructiveSoft', 'triangle-alert']
  ],
  rumath: [
    ['primarySoft', 'repeat'],
    ['accentSoft', 'circle-check'],
    ['successSoft', 'circle-play'],
    ['cream', 'coins']
  ]
}

const Wrapper = styled.div`
  border-radius: 20px;
  padding: 20px;
  background-color: ${({ $tone, theme }) => theme.colors[$tone]};

  .stat-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
  }
  .stat-head {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .stat-icon {
    display: grid;
    width: 40px;
    height: 40px;
    place-items: center;
    border-radius: 9999px;
    background-color: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.primary};

    svg {
      width: 18px;
      height: 18px;
    }
  }
  .stat-label {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.ink2};
  }
  .stat-value {
    margin-top: 16px;
    font-size: 30px;
    font-weight: 700;
    line-height: 1;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.ink};
  }
  .stat-title {
    margin-top: 12px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .stat-sub {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

export default function StatCard({ tone, icon, label, value, title, sub, trend }) {
  return (
    <Wrapper $tone={tone}>
      <div className="stat-top">
        <div className="stat-head">
          <span className="stat-icon">
            <Icon name={icon} />
          </span>
          <span className="stat-label">{label}</span>
        </div>
        {trend}
      </div>
      <p className="stat-value">{value}</p>
      <p className="stat-title">{title}</p>
      <p className="stat-sub">{sub}</p>
    </Wrapper>
  )
}
