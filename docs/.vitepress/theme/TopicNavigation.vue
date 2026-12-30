<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import type { Navigation } from '../plugins/topics'

const { frontmatter, page } = useData()
const nav = computed<Navigation | undefined>(() => frontmatter.value.topicNav)
</script>

<template>
  <nav v-if="nav" :key="page.relativePath" class="topic-nav" aria-label="专题导航">
    <div class="section-title">
      <h2>{{ nav.overview ? '专题导航' : '所属专题' }}</h2>
      <a :href="withBase('/topics')">全部专题 →</a>
    </div>
    <template v-if="nav.overview">
      <div class="topic-children" v-if="nav.parents.length">
        上级专题
        <a v-for="parent in nav.parents" :key="parent.href" :href="withBase(parent.href)">{{ parent.title }} →</a>
      </div>
      <div class="topic-children" v-if="nav.overview.children.length">
        子专题
        <a v-for="child in nav.overview.children" :key="child.href" :href="withBase(child.href)">{{ child.title }} →</a>
      </div>
      <a v-if="nav.overview.notes.length" class="begin" :href="withBase(nav.overview.notes[0].href)">
        开始阅读 · {{ nav.overview.notes[0].title }} →
      </a>
    </template>
    <section v-for="topic in nav.memberships" :key="topic.href" class="topic-row">
      <a class="topic-name" :href="withBase(topic.href)">{{ topic.title }} <span aria-hidden="true">→</span></a>
      <details>
        <summary :aria-label="topic.title + ' 的阅读列表'">{{ topic.position }} / {{ topic.notes.length }}</summary>
        <ol class="reading-list">
          <li v-for="(note, i) in topic.notes" :key="note.href">
            <span v-if="i + 1 === topic.position" aria-current="page">{{ note.title }}</span>
            <a v-else :href="withBase(note.href)">{{ note.title }}</a>
          </li>
        </ol>
      </details>
      <div v-if="topic.notes.length > 1" class="neighbors">
        <a v-if="topic.position > 1" :href="withBase(topic.notes[topic.position - 2].href)">
          <small>← 上一篇</small>{{ topic.notes[topic.position - 2].title }}
        </a>
        <a v-if="topic.position < topic.notes.length" class="forward" :href="withBase(topic.notes[topic.position].href)">
          <small>下一篇 →</small>{{ topic.notes[topic.position].title }}
        </a>
      </div>
    </section>
  </nav>
</template>
