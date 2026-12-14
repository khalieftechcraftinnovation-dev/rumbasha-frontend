import { Button, IconChevronRight, IconLock, LinkButton, Rumbi } from '@/components/app-ui'
import { MAPEL_EN, QUIZ_UI } from '@/content/quiz'
import useLocalized from '@/hooks/useLocalized'
import { SUGGESTION } from '@/services/quiz'

import { C } from '../constants'
import { Bars, ResultCard, ResultMain, Score, Suggest } from '../styles'
import { fill } from '../utils'

const formatRb = (n) =>
  n >= 1e6
    ? `Rp${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })}jt`
    : n >= 1e3
      ? `Rp${Math.round(n / 1e3)}rb`
      : `Rp${n.toLocaleString('id-ID')}`

export default function ResultPhase({ result, onRestart }) {
  const { l, lang } = useLocalized()
  const mapelName = (m) => (lang === 'en' ? (MAPEL_EN[m] ?? m) : m.toLowerCase())
  const ratio = result.correct / Math.max(1, result.total)

  return (
    <ResultMain>
      <Rumbi pose="yey" style={{ margin: '0 auto', height: 150 }} />
      <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.25 / 0.875, color: C.subtle }}>
        {l(QUIZ_UI.correctLabel)}
      </p>
      <Score>
        <span>{result.correct}</span>
        <span>/{result.total}</span>
      </Score>
      <p
        style={{
          marginTop: 8,
          fontSize: 18,
          lineHeight: 1.75 / 1.125,
          fontWeight: 600,
          color: C.ink
        }}
      >
        {ratio >= 0.8 ? l(QUIZ_UI.great) : ratio >= 0.5 ? l(QUIZ_UI.okay) : l(QUIZ_UI.basics)}
      </p>
      <p style={{ marginTop: 4, fontSize: 14, lineHeight: 1.25 / 0.875, color: C.subtle }}>
        {result.strong
          ? fill(l(QUIZ_UI.strongIn), { x: mapelName(result.strong) })
          : l(QUIZ_UI.needPractice)}
        {result.weak ? fill(l(QUIZ_UI.weakIn), { x: mapelName(result.weak) }) : '.'}
      </p>
      <ResultCard>
        <div>
          <div>
            <p>{fill(l(QUIZ_UI.discussion), { n: result.total })}</p>
            <p>{l(QUIZ_UI.discussionBody)}</p>
          </div>
          <IconLock style={{ height: 16, width: 16, color: C.subtle }} />
        </div>
        <Bars aria-hidden>
          {[90, 70, 84, 58].map((w) => (
            <span key={w} style={{ width: `${w}%` }} />
          ))}
        </Bars>
      </ResultCard>
      {SUGGESTION && (
        <Suggest to="/pricing">
          <div>
            <p>{l(QUIZ_UI.suggested)}</p>
            <p>{SUGGESTION.name}</p>
            <p>
              {formatRb(SUGGESTION.price)} {l(QUIZ_UI.perMonth)}
            </p>
          </div>
          <IconChevronRight style={{ height: 16, width: 16, color: C.faint }} />
        </Suggest>
      )}
      <LinkButton to="/pricing" variant="accent" size="lg" block style={{ marginTop: 20 }}>
        {l(QUIZ_UI.registerNow)}
      </LinkButton>
      <Button variant="ghost" size="lg" block style={{ marginTop: 8 }} onClick={onRestart}>
        {l(QUIZ_UI.retry)}
      </Button>
    </ResultMain>
  )
}
