<template>
  <div class="ot-landing">
    <section class="ot-hero">
      <div class="ot-wrap ot-hero-inner">
        <div class="ot-hero-copy">
          <p class="ot-eyebrow">OToolkit · Offline-first Ops Toolkits</p>
          <h1>离线优先的<br><span class="ot-accent">运维工具箱家族</span></h1>
          <p class="ot-lead">一套 ShellKit 底座，覆盖操作系统、容器与虚拟化、数据库、中间件与可观测性。每个工具箱独立发行、独立使用，也能被其他工程组合复用。</p>
          <div class="ot-hero-actions">
            <a class="ot-btn ot-btn-primary" href="/toolboxes/">浏览工具箱</a>
            <a class="ot-btn" href="/ai-guide/">AI 使用指南</a>
            <a class="ot-btn" href="https://github.com/otoolkit" target="_blank" rel="noopener">GitHub 组织 ↗</a>
          </div>
          <div class="ot-stats" aria-label="统计">
            <div><strong>{{ published }}</strong><span>已发布仓库</span></div>
            <div><strong>{{ planned }}</strong><span>规划中</span></div>
            <div><strong>Bash 3.2+</strong><span>兼容基线</span></div>
            <div><strong>1</strong><span>套 ShellKit 底座</span></div>
          </div>
        </div>
        <div class="ot-terminal" aria-hidden="true">
          <div class="ot-term-bar"><span></span><span></span><span></span><em>linuxtoolbox</em></div>
          <pre><code><span class="c-dim">$</span> linuxtoolbox health all
<span class="c-ok">[ OK ]</span> disk  /           使用率 41%
<span class="c-ok">[ OK ]</span> mem   已用 38%
<span class="c-warn">[WARN]</span> cert  /etc/ssl/a.pem 剩余 19 天
<span class="c-dim">----- 汇总: ok=14 warn=1 fail=0 skip=0 -----</span>

<span class="c-dim">$</span> mysqltoolbox instance list
NAME                 STATUS
prod-mysql           current

<span class="c-dim">$</span> prometheus 状态 · 离线 · 可脚本化</code></pre>
        </div>
      </div>
    </section>

    <section class="ot-section">
      <div class="ot-wrap">
        <div class="ot-section-head">
          <div>
            <p class="ot-eyebrow">Explore</p>
            <h2>从这里开始</h2>
            <p class="ot-sub">按文档路径了解工具箱家族：能做什么、如何约定、怎样接入 AI 与现有工程。</p>
          </div>
        </div>
        <div class="ot-entry-grid">
          <a v-for="item in entries" :key="item.href" class="ot-entry" :href="item.href">
            <span class="ot-entry-ico">{{ item.icon }}</span>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
            <span class="ot-entry-more">查看 →</span>
          </a>
        </div>
      </div>
    </section>

    <section class="ot-section ot-section-alt">
      <div class="ot-wrap">
        <div class="ot-ai-band">
          <div>
            <p class="ot-eyebrow">AI Ready</p>
            <h2>为 AI Agent 准备的工具箱</h2>
            <p class="ot-sub">每个工具箱自带 <code>llms</code> 离线参考与稳定输出契约；新骨架还提供 <code>ai guide|commands|recipes</code> 机器接口与 <code>--json</code> 单行输出。</p>
          </div>
          <div class="ot-ai-band-actions">
            <code class="ot-inline-code">$ linuxtoolbox llms</code>
            <a class="ot-btn ot-btn-primary" href="/ai-guide/">阅读 AI 使用指南</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { toolboxes } from '../data/toolboxes.js'

const published = toolboxes.filter((t) => t.status !== 'planned').length
const planned = toolboxes.filter((t) => t.status === 'planned').length

const entries = [
  { icon: '▦', title: '工具矩阵', href: '/toolboxes/', desc: '13 个工具箱卡片：按领域筛选、关键词搜索、一键复制安装命令。' },
  { icon: '⌁', title: '设计原则', href: '/principles/', desc: '离线优先、一个能力多种入口、元数据驱动、输出契约稳定与默认安全。' },
  { icon: '⌘', title: '命名与接口约定', href: '/conventions/', desc: '仓库 / CLI / 环境前缀 / 领域 API 对照，统一退出码与骨架通用命令。' },
  { icon: '⚡', title: '快速开始', href: '/quickstart/', desc: '在线安装、离线源码安装、基本使用与作为基础库嵌入。' },
  { icon: '◈', title: 'AI 使用指南', href: '/ai-guide/', desc: 'llms / ai / llms.txt 入口、Agent 接入提示与四种集成方式。' },
  { icon: '➜', title: '路线图', href: '/roadmap/', desc: '已完成的骨架批次、统一官网文档与后续领域深度能力规划。' },
]
</script>
