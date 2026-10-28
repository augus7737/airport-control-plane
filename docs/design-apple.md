# 机场控制台 · Apple 风格设计规范（design-apple.md）

- 状态：**生效中**（用户指令："用 apple-ui 这个开发试试，而且动画特效都没有"）
- 方向：Apple 设计语言（HIG + apple.com 质感），**深色与浅色都是第一公民**，全部走 token，禁止逐组件主题补丁
- 架构红线不变：无构建链、无框架、不 SPA 化；`package.json` 依赖仍只有 `qrcode`

## 1. 排版

- 字体栈（诚实：只用系统里真实存在的）：
  - 正文/标题：`-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI Variable Display", "Segoe UI", system-ui, "PingFang SC", "Microsoft YaHei", sans-serif`
  - 数字/ID/代码：`"SF Mono", "Cascadia Code", "JetBrains Mono", Consolas, monospace`（终端/表格数值一律 mono）
- 字号标度（7 档，token `--fs-*`）：12 / 13 / 15 / 17 / 22 / 28 / 34px；禁止半像素、禁止 <12px、禁止 px/rem 混用（全用 px）
- 字距：display（≥22px）`-0.02em`；正文 `0`；**中文标签一律不 uppercase、不宽字距**；微标签用 `font-weight:600` + 12px 表达层级
- 字重：400 正文 / 600 强调与标签 / 700 标题；数字 `font-variant-numeric: tabular-nums`

## 2. 色彩（Apple system palette，token 化）

深色（`:root` 默认）：
- 背景分层：`--bg #1C1C1E`（底）→ `--surface #2C2C2E`（卡片）→ `--surface-raised #3A3A3C`（浮层/输入）
- 文字：`--text #FFFFFF`（primary，Apple 用 `rgba(255,255,255,0.92)` 更准）→ `--text-secondary rgba(235,235,245,0.62)` → `--text-tertiary 0.35`
- 分隔线：`rgba(84,84,88,0.55)`
- 强调（只用于可操作/选中）：systemBlue `#0A84FF`
- 状态四语义：green `#30D158` / yellow `#FFD60A`（警示文字用 `#FF9F0A` 橙）/ red `#FF453A` / blue `#0A84FF`；状态底色 = 同色 12-18% alpha
- 灰阶（徽章/禁用/骨架）：systemGray `#8E8E93`、gray2 `#636366`、gray3 `#48484A`、gray4 `#3A3A3C`

浅色（`[data-theme="light"]` 只改 token）：
- 背景：`#F5F5F7`（页面）→ `#FFFFFF`（卡片）→ `#FFFFFF`（输入，配发丝线）
- 文字：`#1D1D1F` → `#6E6E73` → `#86868B`
- 强调：`#007AFF`；状态：`#34C759 / #FF9F0A / #FF3B30 / #007AFF`
- 分隔线：`rgba(60,60,67,0.18)`

纪律：组件 CSS 里除 token 定义层外**零硬编码色值**（scanPurity 门禁）；页面文件里 `html[data-theme=…]` 补丁块**全部删除**，主题差异只存在于 tokens.css。

## 3. 材质（Apple 的毛玻璃，克制使用）

- 允许 blur 的只有 4 处：侧栏、topbar、模态 backdrop、浮层（hover 面板/菜单/toast）
- 配方：`backdrop-filter: saturate(180%) blur(20px)` + 半透明 surface 色
- 卡片/表格/输入**不 blur**，用实色 + 发丝线/柔和阴影
- 删除现有装饰：全屏网格、双色辉光、假红绿灯 `.dots`、无差别渐变

## 4. 圆角 / 间距 / 阴影

