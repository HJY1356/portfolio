# BRIEF · 任务书

> 来源：课程作业要求（第 17–18 周课堂汇报作品展示）

---

## 一、题目

设计并制作自己的个人网站。

## 二、内容

个人简历 + 作品集。

## 三、工具

- 模型：deepseek v4.1 flash
- Agent：workbuddy / 豆包工作 / codex / ds harness
- 其他：node.js + three.js + React / Vue

> 本实现选用轻量的原生 HTML / CSS / JavaScript，动效由 Canvas 实现，等价满足「交互 / 动效」要求，且无需构建、可手动修改。工具选择属实现路径差异，不影响交付目标。

## 四、数据

- 简历信息：`info.md`（照片展示已按要求删除）
- 4 次 assignment / 4 个代表作：见 `works` 数组与 `index01`–`index04`

## 五、项目文档

说明书 Readme.md / 任务书 Brief.md / 产品需求文档 PRD.md / 项目计划 Plan.md / 设计规范 Design.md / 技能 Skills.md / Agent 行为准则 Agent.md / 交接说明 Handoff.md —— 本目录齐备。

## 六、部署

GitHub Pages / Cloudflare Pages。

## 七、网站结构

```
assignment5/
├── index.html              # 首页
│   ├── index01.html        # 二级页面
│   ├── index02.html        # 二级页面
│   ├── index03.html        # 二级页面
│   └── index04.html        # 二级页面
├── images/
├── other/
├── readme.md
├── plan.md
├── design.md
├── agent.md
└── handoff.md
```

## 八、注意事项与验收

| 要求 | 落实情况 |
|---|---|
| 一人一题（站） | 单人站点，内容为本人简历与作品 |
| 交互 / 动效 | 粒子背景、滚动揭示、技能条动画、卡片 hover、平滑锚点 |
| 内容审核 / 合规 | 无侵权素材、无敏感内容、无外链追踪 |
| 17–18 周课堂汇报展示 | 静态站点，任意浏览器 F 11 或全屏即可演示 |

## 九、提交地址

https://nwu-newmedia-2026.pages.dev/ （班级展示站点）
