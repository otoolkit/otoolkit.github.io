---
title: 设计原则
---

# 设计原则

<p class="ot-lead">每个工具箱都遵循同一套工程约定，既能单独使用，也能组合进交付工程。</p>

<div class="ot-feature-grid">
  <div class="ot-feature"><span class="ot-ico">⌁</span><h4>离线优先</h4><p>ShellKit 随工程发行，帮助、文档、AI 参考随包提供；不在运行期联网安装依赖。</p></div>
  <div class="ot-feature"><span class="ot-ico">⌨</span><h4>一个能力，多种入口</h4><p>交互菜单、CLI、脚本、AI Agent 与外部工程共享同一套业务 API 与安全检查。</p></div>
  <div class="ot-feature"><span class="ot-ico">⚙</span><h4>元数据驱动</h4><p>命令注册一次，自动进入帮助、菜单、补全和 AI 命令清单；扩展与内置同权。</p></div>
  <div class="ot-feature"><span class="ot-ico">⛓</span><h4>可组合、可嵌入</h4><p>通过 <code>use_toolbox</code> 借用同族能力，通过 <code>embed</code> 把基础库嵌进其他工程。</p></div>
  <div class="ot-feature"><span class="ot-ico">◈</span><h4>输出契约稳定</h4><p>stdout 只给数据，日志走 stderr；统一退出码与 <code>--json</code> 单行 JSON 输出。</p></div>
  <div class="ot-feature"><span class="ot-ico">⛨</span><h4>默认安全</h4><p>只读优先，变更类操作显式 <code>--apply</code>/<code>--yes</code>；凭证不进入命令行参数与日志。</p></div>
</div>
