<template>
  <div class="ot-landing">
    <section class="ot-hero">
      <div class="ot-wrap ot-hero-inner">
        <div class="ot-hero-copy">
          <p class="ot-eyebrow">OToolkit · Offline-first Ops Toolkits</p>
          <h1>离线优先的<br><span class="ot-accent">运维工具箱家族</span></h1>
          <p class="ot-lead">一套 ShellKit 底座，覆盖操作系统、容器与虚拟化、数据库、中间件与可观测性。每个工具箱独立发行、独立使用；离线可用，不依赖 AI 或外网，也能被其他工程组合复用。</p>
          <div class="ot-hero-actions">
            <a class="ot-btn ot-btn-primary" href="/toolboxes/">浏览工具箱</a>
            <a class="ot-btn" href="/usage/">离线使用指南</a>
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
            <p class="ot-sub">按文档路径了解工具箱家族：能做什么、如何约定、离线人工怎么用，以及需要时如何接入 AI 与现有工程。</p>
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
        <div class="ot-section-head">
          <div>
            <p class="ot-eyebrow">Human-first · Offline · AI optional</p>
            <h2>为人准备，也为 AI 准备</h2>
            <p class="ot-sub">默认就是离线、无需 AI 的人工工具箱；接入 Agent 只是可选增强，不改变任何人工操作方式。</p>
          </div>
        </div>
        <div class="ot-audience-grid">
          <div class="ot-audience">
            <span class="ot-audience-tag">给人用 · 默认</span>
            <h3>离线、无 AI 也能完整使用</h3>
            <ul>
              <li>直接运行 <code>&lt;cli&gt;</code> 进入分组交互菜单与 REPL</li>
              <li><code>--help</code>、<code>doctor</code>、<code>cheat</code> 速查随包离线提供</li>
              <li>不联网、不需要 API Key、不依赖任何模型</li>
              <li>脚本与定时任务：子命令 + <code>--json</code> + 统一退出码</li>
            </ul>
            <div class="ot-audience-actions">
              <code class="ot-inline-code">$ linuxtoolbox</code>
              <a class="ot-btn ot-btn-primary" href="/usage/">离线使用指南</a>
            </div>
          </div>
          <div class="ot-audience">
            <span class="ot-audience-tag optional">给 AI 用 · 可选</span>
            <h3>需要时再接入 Agent</h3>
            <ul>
              <li><code>llms</code> 离线参考与 <code>ai guide|commands|recipes</code> 机器接口</li>
              <li><code>--json</code> 单行输出与稳定退出码</li>
              <li>只读优先，变更操作显式 <code>--apply</code> / <code>--yes</code></li>
              <li>站点总览 <a href="/llms.txt">llms.txt</a> 与 <a href="/ai-guide/">AI 使用指南</a></li>
            </ul>
            <div class="ot-audience-actions">
              <code class="ot-inline-code">$ linuxtoolbox llms</code>
              <a class="ot-btn" href="/ai-guide/">AI 使用指南</a>
            </div>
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
  { icon: '⌨', title: '离线使用指南', href: '/usage/', desc: '无需 AI 与联网：交互菜单、--help、doctor、cheat 速查、离线安装与脚本自动化。' },
  { icon: '⚡', title: '快速开始', href: '/quickstart/', desc: '在线安装、离线源码安装、基本使用与作为基础库嵌入。' },
  { icon: '⌁', title: '设计原则', href: '/principles/', desc: '离线优先、一个能力多种入口、元数据驱动、输出契约稳定与默认安全。' },
  { icon: '⌘', title: '命名与接口约定', href: '/conventions/', desc: '仓库 / CLI / 环境前缀 / 领域 API 对照，统一退出码与骨架通用命令。' },
  { icon: '◈', title: 'AI 使用指南（可选）', href: '/ai-guide/', desc: '可选增强：llms / ai 机器接口、Agent 接入提示与集成方式；不接入不影响任何功能。' },
]
</script>