- 圆角 4 档：`--r-sm 8px`（输入/小件）、`--r-md 12px`（按钮/徽章容器）、`--r-lg 18px`（卡片/面板）、`--r-pill 999px`（chip/开关）
- 间距 4px 基线 7 档：`--sp-1 4 / --sp-2 8 / --sp-3 12 / --sp-4 16 / --sp-5 24 / --sp-6 32 / --sp-7 48`；`.panel-body` 全站统一 `--sp-5`
- 阴影 3 档（浅色为主，深色用描边替代）：
  - `--shadow-sm 0 1px 3px rgba(0,0,0,0.06)`（静态卡片）
  - `--shadow-md 0 4px 16px rgba(0,0,0,0.10)`（hover 抬升后）
  - `--shadow-lg 0 16px 48px rgba(0,0,0,0.18)`（模态/浮层）
  - 深色主题下卡片以 `1px solid rgba(84,84,88,0.4)` 描边为主，阴影极轻

## 5. 动效（用户核心诉求：要有"特效感"但守 Apple 纪律）

Motion token（全部进 tokens.css）：
- 时长：`--t-fast 150ms / --t-base 250ms / --t-slow 400ms / --t-page 500ms`
- 曲线：`--ease-apple cubic-bezier(0.25,0.1,0.25,1)`（标准）、`--ease-spring cubic-bezier(0.34,1.56,0.64,1)`（入场/按压回弹）、`--ease-out cubic-bezier(0,0,0.2,1)`（decel）、`--ease-in cubic-bezier(0.4,0,1,1)`（退场）

组件规则（必须全部实现）：
1. **按压反馈**：所有 `.button`/`.nav-item`/可点行 `:active { transform: scale(0.96) }` + `transition: transform var(--t-fast) var(--ease-spring)`
2. **hover 抬升**：卡片/统计卡 `translateY(-2px)` + 阴影升档，250ms ease-apple；表格行只变底色 150ms
3. **交错入场**：首帧渲染时 section/卡片按 40ms 阶梯 fade+rise（`--t-slow`）；**必须首帧门控**（`#page-content:not([data-rendered])` 才播放，重渲染不重放——motion.md M1）
4. **模态弹簧**：面板 `scale(0.92→1)` + 淡入 350ms spring；backdrop blur+暗 250ms；关闭走 `--ease-in` 200ms
5. **页面转场**：16 个 HTML 加 `<meta name="view-transition" content="same-origin">`，`::view-transition` 定制 crossfade+轻微纵移；不支持的浏览器无感回退
6. **toast**：右上滑入（spring）/ 3s 后右上滑出；成功/信息/警告/错误四语义色
7. **骨架屏**：加载占位 shimmer（1.2s linear 无限，reduced-motion 下静止）
8. **展开/收起**：`grid-template-rows: 0fr→1fr` 过渡（发布逐节点、详情栏）
9. **输入聚焦**：边框 150ms + 3px 蓝色 focus ring（`rgba(10,132,255,0.25)`）
10. 全部动画只碰 `transform/opacity`（行展开的 grid-rows 例外）；`prefers-reduced-motion` 全局 kill switch 保留（base.css 已有）

## 6. 组件规格

- 按钮：primary=systemBlue 实底白字 `--r-md`；secondary=`--surface-raised` 实底；ghost=透明+描边；高 36（quiet 30）；禁用 opacity 0.4
- 输入/选择：`--surface-raised` 实底、`--r-sm`、高 40、发丝线、focus ring
- 卡片/面板：`--r-lg`、实色 surface、浅色阴影 sm / 深色描边
- 徽章/状态：小实心点 + 词（12px 600），底色=语义 15% alpha；不用渐变
- 侧栏：frosted、分组标签 12px 600 secondary、选中项=圆角药丸底 `rgba(10,132,255,0.16)` + 蓝字，**带 SF 风格 SVG 图标**（stroke 1.7 圆角线帽）
- 表格：容器 `--r-lg` 圆角裁切、行 hover 底色、mono 数字列

## 7. 验收（每阶段跑）

- `node --check` 全树 + `node --test` 全绿（UI 改版不动 API，route-table 矩阵不变）
- scanPurity：token 层外字面量色值 = 0；`html[data-theme` 页面补丁 = 0
- 手动：搜索输入→停顿不重淡入；按压有回弹；卡片 hover 抬升；模态弹簧；toast 滑入滑出；主题切换无穿帮；reduced-motion 全灭
