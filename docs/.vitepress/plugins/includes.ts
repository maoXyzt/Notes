import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

// VitePress 1.6 expands includes before md.render, but its processIncludes
// helper is private. Keep the pre-render scan in sync with that ordering.
function regionLines(lines: string[], name: string) {
  const marker = /^(\/\/ ?#?|\/\* ?#|#pragma |<!-- #?|# ?)(region|endregion) ([\w*-]+)(?: -->| ?\*\/)?$/
  let start = -1
  let prefix = ''
  for (const [i, line] of lines.entries()) {
    const match = marker.exec(line.trim())
    if (!match || match[3] !== name) continue
    if (start < 0 && match[2] === 'region') {
      start = i + 1
      prefix = match[1].replace(/[ #]/g, '')
    } else if (start >= 0 && match[2] === 'endregion' && match[1].replace(/[ #]/g, '') === prefix) {
      return lines.slice(start, i)
    }
  }
  return lines
}

export function readMarkdown(srcDir: string, file: string): string {
  function expand(source: string, current: string, stack: string[]): string {
    return source.replace(/<!--\s*@include:\s*(.*?)\s*-->/g, (directive, spec: string) => {
      const [, name, region, range, from, to] = /^(.*?)(?:#([\w-]+))?(\{(\d*),(\d*)\})?$/.exec(spec)!
      if (!name) return directive
      const target = name.startsWith('@')
        ? path.join(srcDir, name.slice(1))
        : path.join(path.dirname(current), name)
      const key = target + spec.slice(name.length)
      if (stack.includes(key)) throw new Error('Circular @include: ' + [...stack, key].join(' -> '))
      let content: string
      try {
        content = fs.readFileSync(target, 'utf8')
      } catch {
        return directive
      }
      if (region || range) {
        let lines = content.split(/\r?\n/)
        if (region) lines = regionLines(lines, region)
        if (range) lines = lines.slice(from ? Number(from) - 1 : 0, to ? Number(to) : undefined)
        content = lines.join('\n')
      } else if (target.endsWith('.md')) {
        try {
          // Only the body is needed. Never evaluate JavaScript frontmatter.
          content = matter(content, { engines: { javascript: () => ({}) } }).content
        } catch {
          // VitePress leaves the include untouched when its metadata cannot be parsed.
          return directive
        }
      }
      return expand(content, target, [...stack, key])
    })
  }
  return expand(fs.readFileSync(file, 'utf8'), file, [file])
}
