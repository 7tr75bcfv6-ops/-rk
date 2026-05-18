# 个人作品集网站 — 详细开发方案

## 一、任务理解

### 1.1 目标
开发一个**炫酷、年轻化**的个人作品集网站，用于持续展示不断开发的软件/互联网产品。核心视觉要求：玻璃态（Glassmorphism）、3D 动画、视频级视觉效果。

### 1.2 约束
- 技术栈：React / Next.js
- 部署：Vercel
- 内容需支持持续添加新产品
- 需要提供 Image-2 提示词（用于生成视觉素材）和开发 GPT 提示词

### 1.3 预期产出
- 完整的技术架构方案
- 页面结构与交互设计方案
- 配色、字体、动效设计规范
- Image-2 图片生成提示词
- 开发 GPT 提示词
- 项目目录结构与核心代码骨架

---

## 二、当前状态分析

这是一个**全新项目**，从零开始构建。基于对 2025-2026 年网页设计趋势的深度调研，以及 Next.js 生态最佳实践的研究，本方案整合了以下关键发现：

- **玻璃态设计**已成为主流 UI 趋势，`backdrop-filter` 浏览器支持率 >95%
- **React Three Fiber** 是 React 生态 3D 渲染的事实标准
- **GSAP + ScrollTrigger** 是滚动驱动动画的业界标杆
- **MDX** 是开发者管理作品内容的最优方案（零成本、版本控制、静态生成）
- **暗色模式**已成为开发者作品集的标配
- **极光/霓虹渐变**配色是 2025-2026 年最热门的年轻化视觉风格

---

## 三、技术架构

### 3.1 技术栈选型

| 类别 | 选型 | 版本 | 理由 |
|------|------|------|------|
| **框架** | Next.js (App Router) | ^15.1 | SSG、SEO、Vercel 原生支持 |
| **语言** | TypeScript | ^5.7 | 类型安全 |
| **UI 库** | React | ^19.0 | 最新版，配合 Next.js 15 |
| **样式** | Tailwind CSS | ^4.0 | 原子化 CSS，快速开发 |
| **3D 渲染** | React Three Fiber + drei | ^8.17 / ^9.114 | 声明式 3D 组件 |
| **动画引擎** | GSAP + ScrollTrigger | ^3.12 | 滚动驱动动画 |
| **页面过渡** | Framer Motion | ^11.15 | React 声明式动画 |
| **内容管理** | MDX + gray-matter | - | Git 版本控制，零成本 |
| **代码高亮** | rehype-pretty-code + shiki | - | 美观的代码展示 |
| **图标** | Lucide React | - | 轻量、现代 |
| **字体** | Space Grotesk + JetBrains Mono | Google Fonts | 标题 + 代码 |
| **部署** | Vercel | - | 自动部署、边缘缓存 |
| **分析** | Vercel Analytics + Speed Insights | - | 性能监控 |

### 3.2 渲染策略

| 内容类型 | 渲染方式 | 原因 |
|---------|---------|------|
| 页面布局/导航/SEO | Server Component | SEO、快速首屏 |
| 项目列表/文本内容 | Server Component + SSG | 静态生成、零运行时开销 |
| 3D 场景 | Client Component + `ssr: false` | WebGL 需要 DOM |
| 滚动动画 | Client Component | 依赖浏览器 API |
| 页面过渡 | Client Component | AnimatePresence |

### 3.3 项目目录结构

```
portfolio/
├── public/
│   ├── images/              # 静态图片
│   │   ├── projects/        # 项目截图
│   │   └── og/              # OG 图片
│   ├── videos/              # Hero 背景视频
│   └── fonts/               # 自定义字体（如需）
├── src/
│   ├── app/
│   │   ├── layout.tsx       # 根布局（导航栏 + 页脚）
│   │   ├── page.tsx         # 首页
│   │   ├── loading.tsx      # 全局骨架屏
│   │   ├── error.tsx        # 错误页
│   │   ├── not-found.tsx    # 404 页
│   │   ├── sitemap.ts       # 动态 sitemap
│   │   ├── robots.ts        # robots.txt
│   │   ├── globals.css      # 全局样式 + CSS 变量
│   │   ├── projects/
│   │   │   ├── page.tsx     # 全部项目列表
│   │   │   └── [slug]/
│   │   │       └── page.tsx # 项目详情页
│   │   ├── about/
│   │   │   └── page.tsx     # 关于我
│   │   └── contact/
│   │       └── page.tsx     # 联系方式
│   ├── components/
│   │   ├── ui/              # 通用 UI 组件
│   │   │   ├── GlassCard.tsx
│   │   │   ├── NeonButton.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   ├── TagBadge.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── layout/          # 布局组件
│   │   │   ├── Navigation.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── PageTransition.tsx
│   │   ├── sections/        # 页面分区组件
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── animations/      # 动画组件（Client）
│   │   │   ├── ScrollReveal.tsx
│   │   │   ├── TextReveal.tsx
│   │   │   ├── ParallaxSection.tsx
│   │   │   └── MagneticButton.tsx
│   │   └── three/           # 3D 场景组件（Client）
│   │       ├── HeroScene.tsx
│   │       ├── ParticleField.tsx
│   │       ├── FloatingGeometry.tsx
│   │       └── ProjectModel.tsx
│   ├── content/
│   │   └── projects/        # MDX 项目文件
│   │       ├── project-a.mdx
│   │       └── project-b.mdx
│   ├── lib/
│   │   ├── mdx.ts           # MDX 读取工具
│   │   └── utils.ts         # 通用工具函数
│   └── types/
│       └── index.ts         # TypeScript 类型定义
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── .env.local
```

