import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'
import { searchPlugin } from '@vuepress/plugin-search'

export default defineUserConfig({
  lang: 'zh-CN',
  title: 'OToolkit',
  description: 'OToolkit 是一组离线可用、可交互、可扩展、可嵌入的运维工具箱：Linux、Kubernetes、虚拟机、镜像、MySQL、Redis、Nginx、PostgreSQL、Prometheus、Grafana、etcd 等。',
  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'llms.txt' }],
    ['meta', { name: 'theme-color', content: '#0d7a5f' }],
  ],
  bundler: viteBundler(),
  theme: defaultTheme({
    hostname: 'https://otoolkit.github.io',
    logo: { src: '/logo.svg', alt: 'OToolkit' },
    logoLink: '/',
    navbar: [
      { text: '首页', link: '/' },
      { text: '工具箱', link: '/toolboxes/' },
      { text: '设计原则', link: '/principles/' },
      { text: '命名约定', link: '/conventions/' },
      { text: '快速开始', link: '/quickstart/' },
      { text: '离线使用', link: '/usage/' },
      { text: 'AI 指南', link: '/ai-guide/' },
      { text: '路线图', link: '/roadmap/' },
    ],
    sidebar: [
      {
        text: '文档',
        collapsible: false,
        items: [
          { text: '工具箱矩阵', link: '/toolboxes/' },
          { text: '设计原则', link: '/principles/' },
          { text: '命名与接口约定', link: '/conventions/' },
          { text: '快速开始', link: '/quickstart/' },
          { text: '离线使用指南', link: '/usage/' },
          { text: 'AI 使用指南（可选）', link: '/ai-guide/' },
          { text: '路线图', link: '/roadmap/' },
        ],
      },
    ],
    editLink: false,
    lastUpdated: false,
    contributors: false,
    docFooter: { prev: '上一页', next: '下一页' },
    notFound: {
      title: '页面未找到',
      quote: '没有找到这个页面，回到首页看看工具箱家族吧。',
      linkText: '返回首页',
      link: '/',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/otoolkit', ariaLabel: 'GitHub 组织' },
    ],
    footer: {
      message: '离线可用、可交互、可扩展的运维工具箱家族',
      copyright: '© OToolkit · <a href="https://github.com/otoolkit" target="_blank" rel="noopener">GitHub 组织</a> · <a href="https://github.com/otoolkit/otoolkit.github.io" target="_blank" rel="noopener">官网源码</a> · <a href="https://github.com/yi-nology/shellkit" target="_blank" rel="noopener">ShellKit</a> · <a href="/llms.txt">llms.txt</a>',
    },
    themePlugins: {
      git: false,
    },
  }),
  plugins: [
    searchPlugin({
      hotKeys: ['s', '/'],
      maxSuggestions: 8,
      locales: {
        '/': { placeholder: '搜索文档…' },
      },
    }),
  ],
})
