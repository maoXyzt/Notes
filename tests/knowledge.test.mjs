import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { createMarkdownRenderer, disposeMdItInstance } from 'vitepress'
import { buildRelations } from '../docs/.vitepress/plugins/relations.ts'
import { buildTopics } from '../docs/.vitepress/plugins/topics.ts'
import { createKnowledge } from '../docs/.vitepress/plugins/knowledge.ts'

async function site(t, files, drafts = []) {
  const dir = mkdtempSync(join(tmpdir(), 'knowledge-'))
  t.after(() => {
    disposeMdItInstance()
    rmSync(dir, { recursive: true, force: true })
  })
  for (const [file, src] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, file)), { recursive: true })
    writeFileSync(join(dir, file), src)
  }
  const graph = createKnowledge(dir, new Set(drafts))
  const md = await createMarkdownRenderer(dir, { config: graph.install, highlight: () => '' })
  function render(file, src = files[file]) {
    return md.render(src, { relativePath: file, path: join(dir, file), cleanUrls: true })
  }
  return {
    dir, render, snapshot: graph.snapshot,
    topics: () => buildTopics(graph.scanSources(md)),
    relations: () => buildRelations(graph.scanSources(md)),
  }
}

test('both syntaxes share an ordered edge, preserving context, labels and heading ids', async t => {
  const source = '专题/来源.md'
  const target = '开发/笔记 A.md'
  const { render, snapshot } = await site(t, {
    [source]: '先读 [**文档**](../开发/笔记%20A.md?x=1#_1-示例)。\n\n[[笔记 A#1. 示例|用法]] 和 [[开发/笔记 A.md#别名]]',
    [target]: '# 笔记 A\n\n## 1. 示例\n\n## 别名 {#custom}\n\n[[来源]]',
  })
  const html = render(source)
  assert.ok(html.includes('href="/开发/笔记 A#_1-示例"'), html)
  assert.ok(html.includes('href="/开发/笔记 A#custom"'), html)
  render(target)
  render(source)
  const graph = snapshot()
  assert.deepEqual(graph[target].backlinks, [source])
  assert.deepEqual(graph[source].backlinks, [target])
  assert.deepEqual(Object.keys(graph[source].outgoing), [target])
  const refs = graph[source].outgoing[target]
  assert.deepEqual(refs.map(r => r.syntax), ['markdown', 'wiki', 'wiki'])
  assert.deepEqual(refs.map(r => r.fragment), ['_1-示例', '_1-示例', 'custom'])
  assert.deepEqual(refs.map(r => r.label), ['文档', '用法', '开发/笔记 A.md#别名'])
  assert.equal(refs[0].context, '先读 文档。')
  render(source, '不再引用')
  assert.deepEqual(snapshot()[target].backlinks, [])
})

test('topic order, directory urls, reference links, and isolated nodes', async t => {
  const files = {
    'index.md': '[[甲]]', 'toc.md': '[甲](/甲.md)',
    'A/index.md': '[乙][ref] [[甲]]\n\n[ref]: ../乙.md',
    'B/index.md': '[目录](/A/) [同一专题](../A/index.md) [[A/index]]',
    '甲.md': '# 甲', '乙.md': '# 乙', '孤立.md': '',
    '合集.md': '---\ntype: atlas\n---\n[[甲]]',
  }
  const { render, snapshot } = await site(t, files)
  for (const file of Object.keys(files)) render(file)
  const graph = snapshot()
  assert.equal(graph['index.md'], undefined)
  assert.equal(graph['toc.md'], undefined)
  assert.equal(graph['合集.md'].kind, 'topic')
  assert.equal(graph['A/index.md'].kind, 'topic')
  assert.deepEqual(Object.keys(graph['A/index.md'].outgoing), ['乙.md', '甲.md'])
  assert.equal(graph['B/index.md'].outgoing['A/index.md'].length, 3)
  assert.deepEqual(graph['甲.md'].backlinks, ['A/index.md', '合集.md'])
  assert.deepEqual(graph['孤立.md'], { kind: 'note', outgoing: {}, backlinks: [] })
})

