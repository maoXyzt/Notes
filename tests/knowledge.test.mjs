import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { createMarkdownRenderer, disposeMdItInstance } from 'vitepress'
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
  return { render, snapshot: graph.snapshot }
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
