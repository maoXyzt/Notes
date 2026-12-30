import type { MarkdownRenderer } from 'vitepress'

// Tokenize only. Both link syntaxes are resolved by the same core rule.
export function wikilinks(md: MarkdownRenderer) {
  md.inline.ruler.before('link', 'wikilink', (state, silent) => {
    const start = state.pos
    if (!state.src.startsWith('[[', start) || ('linkLevel' in state && state.linkLevel)) return false
    const end = state.src.indexOf(']]', start + 2)
    if (end < 0 || end + 2 > state.posMax) return false
    const inner = state.src.slice(start + 2, end)
    if (inner.includes('[[') || inner.includes('\n')) return false

    const pipe = inner.indexOf('|')
    const target = (pipe < 0 ? inner : inner.slice(0, pipe)).trim()
    const alias = pipe < 0 ? '' : inner.slice(pipe + 1).trim()
    if (!target) throw new Error('[wikilinks] Empty wikilink in ' + state.env.relativePath)

    if (!silent) {
      const open = state.push('link_open', 'a', 1)
      open.meta = { wiki: target }
      open.attrs = [['class', 'wikilink']]
      state.push('text', '', 0).content = alias || target
      state.push('link_close', 'a', -1)
    }
    state.pos = end + 2
    return true
  })
}