test('non-page links, self-links, generated navigation, code and drafts never add edges', async t => {
  const files = {
    '公开.md': [
      '# 标题', '[[公开]] [[#标题]] [当前](#标题) [目录](/toc) [首页](/)',
      '[网络](https://example.org/目标.md) [附件](./file.pdf) ![图片](./x.png)',
      '`[[目标]]` `[文档](./目标.md)`', '```md\n[[目标]]\n```',
      '<!-- [[目标]] -->', '[[草稿|私有]] [私有](草稿.md) [未知](missing.md)',
    ].join('\n\n'),
    '目标.md': '# 目标', '草稿.md': '[[目标]]', 'toc.md': '', 'index.md': '',
  }
  const { render, snapshot } = await site(t, files, ['草稿.md'])
  for (const file of Object.keys(files)) render(file)
  const graph = snapshot()
  assert.deepEqual(Object.keys(graph), ['公开.md', '目标.md'])
  assert.deepEqual(graph['公开.md'].outgoing, {})
  assert.deepEqual(graph['目标.md'].backlinks, [])
})

test('duplicate basenames require a path only when referenced ambiguously', async t => {
  const { render, snapshot } = await site(t, {
    'A/同名.md': '', 'B/同名.md': '', 'A/来源.md': '[[./同名]] [[B/同名]] [本地](同名.md)',
  })
  render('A/来源.md')
  const links = snapshot()['A/来源.md'].outgoing
  assert.equal(links['A/同名.md'].length, 2)
  assert.equal(links['B/同名.md'].length, 1)
  assert.throws(() => render('A/来源.md', '[[同名]]'), /Ambiguous.*A\/同名.md.*B\/同名.md/)
  assert.throws(() => render('A/来源.md', '[[拼写错误]]'), /Unresolved/)
})

test('a final snapshot rejects partial, stale or dangling data', async t => {
  const { render, snapshot } = await site(t, { 'A.md': '[[B]]', 'B.md': '' })
  render('A.md')
  assert.throws(() => snapshot(['A.md', 'B.md']), /Missing page: B.md/)
  assert.throws(() => snapshot(['A.md']), /Missing target: A.md -> B.md/)
  render('B.md')
  assert.throws(() => snapshot(['B.md']), /Unexpected page: A.md/)
  assert.deepEqual(snapshot(['A.md', 'B.md', 'index.md', 'toc.md']), snapshot())
})

test('public names win over draft basenames without reviving explicit draft links', async t => {
  const { render, snapshot } = await site(t, {
    '公开/指南.md': '# 指南',
    '隐藏/指南.md': '# 草稿',
    '来源.md': '[[指南]] [[隐藏/指南|原文]] [隐藏](/隐藏/指南.md)',
  }, ['隐藏/指南.md'])
  render('公开/指南.md')
  const html = render('来源.md')
  assert.equal(html.match(/href=/g).length, 1)
  assert.ok(html.includes('原文 隐藏'))
  const graph = snapshot(['公开/指南.md', '来源.md'])
  assert.deepEqual(graph['公开/指南.md'].backlinks, ['来源.md'])
  assert.deepEqual(Object.keys(graph['来源.md'].outgoing), ['公开/指南.md'])
})

test('topics are derived before first render; order, aliases and multiple memberships survive', async t => {
  const files = {
    'index.md': '[[共享 笔记]]', 'toc.md': '[[共享 笔记]]', 'topics.md': '[[共享 笔记]]',
    '资料/A/index.md': '# 路线 A\n\n[先读](../../第一篇.md) [[共享 笔记|同一篇]] [重复](/共享%20笔记.md#段落) [[终点]]',
    '资料/B.md': '---\ntype: atlas\ntitle: 路线 B\n---\n[[共享 笔记]] [[第一篇]]',
    '共享 笔记.md': '## 段落', '第一篇.md': '', '终点.md': '',
    '资料/A/无引用.md': '[[共享 笔记]]',
  }
  const { topics, render, snapshot } = await site(t, files)
  const { catalog, navigation } = topics()
  assert.deepEqual(snapshot(), {})
  assert.equal(catalog.count, 2)
  assert.equal(catalog.noteCount, 3)
  assert.equal(navigation.has('资料/A/无引用.md'), false)
  const [a, b] = navigation.get('共享 笔记.md').memberships
  assert.deepEqual([a.title, a.position, b.title, b.position], ['路线 A', 2, '路线 B', 1])
  assert.deepEqual(a.notes.map(n => n.title), ['先读', '同一篇', '终点'])
  assert.equal(a.notes[1].href, '/' + encodeURIComponent('共享 笔记'))
  assert.equal(b.href, '/' + encodeURIComponent('资料') + '/B')
  for (const file of Object.keys(files)) render(file)
  assert.equal(snapshot(Object.keys(files))['topics.md'], undefined)
  assert.deepEqual(topics().catalog, catalog)
})