### 3.4 内容管理方案：MDX

**推荐理由**：
1. 内容与代码同仓库，Git 版本控制
2. 构建时静态生成（SSG），性能最优
3. 零运维成本
4. 开发者完全掌控
5. 支持 TypeScript 类型定义

**添加新产品流程**：
1. 在 `src/content/projects/` 下新建 `.mdx` 文件
2. 填写 frontmatter（标题、描述、标签、日期、链接等）
3. 编写项目详细介绍（支持 Markdown + 自定义 React 组件）
4. 将截图放入 `public/images/projects/`
5. 提交代码 → Vercel 自动部署

**MDX 文件模板**：
```mdx
---
title: "产品名称"
description: "一句话描述产品核心价值"
date: "2025-06-01"
tags: ["React", "Next.js", "Node.js"]
category: "web-app"
thumbnail: "/images/projects/product-name-thumb.jpg"
screenshots:
  - "/images/projects/product-name-1.jpg"
  - "/images/projects/product-name-2.jpg"
liveUrl: "https://product-name.com"
repoUrl: "https://github.com/username/product-name"
featured: true
---

## 产品概述

详细描述产品解决的问题和核心功能...

## 核心功能

- **功能一**：描述
- **功能二**：描述
- **功能三**：描述

## 技术亮点

描述技术实现上的挑战和创新点...

## 成果数据

- 日活用户：5000+
- 页面加载时间：< 1s
- 代码覆盖率：90%+
```

---

## 四、页面结构与交互设计

### 4.1 页面分区（从上到下）

#### ① Hero Section（首屏英雄区）
- **视觉**：全屏 3D 场景背景（React Three Fiber 粒子/几何体）+ 视频叠加
- **内容**：姓名（大字号动态排版）、职位头衔、一句话简介
- **交互**：3D 场景跟随鼠标移动、文字入场动画（GSAP）
- **CTA**：「查看作品」+「联系我」两个霓虹发光按钮
- **社交链接**：GitHub / LinkedIn / Email 图标

#### ② About Section（关于我）
- **布局**：左侧个人照片（玻璃态边框）+ 右侧文字介绍
- **动效**：滚动触发淡入、照片悬停效果
- **内容**：职业背景、技术热情、工作理念

#### ③ Projects Section（项目展示）⭐核心
- **布局**：Bento Grid（便当盒布局）或交错卡片
- **筛选**：顶部标签筛选（全部/Web 应用/移动应用/开源工具）
- **卡片设计**：
  - 正面：项目截图 + 名称 + 简述 + 技术栈标签
  - 悬停：玻璃态卡片浮起 + 发光边框 + 3D 微倾斜
  - 点击：跳转项目详情页
- **动效**：GSAP ScrollTrigger 交错入场
- **精选标记**：featured 项目更大/更突出

#### ④ Skills Section（技能展示）
- **视觉**：技术雷达图或分类标签云
- **分类**：前端 / 后端 / 工具 / 设计
- **动效**：标签悬停发光效果

#### ⑤ Contact Section（联系方式）
- **布局**：左侧联系表单（玻璃态卡片）+ 右侧社交链接
- **表单字段**：姓名、邮箱、消息（仅 3 个字段）
- **动效**：输入框聚焦发光效果

#### ⑥ Footer（页脚）
- **内容**：版权信息、社交图标、返回顶部按钮
- **视觉**：玻璃态分隔线

### 4.2 项目详情页（`/projects/[slug]`）

- **Hero**：项目名称 + 大截图 + 技术栈标签
- **视频演示**：嵌入 30-90 秒产品 Demo 视频
- **功能亮点**：图标 + 文字列表
- **技术详情**：MDX 渲染的详细技术文章
- **链接**：在线演示 / GitHub 源码
- **导航**：上一篇 / 下一个项目

### 4.3 导航设计

- **桌面端**：固定顶部玻璃态导航栏，滚动时切换紧凑模式
- **移动端**：汉堡菜单 → 全屏侧滑导航面板
- **滚动行为**：平滑滚动到各分区

### 4.4 暗色/亮色模式

