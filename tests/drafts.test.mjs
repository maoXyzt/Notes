import assert from 'node:assert/strict'
import test from 'node:test'
import { createMarkdownRenderer } from 'vitepress'
import { isDraft } from '../docs/.vitepress/plugins/drafts.ts'
import { createKnowledge } from '../docs/.vitepress/plugins/knowledge.ts'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'

const drafts = new Set(['私有/未 完成.md', '私有/目录/index.md'])
const dir = mkdtempSync(join(tmpdir(), 'draft-links-'))
test.after(() => rmSync(dir, { recursive: true, force: true }))
for (const file of [...drafts, '公开.md', '教程/index.md']) {
  mkdirSync(dirname(join(dir, file)), { recursive: true })
  writeFileSync(join(dir, file), '# Test')
}
const knowledge = createKnowledge(dir, drafts)
const md = await createMarkdownRenderer(dir, { config: knowledge.install })

function render(src) {
  const env = { relativePath: '教程/index.md', cleanUrls: true }
  const html = md.render(src, env)
  return { html, links: env.links ?? [] }
}

test('status guards accept historical casing without hiding other pages', () => {
  for (const value of ['draft', 'Draft', 'DRAFT', ' dRaFt ']) {
    assert.equal(isDraft({ NoteStatus: value }), true)
  }
  assert.equal(isDraft({ notestatus: 'Draft' }), true)
  for (const value of [undefined, 'editing', 'published', 'drafting']) {
    assert.equal(isDraft({ NoteStatus: value }), false)
  }
})

test('draft markdown links lose only their wrappers before link validation', () => {
  for (const href of [
    '../私有/未%20完成.md#章节', '/私有/未%20完成.html?lang=zh',
    '/私有/未%20完成', '../私有/目录/', '/私有/目录/index.md',
  ]) {
    const { html, links } = render('[**文字** 和 `代码`](' + href + ')')
    assert.match(html, /<strong>文字<\/strong> 和 <code>代码<\/code>/)
    assert.doesNotMatch(html, /href=/)
    assert.deepEqual(links, [])
  }
})

test('draft wikilinks retain labels and never register a link', () => {
  const { html, links } = render('[[未 完成]] [[未 完成|显示名]] [[私有/未 完成#章节|别名]]')
  assert.match(html, /未 完成 显示名 别名/)
  assert.deepEqual(links, [])
  assert.throws(() => render('[[不存在]]'), /Unresolved wikilink/)
})

test('public, missing, external and fragment links keep their normal behavior', () => {
  const { html, links } = render(
    '[草稿](../私有/未%20完成.md) [[公开|文章]] [检查](./missing.md) ' +
    '[站外](https://example.org/私有/未%20完成.md) [本页](#section) `[[未 完成]]`'
  )
  assert.match(html, /class="wikilink"/)
  assert.match(html, /href="https:\/\/example.org/)
  assert.match(html, /href="#section"/)
  assert.match(html, /<code>\[\[未 完成\]\]<\/code>/)
  assert.equal(links.length, 2)
  assert.ok(links.some(link => link.includes('missing')))
})
