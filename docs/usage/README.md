---
title: 离线使用指南
---

# 离线使用指南

<p class="ot-lead">OToolkit 默认就是给离线、无 AI 环境准备的人工运维工具箱：不需要联网、不需要 API Key、不依赖任何模型；AI 接入只是可选增强。</p>

::: tip 不接 AI 也能完整使用
交互菜单、`--help`、`doctor` 自检、`cheat` 离线速查与文档都随工具箱一起发行。想接入 Agent 时再看 [AI 使用指南](/ai-guide/)；不接入不影响任何功能。
:::

## 人工使用的三种入口

### 1. 交互菜单（默认）

直接在终端运行 CLI（不带参数）进入分组菜单与 REPL：

```bash
linuxtoolbox            # 无参数 → 交互菜单（需要终端）
mysqltoolbox            # 其他工具箱同样支持交互菜单
```

菜单按分组展示命令、显示风险级别与依赖检查；高危动作默认拒绝并需要二次确认。交互菜单里的「命令行模式」是一个真正的 REPL：逐条输入命令、`help` 查看列表、`quit` 退出。

### 2. 帮助与自检

```bash
linuxtoolbox --help     # 查看全部命令与用法
linuxtoolbox doctor     # 检查本机依赖与运行环境
linuxtoolbox version    # 查看工具箱、API 与 ShellKit 版本
```

### 3. 离线速查卡

```bash
linuxtoolbox cheat list
linuxtoolbox cheat show disk
mysqltoolbox cheat list
mysqltoolbox cheat show sql
```

速查卡覆盖命令常见用法与排障步骤，内容随包提供，不需要查网页。

## 典型人工操作

以 LinuxToolbox 为例：

```bash
linuxtoolbox                     # 进入交互菜单
linuxtoolbox sysinfo             # 一屏查看系统概况
linuxtoolbox health all          # 16 项健康巡检
linuxtoolbox disk df             # 磁盘空间使用
linuxtoolbox service status nginx
linuxtoolbox logs file /var/log/messages -n 200
```

以 MySQLToolbox 为例：

```bash
mysqltoolbox --help
mysqltoolbox instance add prod-mysql --host 10.0.0.11
mysqltoolbox instance use prod-mysql
mysqltoolbox ping
mysqltoolbox health all
```

## 离线安装与运行

在无外网环境中，提前把完整仓库（或离线发行包）拷贝到目标机器：

```bash
git clone https://github.com/otoolkit/mysql.git   # 可在有网机器执行后拷贝
cd mysql
./install.sh --yes
```

也可以不安装，直接使用仓库内的入口：

```bash
./bin/mysqltoolbox --help
./bin/linuxtoolbox health all
```

- 工具箱运行期不联网安装依赖；ShellKit、文档与速查内容随包提供
- 缺少系统工具（如 `mysqldump`、`kubectl`、`virsh`）时，`doctor` 与相关命令会明确提示，返回码 `3`
- 安装脚本、版本号与详细说明以各仓库 `README` 为准
- 离线第三方客户端依赖包（jq、mysql、redis-cli、psql、kubectl、etcdctl、promtool 等）见 [OToolkit Deps](https://github.com/otoolkit/deps)，支持 Linux amd64/arm64，消费预构建包不需要联网或 AI

## 无 AI 的脚本与定时任务

不接 AI 同样可以做自动化：使用子命令 + `--json` + 统一退出码即可。

```bash
linuxtoolbox health all --json
# 退出码：0 成功 / 1 一般错误或巡检有 FAIL / 2 用法错 /
#         3 前置不满足 / 4 网络失败 / 5 校验失败

mysqltoolbox health all --json
```

- stdout 只输出数据，日志与进度走 stderr
- `--json` 输出单行合法 JSON，方便 `jq` 或脚本解析
- 只读优先；变更类命令需要显式 `--apply` / `--yes`，交互模式下还会二次确认
- 凭证不进入命令行参数、日志与报告

## 各工具箱人工入口

| 工具箱 | CLI | 交互菜单 | 离线速查 |
|---|---|---|---|
| LinuxToolbox | `linuxtoolbox` | 无参数运行 | `linuxtoolbox cheat list` |
| K8sToolbox | `k8stoolbox` | 无参数运行 | `k8stoolbox cheat` |
| vmToolbox | `vmtoolbox` | 无参数运行 | `vmtoolbox cheat` |
| imgToolbox | `imgtoolbox` | 无参数运行 | `imgtoolbox cheat` |
| MySQLToolbox | `mysqltoolbox` | 无参数运行 | `mysqltoolbox cheat list` |
| RedisToolbox | `redistoolbox` | 无参数运行 | `redistoolbox cheat list` |
| PgSQLToolbox | `pgsqltoolbox` | 无参数运行 | `pgsqltoolbox cheat list` |
| NginxToolbox | `nginxtoolbox` | 无参数运行 | `nginxtoolbox cheat list` |
| PrometheusToolbox | `prometheustoolbox` | 无参数运行 | `prometheustoolbox cheat list` |
| GrafanaToolbox | `grafanatoolbox` | 无参数运行 | `grafanatoolbox cheat list` |
| etcdToolbox | `etcdtoolbox` | 无参数运行 | `etcdtoolbox cheat list` |
| MongoDBToolbox | `mongodbtoolbox` | 无参数运行 | `mongodbtoolbox cheat list` |
| ClickHouseToolbox | `clickhousetoolbox` | 无参数运行 | `clickhousetoolbox cheat list` |

## 可选：需要 AI 时

AI 接入是可选的，不影响人工使用：

- 阅读 [AI 使用指南](/ai-guide/) 了解 `llms`、`ai guide|commands|recipes` 与 Agent 提示词
- 站点总览 AI 参考：<https://otoolkit.github.io/llms.txt>