test('subtopics stay distinct, cycles terminate and empty or draft topics disappear', async t => {
  const { topics } = await site(t, {
    'parent/index.md': '# Parent\n\n[Child](/child/)\n\n[[草稿]]',
    'child/index.md': '# Child\n\n[[正文]] [parent](/parent/) [[隐藏/index]]',
    'empty/index.md': '[[草稿]] [external](https://example.org)',
    'cycle1/index.md': '[[cycle2/index]]', 'cycle2/index.md': '[[cycle1/index]]',
    '隐藏/index.md': '[[正文]]', '正文.md': '公开', '草稿.md': '隐藏',
  }, ['草稿.md', '隐藏/index.md'])
  const { catalog, navigation } = topics()
  assert.equal(catalog.count, 2)
  assert.equal(catalog.noteCount, 1)
  assert.deepEqual(navigation.get('parent/index.md').overview.children, [{ title: 'Child', href: '/child/' }])
  assert.deepEqual(navigation.get('child/index.md').parents, [{ title: 'Parent', href: '/parent/' }])
  assert.deepEqual(navigation.get('正文.md').memberships.map(t => t.title), ['Child'])
  assert.equal(navigation.has('草稿.md'), false)
  assert.doesNotMatch(JSON.stringify(catalog), /隐藏|草稿|cycle|empty/)
})

test('a fresh scan drops removed memberships without reading cached output', async t => {
  const { dir, topics } = await site(t, { '资料/index.md': '[[旧]]', '旧.md': '', '新.md': '' })
  assert.equal(topics().navigation.get('旧.md').memberships.length, 1)
  // Reuse the same renderer and change only the hand-maintained index.
  writeFileSync(join(dir, '资料/index.md'), '[[新]]')
  const { navigation } = topics()
  assert.equal(navigation.has('旧.md'), false)
  assert.equal(navigation.get('新.md').memberships.length, 1)
})

test('backlinks group public sources, preserve useful context and take priority over mutual links', async t => {
  const { relations, snapshot, dir } = await site(t, {
    '笔记.md': '[[来源 A]] [[草稿]] [[笔记]]',
    '工具/来源 A.md': '---\ntitle: 使用说明\n---\n[[笔记]]\n\n详见 [教程](../笔记.md#步骤)。',
    '工具/index.md': '[[笔记]]',
    '草稿.md': '秘密 [[笔记]]',
    'toc.md': '[[笔记]]',
    'topics.md': '[[笔记]]',
    'index.md': '[[笔记]]',
    '孤立.md': '`[[笔记]]`',
  }, ['草稿.md'])
  const data = relations()
  assert.deepEqual(snapshot(), {})
  assert.deepEqual(data.get('笔记.md'), {
    backlinks: [{ title: '使用说明', href: encodeURI('/工具/来源 A'), context: '详见 教程。' }],
    related: [],
  })
  assert.deepEqual([...data.keys()], ['工具/来源 A.md', '笔记.md'])
  writeFileSync(join(dir, '工具/来源 A.md'), '移除引用')
  assert.deepEqual(relations().get('笔记.md').backlinks, [])
})

test('related notes rank direct, shared reference, co-citation and topic evidence once, capped at five', async t => {
  const { relations } = await site(t, {
    'A.md': '[[B]] [again](./B.md) [[草稿]]',
    'B.md': '', 'C.md': '[[B]]', 'D.md': '', 'E.md': '', 'F.md': '', 'G.md': '',
    'X.md': '[[A]] [[B]] [[C]] [[D]] [[草稿]]',
    '组/index.md': '[[A]] [[邻居]] [[E]] [[F]] [[G]] [[B]]',
    '邻居.md': '', '草稿.md': '[[B]]',
  }, ['草稿.md'])
  const data = relations()
  assert.deepEqual(data.get('A.md').related.map(n => [n.title, n.reason]), [
    ['B', '正文引用'], ['C', '引用了同一篇笔记'], ['D', '被同一篇笔记引用'],
    ['E', '同专题 · 组'], ['F', '同专题 · 组'],
  ])
  assert.equal(data.get('A.md').backlinks[0].title, 'X')
  assert.equal(data.has('组/index.md'), false)
  assert.doesNotMatch(JSON.stringify([...data]), /草稿/)
  assert.deepEqual(relations(), data)
})