- **默认**：暗色模式（更有科技感，开发者群体偏好）
- **切换**：导航栏提供主题切换按钮
- **实现**：CSS 变量 + `next-themes` 库

---

## 五、视觉设计规范

### 5.1 配色方案：极光霓虹（Aurora Neon）

**设计理念**：深空背景 + 极光渐变 + 霓虹发光，兼具科技感与年轻活力。

#### 暗色主题（默认）

| 变量名 | 色值 | 用途 |
|--------|------|------|
| `--bg-primary` | `#0A0E27` | 主背景（深空蓝） |
| `--bg-secondary` | `#1A1A40` | 次级背景（午夜蓝） |
| `--bg-tertiary` | `#16162a` | 卡片背景 |
| `--text-primary` | `#E8E8F0` | 主文字 |
| `--text-secondary` | `#A0A0C0` | 次级文字 |
| `--accent-primary` | `#00FF87` | 主强调色（极光绿） |
| `--accent-secondary` | `#60EFFF` | 次强调色（极光蓝） |
| `--accent-tertiary` | `#7B2FBE` | 第三强调色（极光紫） |
| `--accent-pink` | `#FF6B9D` | 粉色强调 |
| `--neon-glow` | `rgba(0, 255, 135, 0.5)` | 霓虹发光 |
| `--glass-bg` | `rgba(255, 255, 255, 0.08)` | 玻璃态背景 |
| `--glass-border` | `rgba(255, 255, 255, 0.12)` | 玻璃态边框 |

#### 亮色主题

| 变量名 | 色值 | 用途 |
|--------|------|------|
| `--bg-primary` | `#F8F9FE` | 主背景 |
| `--bg-secondary` | `#FFFFFF` | 次级背景 |
| `--text-primary` | `#1A1A2E` | 主文字 |
| `--text-secondary` | `#4A4A6A` | 次级文字 |
| `--accent-primary` | `#00CC6A` | 主强调色 |
| `--glass-bg` | `rgba(255, 255, 255, 0.6)` | 玻璃态背景 |
| `--glass-border` | `rgba(0, 0, 0, 0.08)` | 玻璃态边框 |

#### 渐变定义

```css
/* 极光渐变背景 */
--gradient-aurora: linear-gradient(135deg, #0A0E27 0%, #1A1A40 25%, #7B2FBE 50%, #00FF87 75%, #60EFFF 100%);

/* 霓虹按钮渐变 */
--gradient-neon: linear-gradient(135deg, #00FF87, #60EFFF);

/* 强调渐变 */
--gradient-accent: linear-gradient(135deg, #7B2FBE, #FF6B9D);

/* 文字渐变 */
--gradient-text: linear-gradient(90deg, #00FF87, #60EFFF, #7B2FBE);
```

### 5.2 玻璃态（Glassmorphism）规范

```css
/* 基础玻璃态 */
.glass {
  background: var(--glass-bg);
  backdrop-filter: blur(12px) saturate(150%);
  -webkit-backdrop-filter: blur(12px) saturate(150%);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

/* 玻璃态导航栏 */
.glass-nav {
  background: rgba(10, 14, 39, 0.7);
  backdrop-filter: blur(16px) saturate(180%);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

/* 玻璃态卡片悬停 */
.glass-card:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(0, 255, 135, 0.3);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2), 0 0 30px rgba(0, 255, 135, 0.1);
  transform: translateY(-8px);
}

/* 降级方案 */
@supports not (backdrop-filter: blur(0px)) {
  .glass { background: rgba(26, 26, 64, 0.95); }
}
```

### 5.3 字体规范

| 用途 | 字体 | 字重 | 大小 |
|------|------|------|------|
| **大标题** | Space Grotesk | 700-800 | clamp(2.5rem, 8vw, 6rem) |
| **小标题** | Space Grotesk | 600 | clamp(1.5rem, 4vw, 2.5rem) |
| **正文** | Space Grotesk | 400 | 1rem - 1.125rem |
| **代码/标签** | JetBrains Mono | 400-500 | 0.875rem |
| **按钮** | Space Grotesk | 600 | 0.875rem - 1rem |

### 5.4 动效规范

| 动效类型 | 时长 | 缓动函数 | 触发方式 |
|---------|------|---------|---------|
| 页面过渡 | 300-500ms | easeInOut | 路由切换 |
| 元素入场 | 600-1000ms | power3.out | 滚动进入视口 |
| 悬停反馈 | 300-400ms | cubic-bezier(0.4, 0, 0.2, 1) | 鼠标悬停 |
| 3D 场景 | 持续 | linear | 自动旋转 |
| 霓虹脉冲 | 2-3s | ease-in-out | CSS animation |
| 粒子运动 | 持续 | - | requestAnimationFrame |

### 5.5 霓虹发光效果

