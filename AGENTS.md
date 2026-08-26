# AGENTS.md

## 项目概览
- **项目名称**：Limi刻玉 - 专业跨境外贸服装出口
- **技术栈**：原生 HTML/CSS/JS（静态站点）
- **运行方式**：Python HTTP Server（端口 5000）
- **页面结构**：
  - `index.html` - 首页（横幅、热门产品、服务优势、联系我们）
  - `products.html` - 产品中心（产品分类展示）
  - `about.html` - 关于我们（公司介绍、工厂实拍、优势、资质）
  - `services.html` - 服务优势（核心优势、服务流程、数据统计、客户评价）

## 构建与运行
- **开发启动**：`python -m http.server 5000 --bind 0.0.0.0`
- **CLI 启动**：`coze dev`
- **无构建步骤**：纯静态文件，无需编译

## 目录结构
```
.
├── index.html          # 首页
├── about.html          # 关于我们
├── products.html       # 产品中心
├── services.html       # 服务优势
├── styles/
│   └── main.css        # 统一样式表
├── scripts/
│   └── main.js         # 统一脚本
└── .coze               # 项目配置
```

## 代码风格
- **CSS**：使用 CSS 自定义属性，BEM 风格类名，响应式设计（992px / 768px / 480px 断点）
- **JS**：IIFE 包裹，使用 `'use strict'`，`requestAnimationFrame` 做动画
- **字体**：Inter + Noto Sans SC，通过 Google Fonts CN 加载
- **图标**：Font Awesome 6.4.0 CDN

## 常见问题
- **样式不生效**：检查 `styles/main.css` 路径是否正确（绝对路径 `/styles/main.css`）
- **JS 不执行**：检查 `scripts/main.js` 路径是否正确（绝对路径 `/scripts/main.js`）
- **字体加载慢**：已使用 `fonts.googleapis.cn` 国内镜像加速
