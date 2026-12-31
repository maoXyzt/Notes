import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import mathjax3 from 'markdown-it-mathjax3'

import { themeConfig } from './theme/themeConfig'
import { docsConfig } from './docs'
import { head } from './head'
import { isDraft } from './plugins/drafts'
import { buildRelations } from './plugins/relations'
import { buildTopics } from './plugins/topics'
import { createKnowledge } from './plugins/knowledge'

const srcDir = fileURLToPath(new URL('../', import.meta.url))
// Read the same YAML as the TOC generator, even on direct VitePress builds.
const drafts = new Set<string>(JSON.parse(execFileSync(
  'uv', ['run', '--frozen', 'python', '-m', 'cli.drafts'],
  { cwd: path.dirname(srcDir), encoding: 'utf8' },
)))
const knowledge = createKnowledge(srcDir, drafts)
let relations: ReturnType<typeof buildRelations>
let topics: ReturnType<typeof buildTopics>

const mdExtension = '.md'
const H1_INJECT_EXCLUDES = new Set(['index', 'atlas', 'toc'])

function fileNameToTitle(relativePath: string): string {
  const baseName = path.basename(relativePath, mdExtension)
  return decodeURIComponent(baseName)
}

function injectFilenameH1(md: any) {
  md.core.ruler.before('normalize', 'inject_filename_h1', (state: any) => {
    const relPath: string | undefined = state.env?.relativePath || state.env?.path
    if (!relPath) return

    const filename = path.basename(relPath, path.extname(relPath))
    if (relPath === 'topics.md' || H1_INJECT_EXCLUDES.has(filename)) return

    const src: string = state.src
    let injectAt = 0

    if (src.startsWith('---\n') || src.startsWith('---\r\n')) {
      const fmEnd = src.slice(4).match(/\r?\n---(\r?\n|$)/)
      if (fmEnd && typeof fmEnd.index === 'number') {
        injectAt = 4 + fmEnd.index + fmEnd[0].length
      }
    }

    const rest = src.slice(injectAt).replace(/^\s*\n/, '')
    if (/^#\s+/.test(rest)) return

    state.src = src.slice(0, injectAt) + `# ${filename}\n\n` + src.slice(injectAt)
  })
}

// Ref: https://blog.csdn.net/weixin_43837483/article/details/132517579
const customElements = [
  'mjx-container',
  'mjx-assistive-mml',
  'math',
  'maction',
  'maligngroup',
  'malignmark',
  'menclose',
  'merror',
  'mfenced',
  'mfrac',
  'mi',
  'mlongdiv',
  'mmultiscripts',
  'mn',
  'mo',
  'mover',
  'mpadded',
  'mphantom',
  'mroot',
  'mrow',
  'ms',
  'mscarries',
  'mscarry',
  'mscarries',
  'msgroup',
  'mstack',
  'mlongdiv',
  'msline',
  'mstack',
  'mspace',
  'msqrt',
  'msrow',
  'mstack',
  'mstack',
  'mstyle',
  'msub',
  'msup',
  'msubsup',
  'mtable',
  'mtd',
  'mtext',
  'mtr',
  'munder',
  'munderover',
  'semantics',
  'math',
  'mi',
  'mn',
  'mo',
  'ms',
  'mspace',
  'mtext',
  'menclose',
  'merror',
  'mfenced',
  'mfrac',
  'mpadded',
  'mphantom',
  'mroot',
  'mrow',
  'msqrt',
  'mstyle',
  'mmultiscripts',
  'mover',
  'mprescripts',
  'msub',
  'msubsup',
  'msup',
  'munder',
  'munderover',
  'none',
  'maligngroup',
  'malignmark',
  'mtable',
  'mtd',
  'mtr',
  'mlongdiv',
  'mscarries',
  'mscarry',
  'msgroup',
  'msline',
  'msrow',
  'mstack',
  'maction',
  'semantics',
  'annotation',
  'annotation-xml',
];

// https://vitepress.dev/reference/site-config
export default defineConfig({
  /* Docs Config */
  ...docsConfig,
  srcExclude: [...drafts].map(file => file.replace(/[!*?{}()[\]\\]/g, '\\$&')),
  /* Head Config */
  head,
  /* Theme Config */
  themeConfig,
  markdown: {
    math: true,
    config: (md) => {
      md.use(mathjax3);
      md.use(injectFilenameH1);
      md.use(knowledge.install)
      const sources = knowledge.scanSources(md)
      topics = buildTopics(sources)
      relations = buildRelations(sources)
      // Estimate reading time from prose only. Ignore code fences and link URLs.
      md.core.ruler.after('inline', 'reading_time', state => {
        if (!state.env.relativePath?.includes('/')) return
        let seconds = 0
        for (const token of state.tokens) {
          for (const child of token.children ?? []) {
            if (child.type !== 'text') continue
            seconds += (child.content.match(/\p{Script=Han}/gu)?.length ?? 0) / 5
            seconds += (child.content.match(/[a-z0-9]+/gi)?.length ?? 0) / 3
          }
        }
        state.env.frontmatter ??= {}
        state.env.frontmatter.readingMinutes = Math.max(1, Math.ceil(seconds / 60))
      })
    },
  },
  buildEnd({ cacheDir, pages }) {
    fs.mkdirSync(cacheDir, { recursive: true })
    fs.writeFileSync(path.join(cacheDir, 'knowledge.json'), JSON.stringify(knowledge.snapshot(pages), null, 2))
  },
  transformPageData: (pageData) => {
    if (isDraft(pageData.frontmatter)) {
      throw new Error('Draft unexpectedly included: ' + pageData.relativePath)
    }
    const file = pageData.relativePath
    if (file === 'topics.md') pageData.frontmatter.catalog = topics.catalog
    const links = relations.get(file)
    if (links) pageData.frontmatter.noteRelations = links
    const navigation = topics.navigation.get(file)
    if (navigation) {
      pageData.frontmatter.topicNav = navigation
      pageData.frontmatter.prev ??= false
      pageData.frontmatter.next ??= false
    }
    if (file === 'index.md') {
      pageData.frontmatter.topicPaths = topics.catalog.groups.flatMap(group => group.topics.map(t => t.href))
    }
    if (pageData.title?.trim()) {
      return
    }

    pageData.title = fileNameToTitle(pageData.relativePath)
  },
  vue: {
    template: {
      compilerOptions: {
        isCustomElement: (tag) => customElements.includes(tag),
      },
    },
  },
  vite: {
    server: {
      strictPort: false,
    }
  }
})
