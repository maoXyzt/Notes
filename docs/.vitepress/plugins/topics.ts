import { route, type Sources } from './knowledge.ts'

export type Link = { title: string, href: string }
export type Topic = Link & { notes: Link[], children: Link[] }
export type Catalog = {
  groups: { title: string, topics: Topic[] }[]
  count: number
  noteCount: number
}
export type Navigation = {
  memberships: (Topic & { position: number })[]
  parents: Link[]
  overview?: Topic
}

function href(file: string) {
  return route(file).split('/').map(encodeURIComponent).join('/')
}

export function pageLink(file: string, title?: string): Link {
  const fallback = file.replace(/\/index\.md$/, '').replace(/\.md$/, '').split('/').pop()!
  return { title: title || fallback, href: href(file) }
}

function groupName(file: string) {
  const [root] = file.split('/')
  if (['Linux', 'Windows', 'MacOS'].includes(root)) return '系统运维'
  if (!file.includes('/')) return '其他专题'
  return root.replace(/-[A-Za-z]+$/, '')
}

export function buildTopics(all: Sources) {
  const sources = new Map([...all].filter(([, page]) => page.kind === 'topic'))
  const groups = new Map<string, Topic[]>()
  const navigation = new Map<string, Navigation>()
  const topics = new Map<string, Topic>()
  const notes = new Set<string>()
  function nav(file: string) {
    if (!navigation.has(file)) navigation.set(file, { memberships: [], parents: [] })
    return navigation.get(file)!
  }

  // Start with topics containing a note, then add their parents. A cycle with
  // no public notes never becomes an empty topic in the directory.
  const live = new Set<string>()
  let previous = -1
  while (previous !== live.size) {
    previous = live.size
    for (const [file, { links }] of sources) {
      if ([...links.keys()].some(key => !sources.has(key) || live.has(key))) live.add(file)
    }
  }

  for (const [file, source] of sources) {
    if (!live.has(file)) continue
    const topic: Topic = { ...pageLink(file, source.title), notes: [], children: [] }
    topics.set(file, topic)
    nav(file).overview = topic
    const group = groupName(file)
    if (!groups.has(group)) groups.set(group, [])
    groups.get(group)!.push(topic)
  }
  for (const [file, topic] of topics) {
    for (const [target, refs] of sources.get(file)!.links) {
      if (sources.has(target)) {
        const child = topics.get(target)
        if (child) {
          topic.children.push({ title: child.title, href: child.href })
          nav(target).parents.push({ title: topic.title, href: topic.href })
        }
        continue
      }
      notes.add(target)
      const title = refs[0].label || target.split('/').pop()!.slice(0, -3)
      topic.notes.push({ title, href: href(target) })
      nav(target).memberships.push({ ...topic, position: topic.notes.length })
    }
  }

  const catalog: Catalog = {
    count: topics.size,
    noteCount: notes.size,
    groups: [...groups].map(([title, list]) => ({
      title, topics: list.sort((a, b) => b.notes.length - a.notes.length),
    })).sort((a, b) => b.topics.length - a.topics.length),
  }
  return { catalog, navigation }
}
