// Editor WYSIWYG untuk teks soal: yang terlihat saat mengetik sama dengan yang dilihat siswa.
// Nilainya tetap string (lihat utils/richText), jadi dipakai di Form.Item seperti Input biasa.
import {
  AlignCenterOutlined,
  AlignLeftOutlined,
  AlignRightOutlined,
  MenuOutlined
} from '@ant-design/icons'
import { TextAlign } from '@tiptap/extension-text-align'
import { Slice } from '@tiptap/pm/model'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Button, Dropdown, Modal } from 'antd'
import { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'

import MathText from '@/components/common/MathText'
import { parseRich, serializeRich, toLines } from '@/utils/richText'

import { splitItemProps } from './fields'
import FItem from './FItem'
import { FormulaInput } from './FormulaInput'
import { MARK, QUICK } from './formulaSnippets'
import MathNode from './mathNode'

const MARK_NAMES = { b: 'bold', i: 'italic', u: 'underline' }
const LIST_PREFIX = /^(• |(\d+)\. )/
const ALIGNS = [
  { key: 'left', label: 'Rata kiri', icon: <AlignLeftOutlined /> },
  { key: 'center', label: 'Rata tengah', icon: <AlignCenterOutlined /> },
  { key: 'right', label: 'Rata kanan', icon: <AlignRightOutlined /> },
  { key: 'justify', label: 'Rata kanan-kiri', icon: <MenuOutlined /> }
]

const Wrapper = styled.div`
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.appBorder};
  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
  }
  .ant-form-item-has-error & {
    border-color: ${({ theme }) => theme.colors.destructive};
  }
  .tools {
    gap: 2px;
    padding: 4px 6px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    border-bottom: 1px solid ${({ theme }) => theme.colors.appBorder};
  }
  .tools .ant-btn {
    border-radius: 8px;
    padding-inline: 8px;
    min-width: 32px;
    height: 32px;
    color: ${({ theme }) => theme.colors.ink};
  }
  .tools .ant-btn.is-on {
    background-color: ${({ theme }) => theme.colors.primarySoft};
    color: ${({ theme }) => theme.colors.primary};
  }
  .tools-gap {
    width: 1px;
    height: 20px;
    margin-inline: 4px;
    background-color: ${({ theme }) => theme.colors.appBorder};
  }
  .rich-area {
    outline: none;
    padding: 10px 14px;
    min-height: 104px;
    line-height: 1.625;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    color: ${({ theme }) => theme.colors.ink};
  }
  .rich-area p {
    margin: 0;
  }
  .math-chip {
    cursor: pointer;
    border-radius: 4px;
  }
  .math-chip:hover,
  .math-chip.ProseMirror-selectednode {
    background-color: ${({ theme }) => theme.colors.primarySoft};
  }
  &.is-single {
    gap: 4px;
    display: flex;
    align-items: center;
  }
  &.is-single .editor {
    flex: 1 1 0%;
    min-width: 0;
  }
  &.is-single .rich-area {
    min-height: 42px;
    padding-block: 8px;
  }
  &.is-single .tools {
    border: 0;
    flex-wrap: nowrap;
  }
  .editor {
    position: relative;
  }
  .placeholder {
    position: absolute;
    top: 10px;
    left: 14px;
    pointer-events: none;
    color: ${({ theme }) => theme.colors.subtle};
  }
`

const Preview = styled.div`
  margin-top: 12px;
  min-height: 48px;
  overflow-x: auto;
  text-align: center;
  font-size: 19px;
`

/** String tersimpan -> isi dokumen editor (satu paragraf per baris). */
function toDoc(value) {
  return {
    type: 'doc',
    content: toLines(parseRich(value)).map((line) => ({
      type: 'paragraph',
      attrs: { textAlign: line.align ?? null },
      content: line.map((s) => {
        const marks = s.marks.map((m) => ({ type: MARK_NAMES[m] }))
        return s.type === 'math'
          ? { type: 'math', attrs: { latex: s.value, display: s.display }, marks }
          : { type: 'text', text: s.value, marks }
      })
    }))
  }
}

/** Isi dokumen editor -> string tersimpan. */
function fromDoc(doc) {
  const lines = []
  doc.forEach((paragraph) => {
    const { textAlign } = paragraph.attrs
    const align = textAlign === 'left' ? null : textAlign
    const newLine = () => Object.assign([], { align })
    let line = newLine()
    paragraph.forEach((node) => {
      if (node.type.name === 'hardBreak') {
        lines.push(line)
        line = newLine()
        return
      }
      const marks = Object.keys(MARK_NAMES).filter((m) =>
        node.marks.some((x) => x.type.name === MARK_NAMES[m])
      )
      if (node.type.name === 'math')
        line.push({ type: 'math', value: node.attrs.latex, display: node.attrs.display, marks })
      else line.push({ type: 'text', value: node.text, marks })
    })
    lines.push(line)
  })
  const text = serializeRich(lines)
  return text.trim() ? text : ''
}

// Enter di baris daftar meneruskan nomor/bulletnya; di baris daftar yang kosong mengakhiri daftar
function enterInList(view) {
  const { $from, empty } = view.state.selection
  const text = $from.parent.textContent
  const found = text.match(LIST_PREFIX)
  if (!empty || !found) return false
  const { tr } = view.state
  if (text === found[0]) tr.delete($from.start(), $from.end())
  else {
    const next = found[2] ? `${Number(found[2]) + 1}. ` : '• '
    tr.split($from.pos).insertText(next)
  }
  view.dispatch(tr.scrollIntoView())
  return true
}

// Tombol dipakai tanpa merebut fokus, supaya posisi kursor di editor tidak hilang
const keepFocus = (e) => e.preventDefault()

function Tool({ title, on, onClick, children }) {
  return (
    <Button
      type="text"
      title={title}
      aria-label={title}
      aria-pressed={on}
      className={on ? 'is-on' : undefined}
      onMouseDown={keepFocus}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}

/** multiline=false: satu baris (opsi jawaban), Enter diabaikan. */
export function RichTextInput({ value, onChange, multiline = true, placeholder, id, ...rest }) {
  // Rumus yang sedang ditulis di dialog: { latex, display, from, to }
  const [formula, setFormula] = useState(null)
  const emitted = useRef(value ?? '')
  const change = useRef(onChange)
  change.current = onChange

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        blockquote: false,
        bulletList: false,
        code: false,
        codeBlock: false,
        heading: false,
        horizontalRule: false,
        link: false,
        listItem: false,
        listKeymap: false,
        orderedList: false,
        strike: false,
        trailingNode: false
      }),
      MathNode,
      ...(multiline ? [TextAlign.configure({ types: ['paragraph'] })] : [])
    ],
    content: toDoc(value),
    enableInputRules: ['math'],
    enablePasteRules: false,
    editorProps: {
      attributes: {
        id: id ?? '',
        class: 'rich-area',
        role: 'textbox',
        'aria-label': rest['aria-label'] ?? placeholder ?? 'Editor teks',
        'aria-multiline': String(multiline)
      },
      handleKeyDown: (view, event) => {
        if (event.key !== 'Enter') return false
        if (!multiline) return true
        return !event.shiftKey && enterInList(view)
      },
      handleClickOn: (_view, _pos, node, nodePos) => {
        if (node.type.name !== 'math') return false
        setFormula({ ...node.attrs, from: nodePos, to: nodePos + node.nodeSize })
        return true
      },
      // Tempelan berisi $…$ atau <b> ikut diubah jadi rumus/format
      handlePaste: (view, event) => {
        const text = event.clipboardData?.getData('text/plain')
        if (!text || (multiline && !/\$|<[biu]>/.test(text))) return false
        const source = multiline ? text : text.replace(/\s*\r?\n\s*/g, ' ')
        const doc = view.state.schema.nodeFromJSON(toDoc(source))
        view.dispatch(view.state.tr.replaceSelection(new Slice(doc.content, 1, 1)))
        return true
      }
    },
    onUpdate: ({ editor: e }) => {
      emitted.current = fromDoc(e.state.doc)
      change.current?.(emitted.current)
    }
  })

  // Nilai yang diganti dari luar (reset form, dsb.) dimuat ulang ke editor
  useEffect(() => {
    if (!editor || (value ?? '') === emitted.current) return
    emitted.current = value ?? ''
    editor.commands.setContent(toDoc(value), { emitUpdate: false })
  }, [editor, value])

  const active = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e?.isActive('bold'),
      italic: e?.isActive('italic'),
      underline: e?.isActive('underline'),
      empty: e?.isEmpty,
      align: ALIGNS.find((a) => e?.isActive({ textAlign: a.key }))?.key ?? 'left'
    })
  })

  if (!editor) return null

  // Simbol tanpa tempat isian (π, ×, ÷) langsung disisipkan; yang lain dibuka di dialog
  const pickQuick = (tpl) => {
    if (tpl.includes(MARK)) return openFormula(tpl)
    const math = { type: 'math', attrs: { latex: tpl.trim(), display: false } }
    editor.chain().focus().insertContent(math).run()
  }

  const openFormula = (tpl = '') => {
    const { from, to } = editor.state.selection
    const selected = editor.state.doc.textBetween(from, to)
    setFormula({ latex: tpl.replace(MARK, selected), display: false, from, to })
  }

  const saveFormula = () => {
    const { latex, display, from, to } = formula
    const content = latex.trim() ? { type: 'math', attrs: { latex: latex.trim(), display } } : ''
    editor.chain().focus().insertContentAt({ from, to }, content).run()
    setFormula(null)
  }

  // Tambah/lepas awalan daftar pada baris kursor
  const toggleList = (prefix) => {
    const { $from } = editor.state.selection
    const found = $from.parent.textContent.match(LIST_PREFIX)
    const start = $from.start()
    const chain = editor.chain().focus()
    if (found) chain.deleteRange({ from: start, to: start + found[0].length })
    const same = found && Boolean(found[2]) === (prefix === '1. ')
    if (!same) chain.insertContentAt(start, prefix)
    chain.run()
  }

  const format = (name) => () => editor.chain().focus().toggleMark(name).run()

  const formulaButton = (
    <Tool title="Sisipkan rumus" onClick={() => openFormula()}>
      ƒx
    </Tool>
  )

  const tools = (
    <div className="tools">
      <Tool title="Tebal (Ctrl+B)" on={active?.bold} onClick={format('bold')}>
        <b>B</b>
      </Tool>
      <Tool title="Miring (Ctrl+I)" on={active?.italic} onClick={format('italic')}>
        <i>I</i>
      </Tool>
      <Tool title="Garis bawah (Ctrl+U)" on={active?.underline} onClick={format('underline')}>
        <u>U</u>
      </Tool>
      {multiline && (
        <>
          <Dropdown
            trigger={['click']}
            menu={{
              items: ALIGNS,
              selectedKeys: [active?.align],
              onClick: ({ key }) => editor.chain().focus().setTextAlign(key).run()
            }}
          >
            <Button type="text" title="Perataan" aria-label="Perataan" onMouseDown={keepFocus}>
              {ALIGNS.find((a) => a.key === active?.align)?.icon ?? <AlignLeftOutlined />}
            </Button>
          </Dropdown>
          <Tool title="Daftar berpoin" onClick={() => toggleList('• ')}>
            •≡
          </Tool>
          <Tool title="Daftar bernomor" onClick={() => toggleList('1. ')}>
            1.≡
          </Tool>
          <span className="tools-gap" />
          {QUICK.map((item) => (
            <Tool key={item.name} title={item.name} onClick={() => pickQuick(item.tpl)}>
              <MathText text={`$${item.show}$`} />
            </Tool>
          ))}
        </>
      )}
      {formulaButton}
    </div>
  )

  const area = (
    <div className="editor">
      {active?.empty && placeholder && <span className="placeholder">{placeholder}</span>}
      <EditorContent editor={editor} />
    </div>
  )

  return (
    <Wrapper className={multiline ? undefined : 'is-single'}>
      {multiline ? (
        <>
          {tools}
          {area}
        </>
      ) : (
        <>
          {area}
          {tools}
        </>
      )}
      <Modal
        title="Rumus"
        open={Boolean(formula)}
        onOk={saveFormula}
        onCancel={() => setFormula(null)}
        okText="Simpan rumus"
        cancelText="Batal"
        destroyOnHidden
      >
        {formula && (
          <>
            <FormulaInput
              raw
              rows={3}
              autoFocus
              value={formula.latex}
              onChange={(latex) => setFormula((f) => ({ ...f, latex }))}
            />
            <Preview>
              <MathText text={formula.latex.trim() ? `$${formula.latex}$` : ''} />
            </Preview>
          </>
        )}
      </Modal>
    </Wrapper>
  )
}

export function FRichText(props) {
  const [item, rest] = splitItemProps(props)
  return (
    <FItem {...item}>
      <RichTextInput {...rest} />
    </FItem>
  )
}
