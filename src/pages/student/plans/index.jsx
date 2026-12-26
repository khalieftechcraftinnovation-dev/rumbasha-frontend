import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

import PageLoader from '@/components/common/PageLoader'
import { WA_URL } from '@/content/common'
import useFetch from '@/hooks/useFetch'
import { coinPackageService, planService } from '@/services'
import { dayLabel, daysUntil, num, rupiah, rupiahShort } from '@/shared/student/data'
import { useStudent } from '@/shared/student/profile'
import { MyStats, StudentPage } from '@/shared/student/ui'
import { Button, Card, cx, Empty, Icon, Segment } from '@/shared/ui'
import { transition } from '@/styles/mixins'
import { hover, up } from '@/styles/theme'

const Wrapper = styled.div`
  .plans-title {
    margin-bottom: 16px;
    display: none;
    font-size: 26px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
    ${up.lg} {
      display: block;
    }
  }
  .summary {
    padding: 20px;
    gap: 16px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .summary-label {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .summary-plan {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .summary-coin {
    text-align: right;
  }
  .summary-amount {
    font-size: 22px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .tabs {
    margin-top: 20px;
  }
  .periods {
    margin-top: 12px;
    width: fit-content;
  }
  .plan-list {
    gap: 16px;
    margin-top: 16px;
    display: flex;
    flex-direction: column;
  }
  .plan {
    padding: 20px;
    position: relative;
    ${up.sm} {
      padding: 24px;
    }
  }
  .plan.is-featured {
    box-shadow:
      0 0 0 2px color-mix(in oklab, ${({ theme }) => theme.colors.accent} 50%, transparent),
      0 8px 24px 0 #0e11680f;
  }
  .plan-badge {
    border-radius: 12px;
    padding-inline: 10px;
    padding-block: 4px;
    right: 20px;
    top: 20px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    position: absolute;
    background-color: ${({ theme }) => theme.colors.accentSoft};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accentInk};
  }
  .plan-name {
    padding-right: 144px;
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .plan-tagline {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .price-row {
    gap: 8px;
    margin-top: 8px;
    display: flex;
    align-items: baseline;
  }
  .price {
    font-size: 30px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.ink};
    letter-spacing: -0.02em;
  }
  .price-unit {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .price-old {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    text-decoration-line: line-through;
    color: ${({ theme }) => theme.colors.faint};
  }
  .price-total {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .features {
    gap: 8px;
    margin-top: 12px;
    display: flex;
    flex-direction: column;
  }
  .feature {
    gap: 8px;
    display: flex;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    align-items: flex-start;
    color: ${({ theme }) => theme.colors.ink};
  }
  .feature-icon {
    margin-top: 2px;
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.success};
  }
  .plan-button {
    margin-top: 16px;
    width: 100%;
  }
  .coins {
    margin-top: 20px;
  }
  .coins-title {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .coins-sub {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .coin-grid {
    gap: 12px;
    margin-top: 12px;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .coin-card {
    padding: 16px;
    border-radius: 20px;
    position: relative;
    text-align: left;
    ${transition};
  }
  .coin-card.is-on {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    box-shadow: 0 0 0 2px
      color-mix(in oklab, ${({ theme }) => theme.colors.primary} 30%, transparent);
  }
  .coin-card.is-off {
    background-color: ${({ theme }) => theme.colors.card};
    box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.border2};
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .coin-amount {
    font-size: 19px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .coin-note {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .coin-price {
    margin-top: 8px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .coin-dot {
    border-radius: 9999px;
    width: 10px;
    height: 10px;
    right: 16px;
    top: 16px;
    position: absolute;
    background-color: ${({ theme }) => theme.colors.primaryFill};
  }
  .coin-buy {
    margin-top: 20px;
    width: 100%;
  }
  .buy-note {
    margin-top: 16px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .state {
    margin-top: 16px;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

// Harga per periode dari backend (prices.monthly / semester / yearly; null = tidak dijual)
const PERIOD_OPTIONS = [
  { key: 'monthly', label: 'Bulanan', months: 1 },
  { key: 'semester', label: 'Semester', months: 6 },
  { key: 'yearly', label: 'Tahunan', months: 12 }
]

// Pembayaran dicatat admin (FR-SUB-019, FR-TOK-019); belum ada pembelian mandiri di backend
const chatAdmin = (text) => `${WA_URL}?text=${encodeURIComponent(`Halo admin Rumbasha, ${text}`)}`

export default function Plans() {
  const [params] = useSearchParams()
  const user = useStudent()
  const [tab, setTab] = useState(() => (params.get('tab') === 'coin' ? 'coin' : 'paket'))
  const wanted = params.get('tab')
  useEffect(() => setTab(wanted === 'coin' ? 'coin' : 'paket'), [wanted])
  const plansReq = useFetch(() => planService.list(), [])
  const coinsReq = useFetch(() => coinPackageService.list(), [])
  const plans = plansReq.data?.plans ?? []
  const coinPacks = coinsReq.data ?? []
  const sold = PERIOD_OPTIONS.filter((o) => plans.some((p) => p.prices?.[o.key] != null))
  const [period, setPeriod] = useState('monthly')
  const active = sold.find((o) => o.key === period) ?? sold[0]
  const [coinId, setCoinId] = useState(null)
  const pack = coinPacks.find((c) => c.id === coinId) ?? coinPacks[1] ?? coinPacks[0]

  return (
    <StudentPage title="Paket & Coin" aside={<MyStats />}>
      <Wrapper className="page-content">
        <h1 className="plans-title">Paket & Coin</h1>
        <Card className="summary">
          <div>
            <p className="summary-label">Paket aktif</p>
            <p className="summary-plan">
              {[user.package || 'Belum ada paket', user.grade && `Kelas ${user.grade}`]
                .filter(Boolean)
                .join(' · ')}
            </p>
            {user.planUntil && (
              <p className="summary-label">
                Sampai {dayLabel(user.planUntil, true)} ·{' '}
                {user.daysLeft ?? daysUntil(user.planUntil)} hari lagi
              </p>
            )}
          </div>
          <div className="summary-coin">
            <p className="summary-label">Coin</p>
            <p className="summary-amount">{num(user.coin)}</p>
          </div>
        </Card>
        <Segment
          className="tabs"
          flush
          size="lg"
          value={tab}
          onChange={setTab}
          items={[
            { key: 'paket', label: 'Paket langganan' },
            { key: 'coin', label: 'Isi coin' }
          ]}
        />
        {tab === 'paket' ? (
          <>
            {plansReq.loading && !plansReq.data && <PageLoader compact label="Memuat paket…" />}
            {plansReq.error && (
              <Empty title="Paket belum bisa dimuat" body="Periksa koneksi, lalu coba lagi.">
                <Button variant="ghost" onClick={plansReq.refetch}>
                  Coba lagi
                </Button>
              </Empty>
            )}
            {!plansReq.loading && !plansReq.error && !plans.length && (
              <Empty title="Belum ada paket" body="Paket untuk jenjangmu belum tersedia." />
            )}
            {sold.length > 1 && (
              <Segment
                className="periods"
                flush
                value={active.key}
                onChange={setPeriod}
                items={sold.map((o) => ({ key: o.key, label: o.label }))}
              />
            )}
            <div className="plan-list">
              {active &&
                plans.map((p) => {
                  const total = p.prices?.[active.key]
                  const monthly = total == null ? null : Math.round(total / active.months)
                  return (
                    <Card key={p.id} className={cx('plan', p.is_featured && 'is-featured')}>
                      {p.is_featured && <span className="plan-badge">Paling banyak dipilih</span>}
                      <p className="plan-name">{p.name}</p>
                      {p.description && <p className="plan-tagline">{p.description}</p>}
                      {monthly == null ? (
                        <p className="price-total">Tidak dijual untuk periode ini</p>
                      ) : (
                        <>
                          <div className="price-row">
                            <span className="price">{rupiahShort(monthly)}</span>
                            <span className="price-unit">/bulan</span>
                            {active.key === 'monthly' && p.prices?.strike_monthly && (
                              <span className="price-old">
                                {rupiahShort(p.prices.strike_monthly)}
                              </span>
                            )}
                          </div>
                          {active.months > 1 && (
                            <p className="price-total">
                              Dibayar {rupiah(total)} untuk {active.months} bulan
                            </p>
                          )}
                        </>
                      )}
                      <ul className="features">
                        {(p.highlights ?? []).map((f) => (
                          <li key={f} className="feature">
                            <Icon name="check" className="feature-icon" /> {f}
                          </li>
                        ))}
                        {p.monthly_coin > 0 && (
                          <li className="feature">
                            <Icon name="check" className="feature-icon" /> {num(p.monthly_coin)}{' '}
                            coin tiap bulan
                          </li>
                        )}
                      </ul>
                      <Button
                        variant={p.is_featured ? 'accent' : 'ghost'}
                        size="lg"
                        className="plan-button"
                        disabled={monthly == null}
                        href={chatAdmin(`saya mau beli paket ${p.name} (${active.label}).`)}
                      >
                        Beli lewat admin
                      </Button>
                    </Card>
                  )
                })}
            </div>
            {plans.length > 0 && (
              <p className="buy-note">
                Pembayaran dicatat admin. Klik tombol di atas untuk menghubungi admin lewat
                WhatsApp.
              </p>
            )}
          </>
        ) : (
          <section className="coins">
            <p className="coins-title">Isi coin</p>
            <p className="coins-sub">Untuk RUMATH, Daily Quiz tambahan, dan tryout tambahan.</p>
            {coinsReq.loading && !coinsReq.data && (
              <PageLoader compact label="Memuat paket coin…" />
            )}
            {coinsReq.error && (
              <Empty title="Paket coin belum bisa dimuat" body="Periksa koneksi, lalu coba lagi.">
                <Button variant="ghost" onClick={coinsReq.refetch}>
                  Coba lagi
                </Button>
              </Empty>
            )}
            {!coinsReq.loading && !coinsReq.error && !coinPacks.length && (
              <Empty title="Belum ada paket coin" body="Paket coin belum tersedia." />
            )}
            <div className="coin-grid">
              {coinPacks.map((c) => {
                const on = c.id === pack?.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setCoinId(c.id)}
                    aria-pressed={on}
                    className={cx('coin-card', on ? 'is-on' : 'is-off')}
                  >
                    <p className="coin-amount">{num(c.coin_amount)} coin</p>
                    {c.description && <p className="coin-note">{c.description}</p>}
                    <p className="coin-price">{rupiah(c.price)}</p>
                    {on && <span className="coin-dot" />}
                  </button>
                )
              })}
            </div>
            {pack && (
              <>
                <Button
                  variant="accent"
                  size="lg"
                  className="coin-buy"
                  href={chatAdmin(`saya mau isi ${num(pack.coin_amount)} coin.`)}
                >
                  Beli {num(pack.coin_amount)} coin lewat admin · {rupiah(pack.price)}
                </Button>
                <p className="buy-note">
                  Pembayaran dicatat admin. Coin masuk setelah admin mengonfirmasi.
                </p>
              </>
            )}
          </section>
        )}
      </Wrapper>
    </StudentPage>
  )
}
