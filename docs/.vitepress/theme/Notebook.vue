<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { data } from './notebook.data'
import Workbench from './Workbench.vue'

const { frontmatter } = useData()
const series = [
  { title: 'PVE All-in-One 实践', detail: '从裸机安装到虚拟化与家庭网络', path: '领域知识-DomainKnowledge/个人服务搭建/PVE All-in-One 实践' },
  { title: 'Docker', detail: '容器部署、镜像管理与日常维护', path: '编程开发-Programming/容器化/Docker' },
  { title: 'Home Assistant', detail: '智能家居服务搭建与设备接入', path: '领域知识-DomainKnowledge/个人服务搭建/HomeAssistant' },
].filter(item => frontmatter.value.topicPaths.includes('/' + encodeURI(item.path) + '/'))
const icons: Record<string, string> = {
  programming: 'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  domainknowledge: 'M12 3 2 8l10 5 10-5-10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
  linux: 'M3 5h18v14H3zM6 9l3 3-3 3m6 0h5',
  applications: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  windows: 'M3 5l18-2v18L3 19zM11 4v16M3 12h18',
  algorithm: 'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 8v4m-7 4v-4h14v4',
  macos: 'M3 4h18v13H3zM12 17v3m-4 0h8',
}
function openSearch() {
  document.querySelector<HTMLButtonElement>('#local-search button')?.click()
}
</script>

<template>
  <main class="notebook">
    <header class="intro">
      <div>
        <h1>YANG’s <em>Notes</em></h1>
        <p>编程、系统运维与自托管服务的实践笔记。</p>
        <button type="button" class="lookup" aria-keyshortcuts="/" aria-haspopup="dialog" @click="openSearch">
          <span class="vpi-search" aria-hidden="true" />
          搜索笔记、命令或工具
          <kbd>/</kbd>
        </button>
      </div>
      <Workbench />
    </header>

    <div class="shelves">
      <section class="updates">
        <div class="section-title">
          <h2>最近更新</h2>
          <a :href="withBase('/toc#最近更新')">查看全部 <span>→</span></a>
        </div>
        <a v-for="item in data.recent.slice(0, 7)" :key="item.href" class="entry" :href="withBase(item.href)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4"/></svg>
          <strong>{{ item.title }}</strong>
          <small>{{ item.folder }}</small>
          <time :datetime="item.date">{{ item.date.replaceAll('-', '.') }}</time>
        </a>
        <p v-if="!data.recent.length">暂无更新</p>
      </section>

      <section class="topics">
        <div class="section-title">
          <h2>浏览主题</h2>
          <a :href="withBase('/toc')">{{ data.total }} 篇笔记 <span>→</span></a>
        </div>
        <a v-for="item in data.topics" :key="item.id" :href="withBase('/toc#' + item.id)" class="entry">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icons[item.id] || icons.domainknowledge"/></svg>
          <strong>{{ item.label }}</strong>
          <small>{{ item.count }}</small>
        </a>
      </section>
    </div>

    <section v-if="series.length" id="series" class="series">
      <header class="section-title">
        <h2>精选专题</h2>
        <a :href="withBase('/topics')">全部专题 <span>→</span></a>
      </header>
      <div>
        <a v-for="item in series" :key="item.path" :href="withBase('/' + encodeURI(item.path) + '/')">
          <strong>{{ item.title }} <span>↗</span></strong>
          <p>{{ item.detail }}</p>
        </a>
      </div>
    </section>
  </main>
</template>
