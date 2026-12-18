import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import styled from 'styled-components'

import { purchase } from '@/shared/student/actions'
import {
  dayLabel,
  daysUntil,
  num,
  PERIODS,
  rupiah,
  rupiahShort,
  STATIC
} from '@/shared/student/data'
import { useStudent } from '@/shared/student/profile'
import { MyStats, StudentPage } from '@/shared/student/ui'
import { Button, Card, cx, Dialog, Icon, Rumbi, Segment } from '@/shared/ui'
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
    background-color: #ffffff;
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
    background-color: ${({ theme }) => theme.colors.primary};
  }
  .coin-buy {
    margin-top: 20px;
    width: 100%;
  }
  .paid {
    padding-block: 8px;
    text-align: center;
  }
  .paid-rumbi {
    margin-inline: auto;
    height: 112px;
  }
  .paid-title {
    gap: 8px;
    margin-top: 12px;
    display: flex;
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    align-items: center;
    justify-content: center;
    color: ${({ theme }) => theme.colors.ink};
  }
  .paid-icon {
    width: 20px;
    height: 20px;
    color: ${({ theme }) => theme.colors.success};
  }
  .paid-message {
    margin-top: 4px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .paid-close {
    margin-top: 20px;
    width: 100%;
  }
  .order-head {
    gap: 16px;
    padding-right: 32px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
  }
  .order-label {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .order-hint {
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .order-amount {
    font-size: 18px;
    line-height: ${1.75 / 1.125};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .method-title {
    margin-bottom: 8px;
    margin-top: 20px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .methods {
    gap: 4px;
    display: flex;
    flex-direction: column;
  }
  .method {
    border-radius: 16px;
    gap: 12px;
    padding-inline: 12px;
    padding-block: 12px;
    display: flex;
    align-items: center;
    text-align: left;
    ${transition};
  }
  .method.is-on {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  .method.is-off {
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .method-icon {
    width: 20px;
    height: 20px;
    color: ${({ theme }) => theme.colors.ink};
  }
  .method-body {
    flex: 1 1 0%;
  }
  .method-name {
    display: block;
    font-size: 15px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }
  .method-hint {
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .method-radio {
    border-radius: 9999px;
    width: 18px;
    height: 18px;
  }
  .method-radio.is-on {
    border-width: 5px;
    border-color: ${({ theme }) => theme.colors.primary};
  }
  .method-radio.is-off {
    border-width: 1px;
    border-color: #c9cbe0;
  }
  .preview-note {
    border-radius: 12px;
    padding-inline: 12px;
    padding-block: 8px;
    margin-top: 16px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .pay {
    margin-top: 16px;
    width: 100%;
  }
`

const METHODS = [
  ['QRIS', 'qr-code', 'Bayar dari aplikasi bank atau e-wallet'],
  ['Virtual Account', 'landmark', 'Transfer dari ATM atau m-banking'],
  ['E-wallet', 'wallet', 'Saldo dompet digital']
]

export default function Plans() {
  const [params] = useSearchParams()
  const user = useStudent()
  const [tab, setTab] = useState(() => (params.get('tab') === 'coin' ? 'coin' : 'paket'))
  const wanted = params.get('tab')
  useEffect(() => setTab(wanted === 'coin' ? 'coin' : 'paket'), [wanted])
  const [period, setPeriod] = useState('bulanan')
  const [coinId, setCoinId] = useState(STATIC.coinPacks[1]?.id ?? STATIC.coinPacks[0]?.id)
  const [order, setOrder] = useState(null)
  const [method, setMethod] = useState('QRIS')
  const [paid, setPaid] = useState(null)
  const plan = PERIODS.find((p) => p.key === period)
  const pack = STATIC.coinPacks.find((p) => p.id === coinId)
  const close = () => {
    setOrder(null)
    setPaid(null)
  }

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
            <Segment
              className="periods"
              value={period}
              onChange={setPeriod}
              items={PERIODS.map((p) => ({ key: p.key, label: p.label }))}
            />
            <div className="plan-list">
              {STATIC.packages.map((p) => {
                const monthly = Math.round(p.price * (1 - plan.discount))
                const total = monthly * plan.months
                return (
                  <Card key={p.id} className={cx('plan', p.highlight && 'is-featured')}>
                    {p.highlight && <span className="plan-badge">Paling banyak dipilih</span>}
                    <p className="plan-name">{p.name}</p>
                    {p.tagline && <p className="plan-tagline">{p.tagline}</p>}
                    <div className="price-row">
                      <span className="price">{rupiahShort(monthly)}</span>
                      <span className="price-unit">/bulan</span>
                      {p.priceOriginal && (
                        <span className="price-old">{rupiahShort(p.priceOriginal)}</span>
                      )}
                    </div>
                    {plan.months > 1 && (
                      <p className="price-total">
                        Dibayar {rupiah(total)} untuk {plan.months} bulan
                      </p>
                    )}
                    <ul className="features">
                      {p.features.map((f) => (
                        <li key={f} className="feature">
                          <Icon name="check" className="feature-icon" /> {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant={p.highlight ? 'accent' : 'ghost'}
                      size="lg"
                      className="plan-button"
                      onClick={() =>
                        setOrder({
                          type: 'paket',
                          packageId: p.id,
                          period,
                          amount: total,
                          label: `${p.name} · ${plan.label.replace(/ −.*/, '')}`
                        })
                      }
                    >
                      Pilih paket
                    </Button>
                  </Card>
                )
              })}
            </div>
          </>
        ) : (
          <section className="coins">
            <p className="coins-title">Isi coin</p>
            <p className="coins-sub">Untuk RUMATH, Daily Quiz tambahan, dan tryout tambahan.</p>
            <div className="coin-grid">
              {STATIC.coinPacks.map((p) => {
                const on = p.id === coinId
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setCoinId(p.id)}
                    aria-pressed={on}
                    className={cx('coin-card', on ? 'is-on' : 'is-off')}
                  >
                    <p className="coin-amount">{num(p.coin)} coin</p>
                    <p className="coin-note">{p.note}</p>
                    <p className="coin-price">{rupiah(p.price)}</p>
                    {on && <span className="coin-dot" />}
                  </button>
                )
              })}
            </div>
            {pack && (
              <Button
                variant="accent"
                size="lg"
                className="coin-buy"
                onClick={() =>
                  setOrder({
                    type: 'coin',
                    packageId: pack.id,
                    amount: pack.price,
                    label: `Beli ${num(pack.coin)} coin`
                  })
                }
              >
                Beli {num(pack.coin)} coin · {rupiah(pack.price)}
              </Button>
            )}
          </section>
        )}
        <Dialog open={Boolean(order)} onClose={close} size="sm">
          {order &&
            (paid ? (
              <div className="paid">
                <Rumbi pose="yey" className="paid-rumbi" />
                <p className="paid-title">
                  <Icon name="circle-check" className="paid-icon" /> Pembayaran berhasil
                </p>
                <p className="paid-message">{paid.message}</p>
                <Button size="lg" className="paid-close" onClick={close}>
                  Selesai
                </Button>
              </div>
            ) : (
              <>
                <div className="order-head">
                  <div>
                    <p className="order-label">{order.label}</p>
                    <p className="order-hint">Masuk ke akun setelah pembayaran berhasil.</p>
                  </div>
                  <p className="order-amount">{rupiah(order.amount)}</p>
                </div>
                <p className="method-title">Metode pembayaran</p>
                <div className="methods">
                  {METHODS.map(([key, icon, hint]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setMethod(key)}
                      aria-pressed={method === key}
                      className={cx('method', method === key ? 'is-on' : 'is-off')}
                    >
                      <Icon name={icon} className="method-icon" />
                      <span className="method-body">
                        <span className="method-name">{key}</span>
                        <span className="method-hint">{hint}</span>
                      </span>
                      <span className={cx('method-radio', method === key ? 'is-on' : 'is-off')} />
                    </button>
                  ))}
                </div>
                <p className="preview-note">
                  Mode preview: pembayaran disimulasikan langsung berhasil, tidak ada uang yang
                  ditarik.
                </p>
                <Button
                  variant="accent"
                  size="lg"
                  className="pay"
                  onClick={() => setPaid(purchase({ ...order, method }))}
                >
                  Bayar {rupiah(order.amount)}
                </Button>
              </>
            ))}
        </Dialog>
      </Wrapper>
    </StudentPage>
  )
}