```css
/* 霓虹发光按钮 */
.neon-button {
  padding: 12px 32px;
  background: var(--gradient-neon);
  border: none;
  border-radius: 30px;
  color: #0A0E27;
  font-weight: 600;
  box-shadow: 0 0 20px rgba(0, 255, 135, 0.4);
  transition: all 0.4s;
}
.neon-button:hover {
  transform: scale(1.05);
  box-shadow: 0 0 40px rgba(0, 255, 135, 0.6), 0 0 80px rgba(96, 239, 255, 0.3);
}

/* 霓虹文字 */
.neon-text {
  background: var(--gradient-text);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* 发光边框 */
.glow-border {
  border: 1px solid rgba(0, 255, 135, 0.3);
  box-shadow: 0 0 15px rgba(0, 255, 135, 0.1), inset 0 0 15px rgba(0, 255, 135, 0.05);
}
```

---

## 六、3D 动画方案

### 6.1 Hero 3D 场景

**效果描述**：深空背景中漂浮的抽象几何体（二十面体/环面结），带有极光色材质和粒子系统。鼠标移动时几何体跟随偏移，营造沉浸感。

**技术实现**：
- React Three Fiber Canvas
- `@react-three/drei` 的 Float、Environment、Stars 组件
- MeshDistortMaterial 扭曲材质
- GSAP 鼠标跟随动画

### 6.2 粒子背景

**效果描述**：数百个微小发光粒子在深空中缓慢漂浮，鼠标靠近时粒子被轻微吸引/排斥。

**技术实现**：
- Three.js BufferGeometry + Points
- 自定义着色器实现发光效果
- 鼠标交互通过 raycasting

### 6.3 项目卡片 3D 悬停

**效果描述**：鼠标悬停项目卡片时，卡片产生微妙的 3D 倾斜效果（perspective + rotateX/Y），配合玻璃态发光边框。

**技术实现**：
- CSS `perspective: 1000px` + `transform-style: preserve-3d`
- JavaScript 计算鼠标位置映射到 rotateX/Y
- Framer Motion spring 物理动画

### 6.4 性能保障

- 3D 组件全部使用 `next/dynamic` + `ssr: false` 懒加载
- Canvas `dpr` 限制为 `[1, 1.5]`
- 移动端降低几何体细分度或替换为静态图片
- `performance={{ min: 0.5 }}` 自适应画质
- `prefers-reduced-motion` 媒体查询禁用动画

---

## 七、视频效果方案

### 7.1 Hero 视频背景

**方案选择**：Canvas + WebGL 着色器（推荐）> MP4 视频

**理由**：着色器方案更轻量（<100KB vs 视频 5MB+），可交互，且视觉效果更炫酷。

**着色器效果**：流动的极光渐变 + 噪声纹理，颜色与配色方案一致。

**降级方案**：不支持 WebGL 的设备显示静态渐变背景。

### 7.2 项目 Demo 视频

- 在项目详情页嵌入 30-90 秒演示视频
- 自动静音播放，点击开启声音
- 使用轻量级播放器，支持懒加载
- 移动端使用封面图 + 播放按钮替代自动播放

---

## 八、响应式设计

### 8.1 断点策略（移动优先）

| 断点 | 目标设备 | 布局 |
|------|---------|------|
| 基础 | 手机（<768px） | 单列布局 |
| `768px` | 平板 | 双列布局 |
| `1200px` | 桌面 | 三/四列布局 |

### 8.2 移动端优化

- 3D 场景简化或替换为静态渐变背景
- 导航切换为汉堡菜单
- 触摸元素最小 44x44px
- 图片使用 `<picture>` 标签响应式加载
- 视频不自动播放，显示封面图

---

## 九、SEO 与性能优化

### 9.1 SEO

- 每个页面独立 `title` 和 `description`（Next.js Metadata API）
- 动态生成 OG 图片
- 自动生成 `sitemap.xml` 和 `robots.txt`
- JSON-LD 结构化数据（Person schema）
- 语义化 HTML 标签

### 9.2 性能

- SSG 静态生成所有页面
- `next/image` 自动优化图片（AVIF/WebP）
- 3D/动画库懒加载 + `ssr: false`
- `@next/bundle-analyzer` 监控包体积
- Vercel 边缘缓存静态资源
- Lighthouse 目标：Performance >90

---

## 十、Image-2 图片生成提示词

以下提示词用于生成网站所需的各种视觉素材。

### 10.1 Hero 背景 3D 场景概念图

```
A breathtaking cosmic 3D scene with floating abstract geometric shapes (icosahedrons, torus knots) in deep space. The shapes have translucent glass-like material with aurora borealis color gradients — emerald green (#00FF87), electric cyan (#60EFFF), and deep purple (#7B2FBE). Hundreds of tiny glowing particles drift through the scene. The background is deep space navy (#0A0E27) with subtle nebula clouds. Cinematic lighting with volumetric light rays. Ultra high quality, 8K resolution, photorealistic 3D render, octane render style.
```

