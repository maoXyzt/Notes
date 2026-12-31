import fs from 'node:fs'
import path from 'node:path'
import type { MarkdownRenderer } from 'vitepress'
import { readMarkdown } from './includes.ts'
import { isDraft } from './drafts.ts'
import { wikilinks } from './wikilinks.ts'

const posix = path.posix
const excluded = new Set(['index.md', 'toc.md', 'topics.md'])
type Token = ReturnType<MarkdownRenderer['parse']>[number]
type Reference = {
  syntax: 'markdown' | 'wiki'
  label: string
  fragment: string
  context: string
}
export type Sources = Map<string, { title: string, kind: Page['kind'], links: Map<string, Reference[]> }>
type Page = { kind: 'topic' | 'note', outgoing: Map<string, Reference[]> }

function tokenText(t: Token) {
  if (t.type === 'text' || t.type === 'code_inline' || t.type === 'image') return t.content
  return t.type.endsWith('break') ? ' ' : ''
}

function text(tokens: Token[]) {
  return tokens.map(tokenText).join('').trim()
}

function excerpt(paragraph: string, offset: number, length: number) {
  const limit = 180
  const padding = Math.max(0, Math.floor((limit - length) / 2))
  let start = Math.max(0, Math.min(offset - padding, paragraph.length - limit))
  let end = start + limit
  // Avoid cutting through UTF-16 surrogate pairs.
  if (/[\uDC00-\uDFFF]/.test(paragraph.charAt(start))) start++
  if (/[\uD800-\uDBFF]/.test(paragraph.charAt(end - 1))) end--
  return paragraph.slice(start, end).trim()
}

function decode(value: string) {
  try { return decodeURIComponent(value) } catch { return value }
}

export function route(file: string) {
  if (file === 'index.md') return '/'
  return '/' + file.replace(/\/index\.md$/, '/').replace(/\.md$/, '')
}

function pagePath(file: string) {
  if (file.endsWith('/')) return file + 'index.md'
  return file.replace(/\.(md|html)$/, '') + '.md'
}

