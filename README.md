# OToolkit 官网

OToolkit 组织的统一入口站点，地址：<https://otoolkit.github.io/>。

## 结构

- `index.html`：单页官网（工具矩阵、设计原则、命名约定、快速开始、AI 使用指南、路线图）
- `assets/style.css`：自包含样式（不依赖外部 CDN，支持深色模式）
- `assets/app.js`：领域筛选、关键词搜索、复制命令、移动端导航
- `.nojekyll`：禁用 Jekyll 处理

修改内容时直接编辑 `index.html` 中的工具卡片即可；筛选依赖卡片上的
`data-cat`（os / container / db / middleware / observability）、
`data-status`（ready / skeleton / planned）与 `data-key`（搜索关键词）。

## 部署

仓库通过 GitHub Pages 从 `main` 分支根目录发布。
