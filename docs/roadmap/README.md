---
title: 路线图
---

# 路线图

<p class="ot-lead">先统一骨架与约定，再逐步补齐各领域深度能力。</p>

<ol class="ot-timeline">
  <li class="done"><div class="when">已完成</div><div class="what"><strong>家族仓库统一迁移与短名化</strong><span>Linux / K8s / VM / Img 迁移至 otoolkit，全部仓库统一为产品短名。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>第一批骨架</strong><span>MySQLToolbox、RedisToolbox、NginxToolbox：公共层、实例配置、巡检/探测、AI 与嵌入接口。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>第二批骨架</strong><span>PgSQLToolbox、PrometheusToolbox、GrafanaToolbox。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>etcdToolbox（第三批首个）</strong><span>0.2.0：连接 profile、统一连接参数、端点健康/状态、告警与 leader/raft、成员管理、快照 save/status/verify/restore、defrag/compact/alarm-disarm 维护操作；k8stoolbox 的 etcd 能力改为按需委托。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>统一官网与文档</strong><span>VuePress 2 官网、离线使用指南、AI 使用指南、站点 llms.txt，以及各仓库 README / docs/llms.txt 互相链接。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>第三批骨架</strong><span>MongoDBToolbox、ClickHouseToolbox 0.1.0：公共层、实例配置、info/ping/health、客户端发现与 related 生态联动。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>MongoDB / ClickHouse 0.2.0 深度诊断与审计</strong><span>MongoDB 新增 status/databases/collections/slowops/replication/shards/oplog/cache/users；ClickHouse 新增 status/databases/tables/processes/queries/merges/mutations/parts/replicas/disks/users；均含脱敏与 --full 安全展示。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>MongoDB / ClickHouse 0.3.0 存储、同步与慢查询</strong><span>MongoDB 新增 storage/sync/slowqueries，collections 增加存储/索引占用；ClickHouse 新增 storage/sync/slowqueries；均保持只读与 --full 脱敏。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>MongoDB / ClickHouse 0.4.0 索引、锁、参数与集群审计</strong><span>MongoDB 新增 indexes/locks/params；ClickHouse 新增 cluster/settings/quotas；继续坚持只读、参数校验与敏感信息脱敏。</span></div></li>
  <li class="done"><div class="when">已完成</div><div class="what"><strong>MongoDB / ClickHouse 0.5.x 备份恢复与帮助完善</strong><span>0.5.0：MongoDB 新增 mongodump/mongorestore 逻辑备份（manifest + sha256、临时 600 YAML 配置、演练与生产确认），ClickHouse 新增服务端 Disk 备份/恢复与 manifest 校验；0.5.1：补齐单命令 help/--help、doctor 备份工具检查与测试环境隔离。</span></div></li>
  <li><div class="when">进行中</div><div class="what"><strong>领域深度能力</strong><span>MySQL 0.2.0 只读诊断/备份恢复、Redis 0.3.0 只读查询/审计/采样/RDB 备份、PgSQL/Nginx/Prometheus/Grafana 0.3.0 领域诊断与审计、etcd 0.2.0 成员与维护操作、MongoDB/ClickHouse 0.5.0 深度诊断与备份恢复已落地；配置回滚、离线发行包等继续推进。</span></div></li>
</ol>
