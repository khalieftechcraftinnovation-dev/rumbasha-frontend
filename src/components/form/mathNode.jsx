// Rumus di dalam editor: satu node utuh yang tampil sebagai hasil KaTeX, bukan kode LaTeX.
import { InputRule, mergeAttributes, Node } from '@tiptap/core'
import { NodeViewWrapper, ReactNodeViewRenderer } from '@tiptap/react'

import MathText from '@/components/common/MathText'

function MathView({ node }) {
  const d = node.attrs.display ? '$$' : '$'
  return (
    <NodeViewWrapper as="span" className="math-chip" title="Klik untuk ubah rumus">
      <MathText text={`${d}${node.attrs.latex}${d}`} />
    </NodeViewWrapper>
  )
}

export default Node.create({
  name: 'math',
  group: 'inline',
  inline: true,
  atom: true,
  addAttributes() {
    return {
      latex: {
        default: '',
        parseHTML: (el) => el.getAttribute('data-latex'),
        renderHTML: (a) => ({ 'data-latex': a.latex })
      },
      display: {
        default: false,
        parseHTML: (el) => el.getAttribute('data-display') === 'true',
        renderHTML: (a) => ({ 'data-display': String(a.display) })
      }
    }
  },
  parseHTML() {
    return [{ tag: 'span[data-latex]' }]
  },
  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes)]
  },
  addNodeView() {
    return ReactNodeViewRenderer(MathView)
  },
  // Mengetik $x^2$ langsung berubah jadi rumus
  addInputRules() {
    return [
      new InputRule({
        find: /(?<![\\$])\$([^$\n]+)\$$/,
        handler: ({ state, range, match }) => {
          state.tr.replaceWith(range.from, range.to, this.type.create({ latex: match[1].trim() }))
        }
      })
    ]
  }
})
