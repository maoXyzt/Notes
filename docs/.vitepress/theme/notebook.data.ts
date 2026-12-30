import { readFileSync } from 'node:fs'

interface Entry {
  text: string
  link?: string
  items?: Entry[]
}

function count(entry: Entry): number {
  // Directory overview pages are navigation, not individual notes.
  if (entry.link) return entry.link.endsWith('.md') ? 1 : 0
  return (entry.items ?? []).reduce((n, child) => n + count(child), 0)
}

function load(files: string[]) {
  const read = (name: string) => readFileSync(files.find(f => f.endsWith(name))!, 'utf8')
  const tree: Entry[] = JSON.parse(read('structure.json'))
  const toc = read('toc.md')
  const topics = tree.filter(group => group.items).map(group => {
    const folder = group.text.replace(/^\d+ - /, '')
    const id = folder.split('-').pop()!.trim().toLowerCase()
    const label = folder.split('-')[0]
    return { id, label: label === 'MacOS' ? 'macOS' : label, count: count(group) }
  })

  // Only read the generated recent-updates block, never scan unpublished files.
  const updates = toc.split('<!-- RECENT_UPDATES -->')[1]?.split('<!-- /RECENT_UPDATES -->')[0] ?? ''
  const recent = Array.from(updates.matchAll(/^- \[(.+)\]\(\.(\/.+)\.md\) · (\d{4}-\d\d-\d\d)/gm),
    ([, title, href, date]) => {
      const folder = decodeURIComponent(href).split('/').at(-2)!
      return { title, href, date, folder: folder.replace(/-[A-Z]\w+$/, '') }
    })
  return { topics, recent, total: topics.reduce((sum, item) => sum + item.count, 0) }
}

export declare const data: ReturnType<typeof load>
export default { watch: ['../../structure.json', '../../toc.md'], load }
