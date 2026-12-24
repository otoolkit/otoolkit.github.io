---
title: 命名与接口约定
---

# 命名与接口约定

<p class="ot-lead">仓库名尽量短；CLI 保留 <code>*toolbox</code> 名称，避免与系统原生命令（如 <code>mysql</code>、<code>psql</code>、<code>nginx</code>）冲突。</p>

| 领域 | 仓库 | CLI | 环境前缀 | 领域 API |
|---|---|---|---|---|
| Linux | `otoolkit/linux` | `linuxtoolbox` | `LTB_` | `lin_*` |
| Kubernetes | `otoolkit/k8s` | `k8stoolbox` | `K8TB_` | `k8s_*` |
| 虚拟机 | `otoolkit/vm` | `vmtoolbox` | `VTB_` | `vm_*` |
| 镜像 | `otoolkit/img` | `imgtoolbox` | `ITB_` | `img_*` |
| MySQL | `otoolkit/mysql` | `mysqltoolbox` | `MYTB_` | `mysql_*` |
| Redis | `otoolkit/redis` | `redistoolbox` | `RDTB_` | `redis_*` |
| PostgreSQL | `otoolkit/pgsql` | `pgsqltoolbox` | `PGTB_` | `pgsql_*` |
| Nginx / OpenResty | `otoolkit/nginx` | `nginxtoolbox` | `NGTB_` | `nginx_*` |
| Prometheus | `otoolkit/prometheus` | `prometheustoolbox` | `PRTB_` | `prometheus_*` |
| Grafana | `otoolkit/grafana` | `grafanatoolbox` | `GFTB_` | `grafana_*` |
| etcd | `otoolkit/etcd` | `etcdtoolbox` | `ETTB_` | `etcd_*` |
| MongoDB | `otoolkit/mongodb` | `mongodbtoolbox` | `MGTB_` | `mongodb_*` |
| ClickHouse | `otoolkit/clickhouse` | `clickhousetoolbox` | `CHTB_` | `clickhouse_*` |

## 统一退出码

| 码 | 含义 |
|---|---|
| `0` | 成功 |
| `1` | 一般错误；巡检命令表示存在 FAIL 项 |
| `2` | 用法错误 |
| `3` | 前置条件不满足（缺工具、实例未注册、非交互） |
| `4` | 网络或连接失败 |
| `5` | 校验失败 |

## 工具箱通用命令

基于同一骨架的工具箱共享同一组基础命令：

<div class="ot-chips-static">
  <code>version</code><code>doctor</code><code>llms</code><code>ai</code><code>cheat</code>
  <code>instance</code><code>info</code><code>ping</code><code>health</code><code>related</code>
  <code>extend</code><code>embed</code><code>api</code>
</div>