// A fresh catalog per site startup. Explicit paths disambiguate duplicate names.
export function createKnowledge(srcDir: string, drafts: Set<string>) {
  const files = new Set<string>()
  const names = new Map<string, string[]>()
  const pages = new Map<string, Page>()
  const headings = new Map<string, Map<string, string>>()

  function scan(dir: string) {
    for (const entry of fs.readdirSync(path.join(srcDir, dir), { withFileTypes: true })) {
      if (entry.name.startsWith('.')) continue
      const file = posix.join(dir, entry.name)
      if (entry.isDirectory()) {
        if (file !== 'public' && !['node_modules', 'dist'].includes(entry.name)) scan(file)
      } else if (entry.isFile() && file.endsWith('.md')) {
        files.add(file)
        const name = posix.basename(file, '.md')
        if (name !== 'index') names.set(name, [...(names.get(name) ?? []), file])
      }
    }
  }
  scan('')

  function resolve(source: string, raw: string, wiki: boolean) {
    if (!wiki && /^(?:[a-z][\w+.-]*:|\/\/)/i.test(raw)) return
    const hash = raw.indexOf('#')
    const fragment = hash < 0 ? '' : decode(raw.slice(hash + 1))
    const name = decode(raw.split(/[?#]/, 1)[0])
    if (!name) return { file: source, fragment }
    let file: string
    if (wiki && !name.includes('/') && name !== 'index' && name !== 'index.md') {
      const matches = names.get(name.replace(/\.md$/, '')) ?? []
      const visible = matches.filter(f => !drafts.has(f))
      if (visible.length > 1) {
        throw new Error(`[wikilinks] Ambiguous [[${raw}]] in ${source}: ${visible.sort().join(', ')}`)
      }
      file = visible[0] ?? matches[0]
    } else {
      const dir = wiki && !/^\.{1,2}\//.test(name) ? '' : posix.dirname(source)
      file = posix.resolve('/', dir, pagePath(name)).slice(1)
    }
    if (files.has(file)) return { file, fragment }
    if (wiki) throw new Error(`[wikilinks] Unresolved wikilink [[${raw}]] in ${source}`)
    // VitePress still checks missing Markdown links. Assets aren't graph nodes.
  }

  function headingId(md: MarkdownRenderer, file: string, fragment: string) {
    // A forward reference can point to a page VitePress hasn't rendered yet.
    // Only collect its headings, never follow another link during this lookup.
    if (!headings.has(file)) {
      const full = path.join(srcDir, file)
      md.render(readMarkdown(srcDir, full), { relativePath: file, path: full, headingsOnly: true })
    }
    return headings.get(file)?.get(fragment) ?? fragment
  }

  function isTopic(source: string, metadata: Record<string, unknown>) {
    return source.endsWith('/index.md') || metadata?.type === 'atlas'
  }

  // Build the navigation before rendering any page. The normal graph is collected
  // separately during rendering, so an old cache or page order cannot affect it.
  function scanSources(md: MarkdownRenderer) {
    const sources: Sources = new Map()
    headings.clear()
    for (const file of [...files].sort()) {
      if (excluded.has(file) || drafts.has(file)) continue
      const full = path.join(srcDir, file)
      md.render(readMarkdown(srcDir, full), {
        path: full, relativePath: file, knowledgeSources: sources,
      })
    }
    return sources
  }

  function install(md: MarkdownRenderer) {
    md.use(wikilinks)
    md.core.ruler.push('knowledge', state => {
      const source = state.env.relativePath
      if (!source || drafts.has(source) || isDraft(state.env.frontmatter)) return

      const topic = isTopic(source, state.env.frontmatter)

      // Use the actual VitePress ids (including explicit ids and numbered headings).
      const ids = new Map<string, string>()
      state.tokens.forEach((token, i) => {
        if (token.type !== 'heading_open') return
        const id = token.attrGet('id')
        const title = text(state.tokens[i + 1]?.children ?? [])
        if (id && !ids.has(title)) ids.set(title, id)
      })
      headings.set(source, ids)
      if (state.env.headingsOnly) {
        state.tokens = []
        return
      }

      const outgoing = new Map<string, Reference[]>()
      for (const block of state.tokens) {
        if (!block.children?.some(t => t.type === 'link_open')) continue
        const children = block.children
        const paragraph = children.map(tokenText).join('')
        let offset = 0
        const blockRefs: Reference[] = []
        let containsDraft = false
        let drop = false
        block.children = children.filter((token, i) => {
          offset += tokenText(token).length
          if (token.type === 'link_close') return !drop
          if (token.type !== 'link_open') return true
          drop = false
          const wiki = token.meta?.wiki
          const raw = wiki ?? token.attrGet('href')
          if (!raw || token.attrGet('class') === 'header-anchor') return true
          const target = resolve(source, raw, !!wiki)
          if (!target) return true
          const { file } = target
          let { fragment } = target
          if (drafts.has(file)) {
            containsDraft = true
            drop = true
            return false
          }
          if (wiki) {
            if (fragment) fragment = headingId(md, file, fragment)
            const url = file === source && fragment ? '' : route(file)
            token.attrSet('href', url + (fragment ? '#' + fragment : ''))
          }
          if (file === source || excluded.has(file) || excluded.has(source)) return true

          let end = i + 1
          while (end < children.length && children[end].type !== 'link_close') end++
          const label = text(children.slice(i + 1, end))
          const refs = outgoing.get(file) ?? []
          const context = excerpt(paragraph, offset, label.length)
          const ref: Reference = { syntax: wiki ? 'wiki' : 'markdown', label, fragment, context }
          refs.push(ref)
          blockRefs.push(ref)
          outgoing.set(file, refs)
          return true
        })
        // Don't repeat draft labels from mixed paragraphs in another page's footer.
        if (containsDraft && state.env.knowledgeSources) {
          for (const ref of blockRefs) ref.context = ''
        }
      }
      if (state.env.knowledgeSources) {
        const title = state.env.frontmatter?.title || ids.keys().next().value
        state.env.knowledgeSources.set(source, { title, kind: topic ? 'topic' : 'note', links: outgoing })
        state.tokens = []
      } else if (!excluded.has(source) && files.has(source)) {
        // Rendering again for search or HMR replaces the old links rather than appending.
        pages.set(source, { kind: topic ? 'topic' : 'note', outgoing })
      }
    })
  }

  function snapshot(expectedPages?: string[]) {
    // During dev a partial graph is fine. A finished build must cover all pages.
    if (expectedPages) {
      const expected = new Set(expectedPages.filter(file => !excluded.has(file)))
      for (const file of expected) {
        if (!pages.has(file)) throw new Error('[knowledge] Missing page: ' + file)
      }
      for (const [source, page] of pages) {
        if (!expected.has(source)) throw new Error('[knowledge] Unexpected page: ' + source)
        for (const target of page.outgoing.keys()) {
          if (!expected.has(target)) throw new Error(`[knowledge] Missing target: ${source} -> ${target}`)
        }
      }
    }

    const incoming = new Map<string, string[]>()
    const sorted = [...pages.keys()].sort()
    for (const source of sorted) {
      for (const target of pages.get(source)!.outgoing.keys()) {
        const sources = incoming.get(target) ?? []
        sources.push(source)
        incoming.set(target, sources)
      }
    }
    return Object.fromEntries(sorted.map(file => {
      const { kind, outgoing } = pages.get(file)!
      return [file, { kind, outgoing: Object.fromEntries(outgoing), backlinks: incoming.get(file) ?? [] }]
    }))
  }

  return { install, snapshot, scanSources }
}