### 10.2 项目展示卡片封面

```
A sleek modern software product interface mockup displayed on a floating glass-morphism card with rounded corners. The card has a frosted glass effect with subtle neon green (#00FF87) glowing border. Behind the card, a dark gradient background (#0A0E27 to #1A1A40) with soft bokeh light particles. The product UI shows a clean dashboard design. Cinematic depth of field, studio lighting, professional product photography style, 8K.
```

### 10.3 关于我区域背景

```
Abstract digital art background with flowing aurora-like light streams in green (#00FF87), cyan (#60EFFF), and purple (#7B2FBE) colors on a deep navy (#0A0E27) canvas. Subtle grid lines and geometric patterns. Glass-morphism floating panels. Modern tech aesthetic, clean and minimal, high resolution wallpaper style.
```

### 10.4 技能展示区域装饰

```
A futuristic holographic tech visualization showing interconnected nodes and data streams. Neon green (#00FF87) and cyan (#60EFFF) glowing lines connecting floating glass panels. Dark background (#0A0E27). Abstract representation of a technology ecosystem. Clean, modern, minimalist tech aesthetic. 4K resolution.
```

### 10.5 联系区域背景

```
A serene night sky with subtle aurora borealis effect in green and purple tones. Deep space navy background with a few bright stars. Soft gradient from dark blue (#0A0E27) at the top to slightly lighter (#1A1A40) at the bottom. Peaceful, professional, modern aesthetic. High resolution.
```

### 10.6 404 错误页面

```
A creative 404 error page illustration in a cosmic space theme. An astronaut floating in deep space surrounded by floating glass-morphism geometric shapes and aurora-colored light particles. The number "404" is displayed in large glowing neon green (#00FF87) text with a subtle glow effect. Dark navy background (#0A0E27). Playful yet professional, modern digital art style.
```

### 10.7 加载动画/骨架屏概念

```
A minimalist loading animation concept: three concentric glass-morphism rings rotating slowly in opposite directions. The rings have aurora gradient colors — green (#00FF87), cyan (#60EFFF), purple (#7B2FBE). Dark navy background (#0A0E27). Subtle particle effects around the rings. Clean, modern, tech aesthetic. Simple and elegant.
```

---

## 十一、开发 GPT 提示词

### 11.1 项目初始化提示词

```
你是一位精通 Next.js 15、React 19、TypeScript、Tailwind CSS 4、Three.js、GSAP 的高级前端开发专家。

请帮我初始化一个个人作品集网站项目，具体要求如下：

## 技术栈
- Next.js 15 (App Router) + React 19 + TypeScript 5.7
- Tailwind CSS 4
- React Three Fiber (@react-three/fiber ^8.17) + @react-three/drei (^9.114)
- GSAP ^3.12 + ScrollTrigger
- Framer Motion ^11.15
- MDX 内容管理 (next-mdx-remote + gray-matter)
- Lucide React 图标
- next-themes 主题切换

## 项目结构
请按照以下目录结构创建项目：

```
src/
  app/
    layout.tsx, page.tsx, loading.tsx, error.tsx, not-found.tsx
    globals.css, sitemap.ts, robots.ts
    projects/page.tsx, projects/[slug]/page.tsx
    about/page.tsx, contact/page.tsx
  components/
    ui/ (GlassCard, NeonButton, SectionHeading, TagBadge, ThemeToggle)
    layout/ (Navigation, Footer, PageTransition)
    sections/ (HeroSection, AboutSection, ProjectsSection, SkillsSection, ContactSection)
    animations/ (ScrollReveal, TextReveal, ParallaxSection, MagneticButton)
    three/ (HeroScene, ParticleField, FloatingGeometry)
  content/projects/ (MDX 文件)
  lib/ (mdx.ts, utils.ts)
  types/ (index.ts)
```

## 设计规范
- 配色：极光霓虹主题，深空背景 #0A0E27，极光绿 #00FF87，极光蓝 #60EFFF，极光紫 #7B2FBE
- 玻璃态效果：backdrop-filter: blur(12px) saturate(150%)，半透明背景 rgba(255,255,255,0.08)
- 字体：Space Grotesk（标题/正文）+ JetBrains Mono（代码/标签）
- 暗色模式默认，支持亮色切换
- 霓虹发光效果用于按钮和强调元素

## 渲染策略
- 默认 Server Components
- 3D/动画组件使用 "use client" + next/dynamic ssr:false
- 所有项目页面使用 SSG (generateStaticParams)

## next.config.ts 配置
- 启用 React Compiler
- 图片格式：AVIF + WebP
- optimizePackageImports: ['framer-motion', 'lucide-react', '@react-three/drei']

请从 `npx create-next-app@latest` 开始，逐步创建所有文件，确保每个组件都有完整的 TypeScript 类型定义和基础实现。
```

