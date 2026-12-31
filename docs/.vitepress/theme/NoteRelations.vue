<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import type { Relations } from '../plugins/relations'

const { frontmatter } = useData()
const links = computed<Relations | undefined>(() => frontmatter.value.noteRelations)
const commonReason = computed(() => {
  const items = links.value?.related ?? []
  return items.length > 1 && items.every(n => n.reason === items[0].reason) ? items[0].reason : ''
})
</script>

<template>
  <aside v-if="links" class="note-relations" aria-label="笔记关联">
    <section v-if="links.backlinks.length" class="backlinks">
      <h2>反向链接 <small>{{ links.backlinks.length }}</small></h2>
      <ul>
        <li v-for="note in links.backlinks" :key="note.href">
          <a :href="withBase(note.href)">
            <span>{{ note.title }}</span>
            <small v-if="note.context">{{ note.context }}</small>
          </a>
        </li>
      </ul>
    </section>
    <section v-if="links.related.length" class="related-notes">
      <h2>相关笔记 <small v-if="commonReason">{{ commonReason }}</small></h2>
      <ul>
        <li v-for="note in links.related" :key="note.href">
          <a :href="withBase(note.href)">
            <span>{{ note.title }}</span>
            <small v-if="!commonReason">{{ note.reason }}</small>
          </a>
        </li>
      </ul>
    </section>
  </aside>
</template>

<style scoped>
.note-relations section {
  margin-top: 32px;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 20px;
  overflow-wrap: anywhere;
}
h2 { font-size: 19px; font-weight: 600; margin-bottom: 10px; }
small { color: var(--vp-c-text-2); font-size: 13px; font-weight: 400; }
h2 small { margin-left: 6px; }
li + li { border-top: 1px solid var(--rule); }
a { display: block; padding: 11px 0; font-size: 15px; line-height: 1.6; }
a:hover span { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 4px; }
.backlinks a small { display: block; margin-top: 4px; }
.related-notes a { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; }
.related-notes a small { flex: none; max-width: 46%; text-align: right; }
@media (max-width: 600px) {
  .related-notes a { display: block; }
  .related-notes a small { display: block; max-width: none; text-align: left; margin-top: 2px; }
}
</style>
