# 机场控制台 · 视觉设计评审（typography / color / layout）

- 日期：2026-10-26
- 评审人：critic-visual（只读评审，未改动任何产品代码）
- 方法论：ui-taste `audit.md` + `operate.md`（dashboard/操作型产品）+ `polish.md`
- 覆盖范围：`public/styles/` 全部 18 个 CSS（tokens/base/layout/primitives + 14 个 pages/*.css）、16 个 HTML 入口、关键渲染 JS（`shell-template.js`、`overview-page.js`、`node-shell-terminal-view.js`、`routes-page.js`、`theme-bootstrap.js`）
- 未执行的检查：**未能实机渲染页面**（无头评审）。以下结论均来自源码可证事实；"字体未加载"由 HTML 无 link、无 @font-face、仓库无字体文件三重证据锁定。

---

## 整体判断与方向种子

它丑，但不是因为单页设计失败——几乎每一页单独看都"像模像样"。丑的根因是**这套界面没有系统，只有 16 次对同一种氛围的重新即兴**：

1. **氛围先于结构**。设计从"深色玻璃 + 网格 + 辉光 + 渐变"的氛围出发（tokens.css 的 body-bg/glow/surface 全家桶），而不是从"运维操作者要扫读节点状态、批量执行动作"的任务出发。每个容器都在发光悬浮，装饰信号互相抵消，真正需要突出的状态反而淹没在同样的青橙渐变里。这正是 operate.md 反对的 "decorative containers"。
2. **token 是装饰性注释，不是约束**。token 定义了却只有 3 次 radius 引用、101 次面板色硬编码、205 条浅色补丁——系统存在但没人穿。跨页漂移（V-7）与浅色穿帮（V-2）都是这个机制的直接产物。
3. **排版没有度量学**。32 个字号、27 个间距、16 个字距、px/rem 混用、半像素字号，且最关键的：声明的字体根本没加载（V-1）。所有为 IBM Plex 调的紧字距和小标签落在 Segoe/雅黑上，中文被 10px + 宽字距 + uppercase 三重摧残（V-8）。
4. **默认值选错**：一个深色优先设计的默认主题是浅色（V-2），用户首屏直接落在补丁最多、最弱的一面。

值得肯定的少数：`tabular-nums` 在数字场景覆盖到位（`layout.css:526/613`、`primitives.css:182`、`metrics.css:83/91/131`）；focus-visible 环与 reduced-motion 有全局处理（`base.css:54-71`）；表格密度本身适合运维场景。修复不是推倒重来，而是把"氛围层"剥掉、把 token 变成真约束、把 16 次即兴收敛成 1 次系统。

### 可选视觉方向种子（只描述性格，不写 CSS）

**A. 控制室仪表（Instrument Console）**——深色为默认与第一公民。实色不透明面板，描边清晰无阴影；排版以等宽数字为骨架（mono 承担所有数值/ID/时间），正文用单一 grotesque；强调色只留一个（琥珀），且只用于"可操作"而非装饰；状态色四语义严格分工；密度高但靠 4px 基线的间距节奏呼吸；删除全部网格/辉光/渐变。性格：冷静、可信、像飞行仪表而非营销页。

**B. 安静账本（Quiet Ledger）**——浅色为第一公民，纸感实色白卡 + 墨黑文字 + 发丝分隔线；分组靠留白与缩进，不靠边框卡片套娃；状态用"小实心点 + 词"而非彩色胶囊海；单一深蓝做链接与主操作；字号标度收敛到 6 档、中文标签正常字距。性格：像一份排版良好的运维台账，扫读零摩擦。

**C. 工程原生（Terminal-native Ops）**——诚实使用系统字体栈（放弃未加载的 Plex 幻想），结构外露：可见的列、规则线、等宽对齐；圆角收敛到近直角，零阴影零模糊；表格是主角，卡片只留给真正需要独立操作的对象；色彩几乎只服务状态。性格：粗粝、快、工具感，"为每天用八小时的人设计"。

---

## 发现清单（按用户影响排序）

### V-1 · 声明的字体从未被加载——整套排版在运行时不存在 · P0

**证据**
- `public/styles/base.css:18`：`font-family: "IBM Plex Sans", "Noto Sans SC", "PingFang SC", "Segoe UI", sans-serif`
- `public/styles/layout.css:525`、`terminal.css:398/410/474`、`access-users.css:260`：`"JetBrains Mono", "SFMono-Regular", monospace`
- 16 个 HTML 入口（如 `public/index.html:3-10`、`public/login.html:3-10`）无任何字体 `<link>`；全仓库无 `@font-face`；`public/` 下无任何 `.woff/.woff2/.ttf/.otf` 文件。

**影响**：设计按 IBM Plex + Noto Sans SC 的度量做字距/字号决策（大量 `-0.04em` 紧排、10px 小标签），实际渲染落到 Segoe UI + 微软雅黑 + Consolas。Plex 窄字身换成 Segoe 后，为 Plex 调的紧字距和半像素字号全部失配——"看起来糙"的第一根因。

**最小修正**：二选一，不要混用。a) 自托管 IBM Plex Sans（拉丁）+ Noto Sans SC（中文）+ JetBrains Mono 的 woff2 子集（无构建链也可放 `public/fonts/` + `@font-face`）；b) 承认现实，把 font-family 改为纯系统栈（`system-ui, "Segoe UI", "Microsoft YaHei"` + `Consolas, monospace`），并据此回调字距（去掉对 CJK 的负字距）。

### V-2 · 默认主题 light，但 light 是 205 条逐组件补丁——用户第一眼看到的是最弱的一面 · P0

**证据**
- `public/js/shared/theme-bootstrap.js:3`：`fallbackPreference = "light"`——首次访问者默认浅色。
- `public/styles/tokens.css:1-87`：`:root` 是深色；浅色靠 `tokens.css:89-173` 覆盖。
- 全样式共 **205 个** `html[data-theme="light"]` 选择器，散落在 14 个页面文件里逐组件打补丁（`overview.css:830-899`、`nodes.css:530-569`、`routes.css:561-632`、`terminal.css:554-593`）。
- 装饰层在浅色下反而更重：`tokens.css:126` `--body-glow-opacity: 0.75`（深色是 0.5，`tokens.css:40`）；`base.css:23-42` 的网格 + 辉光在浅色同样生效。
- 补丁漏网实例：`access-users.css:969` 浅色下把脚本错误块设成 `rgba(69, 10, 10, 0.92)` 深底；`tasks.css:183` 深色下硬编码 `background-color: #111a2c`，`tasks.css:541` 再补 `#ffffff`。

**影响**：任何新组件默认只写深色样式，浅色下就"穿帮"。浅色主题里卡片仍是半透明渐变叠层（`tokens.css:133-157`），白底上浮白卡 + 网格 + 辉光，对比与层次双输。

**最小修正**：把默认偏好改为 `dark`（与 `:root` 一致），或把 light 补丁收敛为"只改 token、不改组件"——组件一律消费 `--surface-*`/`--line`/`--text`，页面文件里的 `html[data-theme="light"] .xxx` 块应趋近于 0。

### V-3 · Token 系统名存实亡：token 值被复制成字面量散布全库 · P0

**证据**
- `rgba(19, 30, 51, …)`（即 `--panel-strong` 的色值）在页面 CSS 硬编码 **101 次**（`access-users.css` 40 次、`node-detail.css` 14 次、`login.css` 12 次、`overview.css` 11 次、`routes.css` 10 次…），`tokens.css` 内另有 19 次。
- `rgba(148, 163, 184, …)`（`--line` 家族）78 次；`rgba(56, 189, 248, …)`（`--cyan`）76 次。
- `--radius-md/lg/xl` 三个 token 全库仅被引用 **3 次**；实际出现 **16 种**不同 border-radius 值（8/9/10/11/12/13/14/16/18/20/22/24/28/30/3/999px）。
- 浅色补丁引入整套不在 token 里的 Tailwind 色：`#0369a1`（6 次）、`#92400e`（4 次）、`#0f172a`、`#64748b`、`#475569`、`#5eead4`、`#fdba74`、`#fecaca`…（`overview.css:874-899`、`access-users.css:400-418/579`、`node-detail.css:873-881`）。
- `tokens.css:175-262` 把整个浅色 token 块逐字复制进 `prefers-color-scheme` 媒体查询——双份维护，必然漂移。

**影响**：这是"跨页不一致"的机制性根因——改 token 不会改变任何东西，每个页面各自调透明度。

**最小修正**：补齐缺失语义 token 后做机械替换（`rgba(19,30,51,α)` → `var(--panel-strong)` 或 `color-mix`）；radius 收敛到 4 档（4/8/12/999）；删除 `tokens.css:175-262` 复制块——`theme-bootstrap.js:34` 本来就总会写 `data-theme`，媒体查询块实际冗余。

### V-4 · "AI slop" 装饰全家桶：网格、辉光、假红绿灯、无差别渐变玻璃 · P1

**证据**
- 全屏网格底纹：`base.css:23-33`（48px 网格 + mask）；登录页第二层：`login.css:8-14`（34px）；路由地图第三层：`routes.css:107-117`（38px）。
- 全屏双色辉光：`base.css:35-42` + `tokens.css:37-39`；`page-hero::after` 琥珀光斑 `layout.css:395-403`；`providers.css:54-56`、`releases.css:105-107`、`proxy-profiles.css:57-59` 每个 callout 再叠 `radial-gradient(circle at top right, …)`。
- 假 macOS 红绿灯：`layout.css:499-521` `.dots`（accent/yellow/green 三色圆点），出现在总览 console 头（`shell-template.js:163`）。
- 无差别渐变表面：`tokens.css:48-71` 的 `--surface-soft/control/field/popover/modal` 全是双层 linear-gradient 叠 rgba；进度条 `primitives.css:124` 与 `overview.css:871` 用 `linear-gradient(90deg, var(--cyan), var(--accent))` 青→橙渐变；`node-detail.css:53-59` hero 顶部 3px 彩虹渐变条；`node-detail.css:603-620` 推荐条目左侧渐变竖条。
- 玻璃模糊：`primitives.css:626/882/1057`、`node-detail.css:12`、`tasks.css:89`（`backdrop-filter: blur(10-18px)`）。
- 登录页营销填充：`login.html:42-53` 两张"统一入口/会话保护"卖点卡，与操作任务无关。

**影响**：这是"丑"的气质来源——每个容器都在发光、渐变、模糊，层级信号互相抵消；装饰密度与"单机运维控制台"的任务性格完全错位。

**最小修正**：删 `base.css:23-42` 两个伪元素层与 `page-hero::after`；`.dots` 删除；`--surface-*` 全部降为单一实色（token 名保留）；渐变进度条改单色 `var(--cyan)`；`backdrop-filter` 只保留 modal-backdrop 一处。

### V-5 · 字号无标度：32 个不同字号 + 半像素值 + px/rem 两套单位并存 · P1

**证据**
- 全库 `font-size` 去重后 **32 个值**：9/10/10.5/11/11.5/12/12.5/13/13.5/14/15/16/17/18/20/22/24/25/26/28/32/34px + clamp 两种 + 11 个 rem 值。
- 半像素字号：`11.5px` 18 次（`layout.css:535`、`overview.css:58/186`、`node-detail.css:193/308/362/371/480/557/667`…）、`12.5px` 10 次（`layout.css:60/236`、`node-detail.css:198/371`…）、`10.5px` 6 次、`13.5px` 2 次（`primitives.css:180`、`node-detail.css:401`）。
- 两套单位：主栈用 px，`metrics.css`（`0.82/0.84/0.95/0.76/0.72/0.86/0.74/0.78/0.68rem`）与 `tasks.css`（`0.82/1.02/0.8/0.84/0.76/0.82rem`）用 rem——同一屏两套标度并排。
- 层级倒挂：`primitives.css:928` 模态标题 28px > `primitives.css:148` 面板标题 17px > `layout.css:473` hero 副文案 12px < `primitives.css:180` 表格正文 13.5px——hero 的说明文字比表格还小。

**最小修正**：定义 7 档标度（如 11/12/13/15/18/22/28px + 一个 display 档）为 `--fs-*` token，全库替换；rem/px 二选一；hero 副文案至少 13px。

### V-6 · 间距无标度：27 个不同 spacing 值，卡片内边距逐页漂移 · P1

**证据**
- padding/gap/margin 去重后 **27 个 px 值**（1/2/3/4/5/6/7/8/9/10/11/12/13/14/15/16/18/20/22/24/26/28/30/32/34/36/48）。
- 同一 `.panel-body`：`primitives.css:136` 14px → `overview.css:139` 12px 13px → `nodes.css:200` 10px 12px → `styles/pages/tokens.css:10` 14px 15px → `access-users.css:748` 14px 16px → `layout.css:426` 18px。
- 同一 `.mini-card/.stage/.event`：`layout.css:594` 10px → `overview.css:209/224` 9px/8px。
- 第三层间距写在 JS 模板字符串里：`routes-page.js:999/1011`、`providers-page.js:726`、`terminal-page.js:358/417`、`provisioning-modals.js:377/381`、`platform-ssh-page.js:137/160/190` 的 `style="margin-top:12px/14px/18px"`。

**最小修正**：建 `--sp-1..--sp-6`（4/8/12/16/24/32）token；`.panel-body` 只定义一次；JS 内联 margin 全部换成已有工具类（如 `.stack` 的 gap）。

### V-7 · 同类组件跨页漂移：按钮/徽章/统计值/操作钮每页一套尺寸 · P1

**证据**
- `.stat-value`：`layout.css:610` 20px → `overview.css:148` 25px → `nodes.css:209` 18px。
- `.panel-title h3`：`primitives.css:148` 17px → `overview.css:181` 16px → `nodes.css:241` 15px → `layout.css:434` 18px。
- `.button` 高度：`layout.css:230` 36px → `overview.css:66` 33px → `nodes.css:22` 38px。
- `.badge`：`primitives.css:228` min-height 30px → `nodes.css:371` 26px（字号 12→10.5px）。
- `.table-action-primary/pill`：`primitives.css:395` 26px → `nodes.css:406` 30px，且 `nodes.css:413-418` 把 primary 背景又改成另一套硬编码渐变。
- `.chip`：`layout.css:207` min-height 32px → `node-detail.css:21` 28px → `overview.css:57` padding 4px 9px。
- 状态绿出现三种值：`--green #34d399`（`tokens.css:17`）、session 点 `#22c55e`（`layout.css:364`）、`--success-text #6ee7b7`（`tokens.css:83`）；蓝有 `--cyan #38bdf8`、`--blue #60a5fa`、`#0ea5e9`（`layout.css:377`）、`#7dd3fc`（`nodes.css:450`）四值。

**影响**：用户跨页扫读时同一语义长得不一样，"系统感"崩塌——这是"丑"的另一半：不是单页难看，是页页不同。

**最小修正**：组件基线只允许在 `primitives.css` 定义一处；页面文件仅允许改布局列数/显隐，禁止覆盖组件的 height/font/padding/color；状态色收敛为 success/warning/danger/info 四语义 token。

### V-8 · 微文本密度过高：9–10px 大写追踪标签成体系，中文场景不可读 · P1

**证据**
- 9px：`nodes.css:395`（`.compact-empty-tag/.compact-ip-tag`）。
- 10px + `letter-spacing 0.06-0.12em` + `text-transform: uppercase`：`layout.css:575`（bootstrap 步骤角标）、`nodes.css:94-98/130-135`（pill 标签）、`overview.css:219`（stage 正文 10px）、`nodes.css:106-109`（pill-note 10px）、`primitives.css:598-604`（`.mini-label/.stat-label` 10px 0.1em）。
- CJK 上 `text-transform: uppercase` 无效但 `letter-spacing` 有效：中文标签被拉成"疏 散 风"，`layout.css:81-87` 的 `.nav-label`（11px 0.12em）同理。
- 全库 letter-spacing **16 个不同值**（-0.06em 到 0.16em）。

**最小修正**：微文本下限 11px；对 CJK 标签去掉 uppercase+宽字距配方，改用 `font-weight: 600` + 正常字距；字距收敛到 3 档（-0.02 / 0 / 0.06em）。

### V-9 · 层级与首屏：eyebrow 重复标题、topbar 静态元信息同权重、卡片边界靠"几乎看不见的线" · P1

**证据**
- `shell-template.js:158-159`：`<span class="eyebrow">${meta.title}</span><h2>${meta.title}</h2>`——同一字符串渲染两遍（小号追踪 + 大号紧排）。
- `shell-template.js:55-71`：topbar 塞 4–5 个 chip（环境/控制面/注册令牌/纳管地址/SSH 密钥），全部同权重；其中"环境：本地控制面"是恒定值，无信息量。
- `layout.css:463-468`：hero `h2` `line-height: 1` + `-0.04em`——中文多行标题会互相咬字。
- `tokens.css:7`：`--line: rgba(148,163,184,0.13)`——深色下卡片描边近乎不可见，全靠 `--shadow-md`（`layout.css:126-131` 给所有 panel/hero/table 统一加阴影）悬浮；`operate.md` 原则"先用间距和分组，再加边框/卡片"在此完全反转：每个信息块都是浮起玻璃卡。
- `primitives.css:178` 表格 `vertical-align: top` 与 `:368` `.list-table` 的 `middle` 并存，同一表格体系两种基线。

**最小修正**：eyebrow 改为真正的 kicker（如"纳管"）或删除；topbar 只保留会话指示 + 主操作，静态 chip 移入页脚或详情；CJK 标题 `line-height ≥ 1.2`；深色下 `--line` 提到 0.18–0.22 或改实色描边 + 去阴影，用留白分组。

### V-10 · 状态色语义漂移：同一"警告"三种文字色，pill 家族各自发明 · P2

**证据**
- 警告黄文字：`--warning-text #fcd34d`（`tokens.css:84`）vs `overview.css:337` `#ffe2a5` vs `overview.css:547` `#fff0c4` vs `access-users.css:406` `#fcd34d` 配 `rgba(251,191,36,0.1)` 背景（绕过 `--yellow-soft`）。
- 信息蓝：`overview.css:342` `#bfe9ff`、`overview.css:537` `#c8ebff`、`access-users.css:412` `#7dd3fc`——三个不在 token 里的蓝。
- relay/direct 语义色在 `access-users.css:397-419` 用 teal `#5eead4` + amber 组合，与全局 `--accent` 琥珀（`tokens.css:13`）撞语义：琥珀既当品牌强调又当警告又当 relay。
- `--accent`（琥珀 #f0b35c）与 `--yellow`（#fbbf24）本身在深色下几乎同色（`tokens.css:13/19`），状态与强调无法区分。

**最小修正**：状态只用 success/warning/danger/info 四 token；`--accent` 退出状态语义（只留品牌/导航）；teal 若要保留就升格为正式 token。

### V-11 · 终端与图表是第二套未纳管的色彩系统 · P2

**证据**
- `node-shell-terminal-view.js:86-98`：xterm 主题整段硬编码（`#07111a`、`#5fd5d2`、`#ff6b7a`…），青色 `#5fd5d2` 与 app 的 `--cyan #38bdf8` 不同族。
- `routes-page.js:137-190`：地图色从 CSS 变量取但 fallback 又复制一份 hex；`mapAreaColor #071321` 不在 token 内。
- `overview-page.js:239`：`background:${item.tone}` 把 `var(--green)` 等以字符串注入内联样式——可用但绕开了组件层。

**最小修正**：终端主题色从同一 token 读取（`getComputedStyle` 已具备，见 `routes-page.js:137` 的用法）；图表 fallback 删除或改为读取失败时报错。

### V-12 · 圆角/形态语言失控 · P2

**证据**
- 16 种 radius（见 V-3）；`table-shell` 用 `--radius-xl` 20px（`primitives.css:161`）而外层 `.panel` 用 `--radius-lg` 16px（`layout.css:128`）——卡中卡圆角不嵌套；`.empty` 18px（`primitives.css:322`）；`route-map-canvas-wrap` 30px（`routes.css:95`）；`login-card` 28px（`login.css:36`）；`share-target-section` 22px（`access-users.css:599`）。
- 阴影只有两档但被无差别使用：`layout.css:126-131` 给 panel/hero/table 一律 `--shadow-md`，`page-hero` 又升 `--shadow-lg`（`layout.css:392`），`nodes.css:417` 再把 table-action 的阴影关掉——同一元素三种阴影策略。

**最小修正**：radius 四档 token 化（4/8/12/999）；嵌套容器内层用 `外层radius - padding` 或直接 0；阴影只给浮层（popover/modal），普通卡片用描边。

### V-13 · 杂项 slop 信号 · P2

- `layout.css:294-304`：`.button.primary:visited`——`:visited` 对 `<button>` 无效，暴露复制粘贴来源（`.table-action-*` 是 `<a>` 才需要）。
- `layout.css:306-312`：`.button:disabled { opacity: 1; }`——先清 opacity 再逐变体重写禁用态，说明禁用态是补丁摞补丁。
- `shell-template.js:116` / `login.html:66`：主题切换用裸字符 `☀`，与品牌 SVG 图标语言不一致；`login.html:51` 正文里出现未渲染的 markdown 反引号 `` `next` ``。
- `login.css:231-235`：`.login-panel-foot` 两列网格只放一个条目（`login.html:130-135`），半格空置。
- `primitives.css:443-461`：`.country-*` 组件（32px 大数字、featured 卡辉光 `:795-800`）与 overview 页自己的 `.country-list-*`（`overview.css:670-730`）是两套并行的国家卡——同语义双组件。
- `nodes.css:28-30`、`shell.css:1-3`：多页直接 `display: none` 杀掉 page-hero——hero 组件对一半页面是死重。
- 抽查补充（tasks-page.js:560/657/677、nodes-page.js:259）：每个 panel 的 h3 下都挂一段解说式副文案（"把当前任务的上下文和处置入口收在一侧"…），12px muted 小字在每块卡片重复出现，形成"到处都在小声解释"的视觉噪声；组件类本身跨页复用一致（`.panel/.empty/.button ghost`），漂移确实只发生在 CSS 覆盖层。

---

## 备注

- 本报告为草稿版：核心结论（V-1..V-9）证据已闭合；V-10..V-13 若后续实机渲染发现出入，将在同一文件修订。
- 严格只读：未修改任何产品代码/样式文件。