### 11.2 Hero Section 开发提示词

```
请为我的 Next.js 作品集网站开发 Hero Section 组件，要求：

## 组件结构
文件路径：src/components/sections/HeroSection.tsx

## 视觉要求
1. 全屏高度（100vh），深空背景 #0A0E27
2. 左侧文字区域：
   - 姓名（超大字号，渐变色文字 #00FF87 → #60EFFF → #7B2FBE）
   - 职位头衔（Space Grotesk 600，白色）
   - 一句话简介（灰色 #A0A0C0）
   - 两个 CTA 按钮：「查看作品」（霓虹渐变填充）+「联系我」（玻璃态描边）
   - 社交图标（GitHub, LinkedIn, Email）
3. 右侧 3D 场景区域：
   - 使用 React Three Fiber Canvas
   - 漂浮的二十面体（IcosahedronGeometry）+ 环面结（TorusKnotGeometry）
   - MeshDistortMaterial 材质，颜色 #00FF87，metalness 0.8，roughness 0.2
   - Float 组件实现悬浮动画
   - Stars 星空背景
   - 鼠标移动时几何体轻微跟随偏移

## 动画要求
1. GSAP 文字入场动画：姓名从下方淡入（y:80 → 0, opacity:0 → 1），duration 1.2s, ease power3.out
2. 职位和简介依次延迟入场（stagger 0.2s）
3. CTA 按钮最后入场
4. 3D 场景自动旋转（autoRotateSpeed: 0.5）

## 技术要求
- 使用 "use client" 指令
- 3D 场景通过 next/dynamic 懒加载（ssr: false）
- Canvas 配置：dpr [1, 1.5], performance min 0.5
- 响应式：移动端文字居中，3D 场景缩小或移至背景
- 使用 next/font 的 Space Grotesk 字体

## 代码质量
- 完整 TypeScript 类型
- 语义化 HTML
- 无障碍属性（aria-label）
- 性能优化（will-change, GPU 加速）
```

### 11.3 项目展示区开发提示词

```
请为我的 Next.js 作品集网站开发 Projects Section 组件，要求：

## 组件结构
- src/components/sections/ProjectsSection.tsx（主组件，Server Component）
- src/components/ui/GlassCard.tsx（玻璃态卡片）
- src/components/ui/TagBadge.tsx（技术栈标签）
- src/components/ui/NeonButton.tsx（霓虹按钮）

## 数据来源
从 src/content/projects/ 读取 MDX 文件，frontmatter 结构：
```typescript
interface Project {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  category: 'web-app' | 'mobile' | 'open-source' | 'experiment'
  thumbnail: string
  liveUrl?: string
  repoUrl?: string
  featured: boolean
}
```

## 视觉要求
1. Section 标题：「我的作品」，渐变色文字，左侧有霓虹绿装饰线
2. 分类筛选标签栏（全部/Web 应用/移动应用/开源工具/实验项目）
   - 选中状态：霓虹绿背景 + 发光效果
   - 未选中：玻璃态背景
   - 切换时平滑过渡动画
3. 项目卡片网格（CSS Grid, auto-fit, minmax(350px, 1fr)）：
   - featured 项目跨两列
   - 卡片：玻璃态背景 + 圆角 16px
   - 卡片内容：项目截图（顶部）+ 标题 + 描述 + 技术栈标签 + 链接按钮
   - 悬停效果：卡片上浮 8px + 边框发光 + 阴影增强
   - 3D 倾斜效果（鼠标位置映射 rotateX/Y，最大 ±10deg）

## 动画要求
1. GSAP ScrollTrigger：卡片滚动进入视口时依次淡入上移（stagger 0.15s）
2. Framer Motion：筛选切换时布局动画（layoutId）
3. CSS transition：卡片悬停效果 0.4s cubic-bezier(0.4, 0, 0.2, 1)

## 技术要求
- ProjectsSection 为 Server Component，通过 generateStaticParams 预生成
- 卡片 3D 倾斜效果使用 "use client" 子组件
- 图片使用 next/image，lazy loading
- 响应式：移动端单列，平板双列，桌面三列
- 筛选使用 URL searchParams（?category=web-app）实现，便于分享

## 代码质量
- 完整 TypeScript 类型
- 语义化 HTML（article 标签包裹每个卡片）
- 图片 alt 文本
- 键盘导航支持
```

### 11.4 玻璃态组件库开发提示词

