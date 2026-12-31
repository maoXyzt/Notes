import type { Sources } from './knowledge.ts'
import { pageLink, type Link } from './topics.ts'

export type Relations = {
  backlinks: (Link & { context: string })[]
  related: (Link & { reason: string })[]
}

export function buildRelations(sources: Sources) {
  const result = new Map<string, Relations>()
  const incoming = new Map<string, string[]>()
  const members = new Map<string, string[]>()
  for (const [file, page] of sources) {
    const targets = [...page.links.keys()].filter(key => sources.get(key)?.kind === 'note')
    if (page.kind === 'topic') members.set(file, targets)
    for (const target of targets) {
      if (!incoming.has(target)) incoming.set(target, [])
      incoming.get(target)!.push(file)
    }
  }

  function link(file: string): Link {
    return pageLink(file, sources.get(file)!.title)
  }

  for (const [file, page] of sources) {
    if (page.kind !== 'note') continue
    const parents = incoming.get(file) ?? []
    const backlinks = parents.filter(key => !members.has(key)).map(key => {
      const refs = sources.get(key)!.links.get(file)!
      const context = refs.find(ref => ref.context && ref.context !== ref.label)?.context ?? ''
      return { ...link(key), context }
    })

    // Insertion order breaks ties within a tier. A mutual link belongs only
    // in backlinks. Topic neighbors already have dedicated previous/next links.
    const candidates = new Map<string, string>()
    const skip = new Set([file, ...parents])
    const peers = []
    for (const parent of parents) {
      const list = members.get(parent)
      if (!list) continue
      const index = list.indexOf(file)
      for (const [i, key] of list.entries()) {
        const distance = Math.abs(i - index)
        if (distance === 1) skip.add(key)
        else if (distance > 1) peers.push({ key, distance, parent })
      }
    }

    function suggest(key: string, reason: string) {
      if (!skip.has(key) && !candidates.has(key) && sources.get(key)?.kind === 'note') {
        candidates.set(key, reason)
      }
    }
    for (const target of page.links.keys()) suggest(target, '正文引用')
    for (const target of page.links.keys()) {
      if (sources.get(target)?.kind !== 'note') continue
      for (const key of incoming.get(target) ?? []) suggest(key, '引用了同一篇笔记')
    }
    for (const parent of parents) {
      if (members.has(parent)) continue
      for (const key of sources.get(parent)!.links.keys()) suggest(key, '被同一篇笔记引用')
    }
    for (const { key, parent } of peers.sort((a, b) => a.distance - b.distance)) {
      suggest(key, '同专题 · ' + link(parent).title)
    }
    const related = [...candidates].slice(0, 5).map(([key, reason]) => ({ ...link(key), reason }))
    if (backlinks.length || related.length) result.set(file, { backlinks, related })
  }
  return result
}
