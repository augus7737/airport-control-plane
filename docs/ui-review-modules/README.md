# 逐模块 UI 会审流水线（2026-10-29 启动）

方式：每个模块 = 三方只读取证会审（视觉 critic-visual / 动效 critic-motion / 架构 critic-ia）
→ lead 汇总实施 → 几何实测+测试基线 → 提交部署 → 用户逐模块验收。
每模块报告三份 + lead 的修复记录，命名 `NN-<module>-{visual,motion,ia,fixed}.md`。

| # | 模块 | 页面 | 状态 |
|---|------|------|------|
| 0a | 运维终端 | /terminal.html | ✅ 已修（5936535） |
| 0b | 节点终端 | /shell.html | ✅ 已修（040c7f9，三方会审） |
| 0c | 全局基线 | base/tokens/顶栏毛玻璃 | ✅ 前轮已修（8016016 等） |
| 1 | 总览 | /overview.html | 🚧 二轮「驾驶舱」会审实施完成，待用户验收（一轮 7a15122） |
| 2 | 节点列表 | /nodes.html | ⏳ |
| 3 | 节点详情 | /node.html?id=… | ⏳ |
| 4 | 线路路由 | /routes.html | ⏳ |
| 5 | 指标 | /metrics.html | ⏳ |
| 6 | 任务 | /tasks.html | ⏳ |
| 7 | 令牌 | /tokens.html | ⏳ |
| 8 | 访问用户 | /access-users.html | ⏳ |
| 9 | Providers | /providers.html | ⏳ |
| 10 | 代理配置 | /proxy-profiles.html | ⏳ |
| 11 | 发布 | /releases.html | ⏳ |
| 12 | 设置（新页） | /settings.html | ⏳（6367bcc 新增，未经会审） |
| 13 | 登录 | /login.html | ⏳ |

跨模块挂账（上轮遗留，修到相关模块时顺带处理或全局处理）：
- F1 每页全量挂载弹窗模板（懒挂载重构）
- F4 行菜单三套方言统一
- F5 页面标题/动作双处重复（titlebar vs 页头）
- F6 侧栏「控制面 在线」为静态装饰，无真实数据源
