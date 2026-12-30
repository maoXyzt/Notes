<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { page } = useData()
const folders = computed(() => page.value.relativePath.split('/').slice(0, -1))
const topic = computed(() => folders.value[0]?.split('-').pop()?.toLowerCase())
</script>

<template>
  <nav v-if="folders.length" class="note-path" aria-label="笔记路径">
    <a :href="withBase('/toc')">目录</a>
    <a :href="withBase('/toc#' + topic)">{{ folders[0].split('-')[0] }}</a>
    <span v-for="(folder, i) of folders.slice(1)" :key="i">{{ folder }}</span>
    <small v-if="page.frontmatter.readingMinutes" class="duration">约 {{ page.frontmatter.readingMinutes }} 分钟阅读</small>
  </nav>
</template>
