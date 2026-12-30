import type { DefaultTheme as DefaultThemeType } from 'vitepress'

import { isDraft } from '../plugins/drafts'
import constants from '../constants'
import structure from '../../structure.json'

// https://vitepress.dev/reference/default-theme-config
export const themeConfig: DefaultThemeType.Config = {
  // https://vitepress.dev/reference/default-theme-config
  logo: `${constants.base_url}icon.png`,
  siteTitle: "YANG's Notes",
  nav: [
    { text: '首页', link: '/' },
    { text: '目录', link: '/toc' },
    { text: '专题', link: '/#series' },
    { text: '关于我', link: 'https://yangzhitao.top' },
  ],
  sidebar: structure.map(group => 'items' in group ? ({
    ...group,
    collapsed: true,
    items: group.items.map(item => 'items' in item ? { ...item, collapsed: true } : item),
  }) : group),
  socialLinks: [
    { icon: 'github', link: constants.github },
    // { icon: 'twitter', link: 'https://twitter.com/your_twitter' },
    // { icon: 'linkedin', link: 'https://linkedin.com/in/your_profile' }
  ],
  search: {
    provider: 'local',
    options: {
      _render(src, env, md) {
        const html = md.render(src, env)
        if (isDraft(env.frontmatter)) return ''
        if (env.frontmatter?.title)
          return md.render(`# ${env.frontmatter.title}`) + html
        return html
      },
      translations: {
        button: {
          buttonText: '搜索',
          buttonAriaLabel: '搜索文档',
        },
        modal: {
          noResultsText: '无法找到相关结果',
          resetButtonTitle: '清除查询结果',
          footer: {
            selectText: '选择',
            navigateText: '切换',
            closeText: '关闭',
          },
        },
      },
    },
  },
  editLink: {
    pattern: `${constants.github}/blob/master/docs/:path`,
    text: '在 GitHub 上编辑此页'
  },
  lastUpdated: {
    text: '最后更新',
    formatOptions: {
      dateStyle: 'medium'
    }
  },
  docFooter: {
    prev: '上一篇',
    next: '下一篇'
  },
  outline: {
    level: [2, 3],
    label: '页面大纲'
  },
  footer: {
    message: 'Released under the MIT License.',
    copyright: 'Copyright © 2019-present YANG',
  },
  // 添加更多自定义配置
  outlineTitle: '页面导航',
  returnToTopLabel: '返回顶部',
  sidebarMenuLabel: '菜单',
  darkModeSwitchLabel: '主题',
  lightModeSwitchTitle: '切换到浅色模式',
  darkModeSwitchTitle: '切换到深色模式',
}
