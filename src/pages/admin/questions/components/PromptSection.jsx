import { useRef } from 'react'
import styled from 'styled-components'

import Block from '@/shared/admin/components/Block'
import { hover } from '@/styles/theme'

const Wrapper = styled.div`
  border-radius: 12px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.appBorder};
  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
  }
  .tools {
    gap: 4px;
    padding-inline: 8px;
    padding-block: 6px;
    display: flex;
    border-bottom-width: 1px;
    border-color: ${({ theme }) => theme.colors.appBorder};
    flex-wrap: wrap;
    align-items: center;
  }
  .tool {
    border-radius: 8px;
    padding-inline: 8px;
    height: 32px;
    font-size: 14px;
    line-height: ${1.25 / 0.875};
    font-family: 'Times New Roman', Times, 'Liberation Serif', serif;
    ${hover} {
      &:hover {
        background-color: ${({ theme }) => theme.colors.surface};
      }
    }
  }
  .tools-label {
    margin-left: auto;
    padding-right: 4px;
    font-size: 12px;
    line-height: ${1 / 0.75};
    color: ${({ theme }) => theme.colors.subtle};
  }
  .prompt-input {
    padding-inline: 14px;
    padding-block: 10px;
    border-bottom-left-radius: 12px;
    border-bottom-right-radius: 12px;
    width: 100%;
    font-size: 13px;
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    outline-style: none;
    resize: vertical;
    color: ${({ theme }) => theme.colors.ink};
  }
`

const TOOLS = [
  ['a/b', '$\\f{a}{b}$'],
  ['x²', '$x^2$'],
  ['√', '$\\sqrt{x}$'],
  ['π', '$\\pi$'],
  ['×', '$\\times$'],
  ['÷', '$\\div$']
]

export default function PromptSection({ prompt, setPrompt }) {
  const area = useRef(null)
  const insert = (snippet) => {
    const el = area.current
    if (!el) return
    const [a, b] = [el.selectionStart, el.selectionEnd]
    setPrompt(prompt.slice(0, a) + snippet + prompt.slice(b))
    requestAnimationFrame(() => el.focus())
  }

  return (
    <Block title="Pertanyaan" hint="Rumus ditulis di antara tanda $ … $.">
      <Wrapper>
        <div className="tools">
          {TOOLS.map(([label, snippet]) => (
            <button key={label} type="button" onClick={() => insert(snippet)} className="tool">
              {label}
            </button>
          ))}
          <span className="tools-label">Rumus</span>
        </div>
        <textarea
          ref={area}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          rows={3}
          className="prompt-input"
        />
      </Wrapper>
    </Block>
  )
}