```
请为我的 Next.js 作品集网站开发一套玻璃态 UI 组件库，要求：

## 组件列表

### 1. GlassCard (src/components/ui/GlassCard.tsx)
Props: children, className, hoverEffect?: boolean, glowColor?: string
- 基础样式：background rgba(255,255,255,0.08), backdrop-filter blur(12px) saturate(150%), border 1px solid rgba(255,255,255,0.12), border-radius 16px
- hoverEffect=true 时：悬停上浮 8px + 边框变 glowColor + 阴影增强
- 支持 className 扩展样式
- @supports 降级方案

### 2. NeonButton (src/components/ui/NeonButton.tsx)
Props: children, variant: 'filled' | 'outline' | 'ghost', href?: string, onClick?: () => void
- filled：渐变背景(#00FF87 → #60EFFF)，深色文字，霓虹发光 box-shadow
- outline：透明背景，霓虹绿描边，悬停填充
- ghost：透明背景，悬停时玻璃态背景
- 统一：border-radius 30px, padding 12px 32px, font-weight 600
- 悬停：scale(1.05) + 发光增强
- 支持 href 渲染为 Next.js Link

### 3. SectionHeading (src/components/ui/SectionHeading.tsx)
Props: title, subtitle?, align?: 'left' | 'center'
- 标题：渐变色文字（#00FF87 → #60EFFF → #7B2FBE），超大字号
- 左侧装饰线：2px 宽，40px 高，霓虹绿，发光效果
- 副标题：灰色文字，较小字号
- GSAP ScrollTrigger 入场动画

### 4. TagBadge (src/components/ui/TagBadge.tsx)
Props: label, color?: 'green' | 'cyan' | 'purple' | 'pink'
- 玻璃态背景 + 对应颜色边框
- 小圆角，padding 4px 12px
- 悬停时发光效果
- JetBrains Mono 字体

### 5. ThemeToggle (src/components/ui/ThemeToggle.tsx)
- 太阳/月亮图标切换
- 使用 next-themes
- 切换时平滑过渡动画
- 图标旋转动画

## 通用要求
- 所有组件使用 TypeScript，完整 Props 类型定义
- 使用 Tailwind CSS 类 + 少量自定义 CSS（玻璃态等复杂效果）
- 支持 className prop 合并（使用 cn() 工具函数或 clsx）
- 无障碍：正确使用语义化标签、aria 属性
- 响应式：所有组件适配移动端
```

### 11.5 MDX 内容管理开发提示词

```
请为我的 Next.js 作品集网站开发 MDX 内容管理系统，要求：

## 文件结构
- src/lib/mdx.ts（MDX 读取和解析工具函数）
- src/types/index.ts（TypeScript 类型定义）
- src/content/projects/（MDX 文件目录）

## 类型定义
```typescript
interface ProjectFrontmatter {
  title: string
  description: string
  date: string
  tags: string[]
  category: 'web-app' | 'mobile' | 'open-source' | 'experiment'
  thumbnail: string
  screenshots?: string[]
  liveUrl?: string
  repoUrl?: string
  featured?: boolean
}

interface Project {
  slug: string
  frontmatter: ProjectFrontmatter
  content: string
}
```

## mdx.ts 工具函数
1. getAllProjects(): Project[] — 获取所有项目，按日期降序排列
2. getProject(slug: string): Project — 获取单个项目
3. getFeaturedProjects(): Project[] — 获取精选项目
4. getProjectsByCategory(category: string): Project[] — 按分类筛选
5. getAllCategories(): string[] — 获取所有分类

## 技术要求
- 使用 gray-matter 解析 frontmatter
- 使用 fs/path 在构建时读取文件
- 完整的 TypeScript 类型推导
- 错误处理（文件不存在等）
- 路径使用 path.join(process.cwd(), 'src/content/projects')

## 使用示例
```typescript
// src/app/projects/page.tsx
import { getAllProjects } from '@/lib/mdx'

