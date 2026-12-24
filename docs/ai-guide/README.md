---
title: AI 使用指南
---

# AI 使用指南

<p class="ot-lead">每个工具箱都自带离线 AI 参考与稳定的输出契约，Agent 不用抓网页、不用猜退出码；LinuxToolbox 与领域/骨架工具箱还提供机器可读的命令与配方清单。</p>

::: tip AI 只是可选增强
OToolkit 默认是离线、无 AI 也能完整使用的人工工具箱：交互菜单、`--help`、`doctor`、`cheat` 速查与文档随包提供。本页只介绍可选的 Agent 接入；纯人工使用见 [离线使用指南](/usage/)。
:::

## 三步接入

### 1. 读取离线参考

```bash
linuxtoolbox llms
curl -fsSL https://otoolkit.github.io/linux/llms.txt
curl -fsSL https://otoolkit.github.io/llms.txt   # 官网总览
```

### 2. 拉取机器可读清单

```bash
mysqltoolbox ai guide     # 输出契约 / 退出码 / 安全边界
mysqltoolbox ai commands  # TSV: name group risk requires usage desc
mysqltoolbox ai recipes   # TSV: task command note
```

### 3. 只读命令先验证

```bash
linuxtoolbox health all --json
mysqltoolbox health all --json
```

::: tip 命令覆盖范围
`llms` 与 `cheat` 所有工具箱都提供；`ai guide|commands|recipes` 目前由 LinuxToolbox 与领域/骨架工具箱（MySQL / Redis / PgSQL / Nginx / Prometheus / Grafana / etcd / MongoDB / ClickHouse）提供，K8s / VM / Img 使用 `llms` + `cheat`。
:::

## 给 Agent 的接入提示

可直接粘贴到 `AGENTS.md` 或系统提示中：

```text
你正在操作安装了 OToolkit 运维工具箱的主机（以 linuxtoolbox 为例）。
开始前先运行 linuxtoolbox llms 获取离线参考；
需要结构化清单时运行 linuxtoolbox ai commands / ai recipes。
约定：
- stdout 只输出数据，日志与进度走 stderr；--json 输出单行合法 JSON。
- 退出码：0 成功 / 1 一般错误（巡检含 FAIL）/ 2 用法错 /
  3 前置不满足 / 4 网络失败 / 5 校验失败。
- 只读优先；变更类命令必须显式 --apply/--yes，并先征得确认。
- 凭证不进入命令行参数、日志与报告。
```

## 集成方式

<div class="ot-card-list">
  <div class="ot-card-item">
    <h4>提示词 / AGENTS.md 接入</h4>
    <p>把 <code>llms</code> 输出或上方接入提示放进上下文，Agent 首轮先读命令清单与输出契约，再组合 <code>ai recipes</code> 执行。</p>
  </div>
  <div class="ot-card-item">
    <h4>嵌入为脚本基础库</h4>
    <p><code>mysqltoolbox embed to &lt;工程目录&gt;</code> 落盘后 <code>source vendor/mysqltoolbox/lib/bootstrap.sh</code> 即可调用 <code>mysql_*</code>；跨工具箱用 <code>use_toolbox</code> 借用同族能力。</p>
  </div>
  <div class="ot-card-item">
    <h4>扩展自定义命令</h4>
    <p>先运行 <code>mysqltoolbox extend new &lt;name&gt;</code> 生成骨架；把 <code>.sh</code> 放进扩展目录后，新命令自动进入帮助、补全、菜单与 <code>ai commands</code>。</p>
  </div>
  <div class="ot-card-item">
    <h4>在线机器入口</h4>
    <p>站点总览拉取 <code>https://otoolkit.github.io/llms.txt</code>；已发布文档站的仓库拉取 <code>https://otoolkit.github.io/&lt;repo&gt;/llms.txt</code>（linux / k8s / vm / img）；其他仓库使用 <code>&lt;cli&gt; llms</code> 或仓库内 <code>docs/llms.txt</code>。</p>
  </div>
</div>

## 各工具箱 AI 入口

| 工具箱 | 离线参考 | 在线 llms.txt | 机器接口 |
|---|---|---|---|
| LinuxToolbox | `linuxtoolbox llms` | [linux/llms.txt](https://otoolkit.github.io/linux/llms.txt) | `ai guide\|commands\|recipes` |
| K8sToolbox | `k8stoolbox llms` | [k8s/llms.txt](https://otoolkit.github.io/k8s/llms.txt) | `llms` + `cheat` |
| vmToolbox | `vmtoolbox llms` | [vm/llms.txt](https://otoolkit.github.io/vm/llms.txt) | `llms` + `cheat` |
| imgToolbox | `imgtoolbox llms` | [img/llms.txt](https://otoolkit.github.io/img/llms.txt) | `llms` + `cheat` |
| MySQL / Redis / PgSQL / Nginx / Prometheus / Grafana / etcd / MongoDB / ClickHouse | `<cli> llms` | 仓库内 `docs/llms.txt` | `ai guide\|commands\|recipes` |
