import path from 'node:path'

// Mirror cli.utils.constants.is_draft for the page and live search guards.
export function isDraft(metadata: Record<string, unknown> = {}) {
  return Object.entries(metadata).some(([key, value]) =>
    key.toLowerCase() === 'notestatus' &&
    typeof value === 'string' && value.trim().toLowerCase() === 'draft'
  )
}

function targetsDraft(href: string, source: string, drafts: Set<string>) {
  const url = href.split(/[?#]/, 1)[0]
  if (!url || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(url)) return false

  let decoded: string
  try {
    decoded = decodeURIComponent(url)
  } catch {
    return false // Keep malformed links visible to the normal build checks.
  }
  const file = path.posix.resolve('/', path.posix.dirname(source), decoded).slice(1)
  if (decoded.endsWith('/')) return drafts.has(file + '/index.md')
  return drafts.has(file.replace(/\.(md|html)$/, '') + '.md')
}

// Remove only the link wrappers before VitePress collects URLs for validation.
// The original label, including emphasis and inline code, stays in the token stream.
export function draftLinks(drafts: Set<string>) {
  return (md: any) => {
    md.core.ruler.after('inline', 'draft_links', (state: any) => {
      if (!drafts.size) return
      for (const token of state.tokens) {
        if (token.type !== 'inline' || !token.children) continue
        let drop = false
        token.children = token.children.filter((child: any) => {
          if (child.type === 'link_open') {
            drop = targetsDraft(child.attrGet('href') ?? '', state.env.relativePath ?? '', drafts)
            return !drop
          }
          if (child.type === 'link_close') return !drop
          return true
        })
      }
    })
  }
}
