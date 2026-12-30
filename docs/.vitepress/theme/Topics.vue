<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import type { Catalog } from '../plugins/topics'

const { frontmatter } = useData()
const catalog: Catalog = frontmatter.value.catalog
</script>

<template>
  <main class="notebook collection">
    <header>
      <h1>专题</h1>
      <p v-if="catalog.count">{{ catalog.count }} 个专题，收录 {{ catalog.noteCount }} 篇笔记。展开列表可按专题顺序阅读。</p>
      <p v-else>暂无专题。</p>
      <nav aria-label="专题分类">
        <a v-for="(group, i) in catalog.groups" :key="group.title" :href="'#group-' + i">
          {{ group.title }} <small>{{ group.topics.length }}</small>
        </a>
      </nav>
    </header>
    <section v-for="(group, i) in catalog.groups" :id="'group-' + i" :key="group.title">
      <h2>{{ group.title }}</h2>
      <div>
        <div v-for="topic in group.topics" :key="topic.href" class="topic-row">
          <a class="topic-name" :href="withBase(topic.href)">{{ topic.title }} <span aria-hidden="true">→</span></a>
          <details>
            <summary :aria-label="topic.title + ' 的阅读列表'">
              <span v-if="topic.notes.length">{{ topic.notes.length }} 篇</span>
              <span v-if="topic.children.length">{{ topic.children.length }} 个子专题</span>
            </summary>
            <div class="topic-children" v-if="topic.children.length">
              <a v-for="child in topic.children" :key="child.href" :href="withBase(child.href)">{{ child.title }} →</a>
            </div>
            <ol class="reading-list" v-if="topic.notes.length">
              <li v-for="note in topic.notes" :key="note.href">
                <a :href="withBase(note.href)">{{ note.title }}</a>
              </li>
            </ol>
          </details>
        </div>
      </div>
    </section>
  </main>
</template>