export default function ProjectsPage() {
  const projects = getAllProjects()
  return (
    <div>
      {projects.map(project => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}

// 静态生成
export function generateStaticParams() {
  return getAllProjects().map(p => ({ slug: p.slug }))
}
```

## MDX 文件示例
请创建两个示例 MDX 文件（一个 web-app，一个 open-source），包含完整的 frontmatter 和内容。
```

### 11.6 动画系统开发提示词

```
请为我的 Next.js 作品集网站开发动画系统，要求：

## 组件列表

### 1. ScrollReveal (src/components/animations/ScrollReveal.tsx)
Props: children, direction?: 'up' | 'down' | 'left' | 'right', delay?: number, duration?: number
- 使用 GSAP ScrollTrigger
- 元素进入视口时从指定方向淡入
- 支持 stagger 延迟
- 使用 gsap.context() 管理生命周期
- 清理函数 ctx.revert()

### 2. TextReveal (src/components/animations/TextReveal.tsx)
Props: children, as?: 'h1' | 'h2' | 'h3' | 'p', splitBy?: 'word' | 'char'
- 文字逐字/逐词入场动画
- 每个字符/单词独立包裹 span
- GSAP stagger 动画
- 支持自定义 HTML 标签

### 3. ParallaxSection (src/components/animations/ParallaxSection.tsx)
Props: children, speed?: number (0-1)
- 滚动视差效果
- speed 控制视差强度
- GSAP ScrollTrigger scrub 模式
- 性能优化（will-change: transform）

### 4. MagneticButton (src/components/animations/MagneticButton.tsx)
Props: children
- 鼠标靠近时按钮被"磁力吸引"
- 鼠标移开后弹性回弹
- 使用 Framer Motion spring 动画
- 移动端禁用此效果

### 5. PageTransition (src/components/layout/PageTransition.tsx)
Props: children
- 使用 Framer Motion AnimatePresence
- 页面切换淡入淡出 + 轻微位移
- duration 300ms, ease easeInOut
- mode="wait" 确保动画完成后再渲染新页面

## 通用要求
- 所有组件 "use client"
- 使用 @gsap/react 的 useGSAP hook（推荐）或 useEffect + gsap.context
- 性能优化：仅使用 transform 和 opacity 属性
- 支持 prefers-reduced-motion 媒体查询
- 完整 TypeScript 类型
```

---

## 十二、开发阶段规划

### 阶段一：基础搭建
1. 初始化 Next.js 15 项目
2. 配置 Tailwind CSS 4、TypeScript
3. 建立目录结构
4. 配置全局样式（CSS 变量、字体、暗色/亮色主题）
5. 实现 MDX 内容管理系统
6. 创建基础 UI 组件库（GlassCard、NeonButton 等）

### 阶段二：页面开发
1. 开发布局组件（Navigation、Footer、PageTransition）
2. 开发 Hero Section（含 3D 场景）
3. 开发 About Section
4. 开发 Projects Section（含筛选、卡片）
5. 开发 Skills Section
6. 开发 Contact Section
7. 开发项目详情页

### 阶段三：动效与 3D
1. 实现 GSAP ScrollTrigger 滚动动画
2. 实现页面过渡动画
3. 优化 Hero 3D 场景
4. 实现粒子背景
5. 实现卡片 3D 悬停效果
6. 实现磁性按钮等微交互

### 阶段四：优化与部署
1. 响应式适配（移动端/平板/桌面）
2. 性能优化（懒加载、包体积、图片优化）
3. SEO 优化（Metadata、OG 图片、Sitemap）
4. Vercel 部署配置
5. Lighthouse 测试与调优
6. 添加示例项目内容

---

## 十三、我的建议与意见

### 13.1 关于视觉风格
**建议采用「极光霓虹」而非「赛博朋克」风格**。理由：
- 极光色系更优雅、更持久，不容易审美疲劳
- 赛博朋克风格过于强烈，可能不适合所有类型的软件产品展示
- 极光配色在暗色背景下既炫酷又专业，兼顾年轻化与可信度

### 13.2 关于 3D 效果的克制使用
**建议 3D 效果集中在 Hero 区域和项目卡片悬停**，而非全站滥用。理由：
- 过多的 3D 效果会严重影响性能（尤其是移动端）
- 3D 效果应服务于内容展示，而非喧宾夺主
- 滚动动画（GSAP）比 3D 渲染更适合内容区域的入场效果

### 13.3 关于内容管理
**建议使用 MDX 而非 Headless CMS**。理由：
- 作为开发者，MDX 的工作流（写文件 → Git 提交 → 自动部署）最自然
- 零成本、零运维
- 完全掌控内容和渲染
- 如果未来需要可视化编辑，可以迁移到 Sanity（MDX 数据可程序化迁移）

### 13.4 关于渐进式开发
**建议先完成阶段一和阶段二的基础版本（不含 3D），上线后再逐步添加动效**。理由：
- 尽早获得可用的网站，开始展示产品
- 3D 和复杂动效可以迭代优化
- 先确保内容结构和 SEO 基础到位

### 13.5 关于性能优先
**建议设定严格的性能预算**：
- 首屏加载（LCP）< 2.5s
- 交互延迟（FID）< 100ms
- 累计布局偏移（CLS）< 0.1
- Lighthouse Performance > 90
- 3D 库懒加载，首屏 JS < 100KB

---

## 十四、验证步骤

1. **构建验证**：`npm run build` 无错误、无警告
2. **类型检查**：`npx tsc --noEmit` 无类型错误
3. **Lighthouse 测试**：Performance > 90, Accessibility > 90, Best Practices > 90, SEO > 90
4. **响应式测试**：Chrome DevTools 模拟 iPhone SE / iPad / Desktop 1920px
5. **3D 性能测试**：Chrome DevTools Performance 面板检查帧率 > 60fps
6. **SEO 验证**：检查 sitemap.xml、robots.txt、OG 图片、结构化数据
7. **无障碍测试**：键盘导航、屏幕阅读器、颜色对比度
8. **跨浏览器测试**：Chrome / Firefox / Safari / Edge
9. **Vercel 部署验证**：部署成功、自定义域名、HTTPS、边缘缓存
