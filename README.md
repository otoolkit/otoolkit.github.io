# OToolkit 官网

OToolkit 组织的统一入口站点，地址：<https://otoolkit.github.io/>。

基于 [VuePress 2](https://vuepress.vuejs.org/) 构建，使用 `@vuepress/theme-default` 与本地自定义样式。

## 目录结构

- `docs/`：站点源文件
  - `README.md`：首页（自定义品牌 Landing）
  - `toolboxes/`：工具箱矩阵（领域筛选 / 关键词搜索 / 复制安装命令）
  - `principles/`：设计原则
  - `conventions/`：命名与接口约定
  - `quickstart/`：快速开始
  - `usage/`：离线使用指南（人工交互菜单、帮助、离线速查、无 AI 自动化）
  - `ai-guide/`：AI 使用指南（可选增强）
  - `roadmap/`：路线图
  - `.vuepress/config.ts`：站点与主题配置
  - `.vuepress/client.ts`：全局组件注册
  - `.vuepress/components/`：`LandingPage.vue`、`ToolMatrix.vue`
  - `.vuepress/data/toolboxes.js`：工具箱卡片数据（修改工具卡片改这里）
  - `.vuepress/styles/index.css`：品牌样式与深色模式变量
  - `.vuepress/public/llms.txt`：站点级 AI 参考（构建后位于 `/llms.txt`）
- `.github/workflows/deploy.yml`：推送到 `main` 后自动构建并发布 GitHub Pages

## 本地开发

```bash
pnpm install
pnpm dev
```

## 构建

```bash
pnpm build
```

构建产物输出到 `docs/.vuepress/dist`。

## 部署

仓库通过 GitHub Actions 构建并发布到 GitHub Pages（Pages Source 选择 **GitHub Actions**）。