test('overlapping topics hide all previous and next links, retaining backlinks and nearest peers', async t => {
  const { relations } = await site(t, {
    'one/index.md': '[[A]] [[B]] [[C]] [[D]] [[E]]',
    'two.md': '---\ntype: atlas\n---\n[[C]] [[A]] [[B]] [[F]] [[D]]',
    'A.md': '[[B]]', 'B.md': '', 'C.md': '[[A]]', 'D.md': '', 'E.md': '', 'F.md': '',
  })
  const links = relations().get('A.md')
  assert.deepEqual(links.backlinks.map(n => n.title), ['C'])
  assert.deepEqual(links.related.map(n => n.title), ['F', 'D', 'E'])
})

test('included lists and prose contribute to topics, backlinks and recommendations', async t => {
  const { topics, relations, render, snapshot } = await site(t, {
    'series/index.md': '# 教程\n\n<!--@include: ./list.txt-->',
    'series/list.txt': '[[入门]]\n\n<!--@include: @/parts/order.txt#steps{2,3}-->',
    'parts/order.txt': '[[忽略]]\n<!-- #region steps -->\n[[忽略]]\n[进阶](../进阶.md)\n[[隐藏]]\n[[忽略]]\n<!-- #endregion steps -->',
    '来源.md': '<!--@include: ./parts/body.txt-->',
    'parts/body.txt': '参考 [[进阶|教程]]。\n\n<!--@include: ./more.txt-->',
    'parts/more.txt': '[入门](./入门.md)',
    '入门.md': '', '进阶.md': '', '隐藏.md': '', '忽略.md': '',
  }, ['隐藏.md'])
  const nav = topics().navigation
  assert.deepEqual(nav.get('series/index.md').overview.notes.map(n => n.title), ['入门', '进阶'])
  const data = relations()
  assert.equal(data.get('进阶.md').backlinks[0].context, '参考 教程。')
  assert.deepEqual(data.get('来源.md').related.map(n => n.title), ['进阶', '入门'])
  assert.equal(data.has('隐藏.md'), false)
  render('来源.md', '参考 [[进阶|教程]]。\n\n[入门](./入门.md)')
  assert.deepEqual(Object.keys(snapshot()['来源.md'].outgoing), ['进阶.md', '入门.md'])
})

test('included Markdown strips frontmatter and resolves headings on forward references', async t => {
  const { topics, render } = await site(t, {
    'a.md': '[[b#1. 示例]]',
    'b.md': '<!--@include: ./part.md-->',
    'part.md': '---\ntitle: "[[无关]]"\n---\n## 1. 示例\n\n[[正文]]',
    's/index.md': '<!--@include: @/part.md-->\n\n<!--@include: missing.txt-->',
    '正文.md': '', '无关.md': '',
  })
  assert.match(render('a.md'), /href="\/b#_1-示例"/)
  assert.deepEqual(topics().navigation.get('s/index.md').overview.notes.map(n => n.title), ['正文'])
})

test('each backlink excerpt centers its own occurrence in long paragraphs', async t => {
  const source = '开头 [[A|示例]]' + '甲'.repeat(220) + '请参阅 [**示例**](./B.md) 的说明' +
    '乙'.repeat(220) + '末尾 [[A|示例]]'
  const { render, snapshot, relations } = await site(t, { '来源.md': source, 'A.md': '', 'B.md': '' })
  render('来源.md')
  const { 'A.md': A, 'B.md': B } = snapshot()['来源.md'].outgoing
  assert.ok(A[0].context.startsWith('开头 示例'))
  assert.ok(A[1].context.endsWith('末尾 示例'))
  assert.ok(B[0].context.includes('请参阅 示例 的说明'))
  for (const ref of [...A, ...B]) assert.ok(ref.context.length <= 180)
  assert.equal(relations().get('B.md').backlinks[0].context, B[0].context)
})

test('empty frontmatter in included Markdown preserves links on both sides of a thematic break', async t => {
  const { topics, relations } = await site(t, {
    'part.md': '---\n---\n[[B]]\n\n---\n[[C]]',
    'series/index.md': '# 教程\n\n<!--@include: ../part.md-->',
    'source.md': '# 来源\n\n<!--@include: ./part.md-->',
    'B.md': '', 'C.md': '',
  })
  const notes = topics().navigation.get('series/index.md').overview.notes
  assert.deepEqual(notes.map(note => note.title), ['B', 'C'])
  const links = relations()
  for (const target of ['B.md', 'C.md']) {
    assert.deepEqual(links.get(target).backlinks.map(note => note.href), ['/part', '/source'])
  }
})
