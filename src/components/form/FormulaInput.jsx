import { Button, Input, Popover } from 'antd'
import { useRef, useState } from 'react'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'

import { splitItemProps } from './fields'
import FItem from './FItem'
import { GROUPS, insertSnippet, QUICK } from './formulaSnippets'

const Tools = styled.div`
  gap: 2px;
  margin-bottom: 6px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  .tool.ant-btn {
    border-radius: 8px;
    padding-inline: 8px;
    min-width: 32px;
    height: 32px;
    font-size: 14px;
    color: ${({ theme }) => theme.colors.ink};
  }
  .tool.ant-btn:not(:disabled):hover {
    background-color: ${({ theme }) => theme.colors.surface};
    color: ${({ theme }) => theme.colors.ink};
  }
  .tools-more.ant-btn {
    margin-left: auto;
    font-size: 12px;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Panel = styled.div`
  width: min(420px, 80vw);
  max-height: 60vh;
  overflow-y: auto;
  .group-title {
    margin: 10px 0 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.subtle};
  }
  .group-title:first-child {
    margin-top: 0;
  }
  .group-items {
    gap: 4px;
    display: flex;
    flex-wrap: wrap;
  }
  .tool.ant-btn {
    border-radius: 8px;
    padding-inline: 8px;
    min-width: 40px;
    height: 36px;
    border-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    color: ${({ theme }) => theme.colors.ink};
  }
  .panel-note {
    margin-top: 12px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
`

// Tombol dipakai tanpa merebut fokus, supaya posisi kursor di kolom teks tidak hilang
const keepFocus = (e) => e.preventDefault()

function Symbol({ item, onPick, className }) {
  return (
    <Button
      type="text"
      title={item.name}
      aria-label={item.name}
      className={className}
      onMouseDown={keepFocus}
      onClick={() => onPick(item.tpl)}
    >
      <MathText text={`$${item.show}$`} />
    </Button>
  )
}

function AllFormulas({ onPick, raw }) {
  return (
    <Panel>
      {GROUPS.map((g) => (
        <div key={g.title}>
          <p className="group-title">{g.title}</p>
          <div className="group-items">
            {g.items.map((item) => (
              <Symbol key={item.name} item={item} onPick={onPick} className="tool" />
            ))}
          </div>
        </div>
      ))}
      <p className="panel-note">
        {raw
          ? 'Isi kolom ini langsung berupa rumus, tanpa tanda $.'
          : 'Rumus otomatis diapit tanda $ … $. Rumus LaTeX lain yang diketik sendiri juga didukung.'}
      </p>
    </Panel>
  )
}

/**
 * Kolom teks dengan tombol penyisip rumus. Dipakai di Form.Item (value/onChange dari antd Form).
 * multiline: textarea dengan deretan tombol di atasnya; tanpa itu, satu baris dengan tombol ƒx di ujung.
 * raw: isi kolom memang rumus saja, jadi tidak diapit $.
 */
export function FormulaInput({ value, onChange, multiline = true, raw = false, ...rest }) {
  const box = useRef(null)
  const [open, setOpen] = useState(false)

  const pick = (tpl) => {
    const el = box.current?.querySelector(multiline ? 'textarea' : 'input')
    const current = value ?? ''
    const start = el?.selectionStart ?? current.length
    const end = el?.selectionEnd ?? start
    const next = insertSnippet({ value: current, start, end, tpl, raw })
    onChange?.(next.value)
    setOpen(false)
    setTimeout(() => {
      el?.focus()
      el?.setSelectionRange(next.from, next.to)
    }, 0)
  }

  const more = (
    <Popover
      trigger="click"
      placement="bottomRight"
      open={open}
      onOpenChange={setOpen}
      content={<AllFormulas onPick={pick} raw={raw} />}
    >
      {multiline ? (
        <Button type="text" size="small" className="tools-more" onMouseDown={keepFocus}>
          Semua rumus ▾
        </Button>
      ) : (
        <Button
          type="text"
          size="small"
          aria-label="Sisipkan rumus"
          title="Sisipkan rumus"
          onMouseDown={keepFocus}
        >
          ƒx
        </Button>
      )}
    </Popover>
  )

  const change = (e) => onChange?.(e.target.value)

  if (!multiline)
    return (
      <div ref={box}>
        <Input {...rest} value={value} onChange={change} suffix={more} />
      </div>
    )
  return (
    <div ref={box}>
      <Tools>
        {QUICK.map((item) => (
          <Symbol key={item.name} item={item} onPick={pick} className="tool" />
        ))}
        {more}
      </Tools>
      <Input.TextArea {...rest} value={value} onChange={change} />
    </div>
  )
}

export function FFormula(props) {
  const [item, rest] = splitItemProps(props)
  return (
    <FItem {...item}>
      <FormulaInput {...rest} />
    </FItem>
  )
}
