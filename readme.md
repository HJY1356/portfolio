# README · 个人简历 + 作品集网站

> Assignment5（1）· 新媒体交互设计 · 2026

---

## 一、这是什么

一个纯静态的个人展示网站：首页是个人简历，四个二级页面是作品详情；每份作品都能一键打开对应的**原作业网页**（已打包在 `works/` 目录）。
不需要安装任何环境，双击 `index.html` 就能打开，离线也能看。

**线上地址（GitHub Pages）**：https://hjy1356.github.io/portfolio/
仓库：`https://github.com/HJY1356/portfolio`（公开）。原作业网页入口如 `https://hjy1356.github.io/portfolio/works/a1/index.html`。

## 二、目录结构

```
Assignment5（1）/
├── index.html          # 首页：简历 + 作品入口
├── index01.html        # 二级页面：作品 01
├── index02.html        # 二级页面：作品 02
├── index03.html        # 二级页面：作品 03
├── index04.html        # 二级页面：作品 04
├── images/             # 图片：作品封面（照片展示已按要求删除）
│   └── work-assignment1*.png
├── other/              # 样式、脚本、全站数据
│   ├── data.js         # ★ 全站内容都在这里，改这一个文件即可
│   ├── style.css       # 主站样式
│   └── main.js         # 主站交互逻辑
├── works/              # ★ 各作业原网页打包（可点「打开原作业网页」直接访问）
│   ├── a1/             # 作业01 红楼梦完整站点（含 css/images/mp4）
│   ├── a3/             # 作业03 传播学互动实验室（单文件）
│   └── a4/             # 作业04 媒体如何建构真相（单文件）
├── info.md             # 简历信息备份（纯文本）
├── brief.md            # 任务书
├── prd.md              # 产品需求文档
├── plan.md             # 项目计划
├── design.md           # 设计规范
├── skills.md           # 技能清单
├── agent.md            # Agent 行为准则
└── handoff.md          # 交接说明
```

## 三、我要改内容，改哪里

**只改 `other/data.js`，刷新网页即可。** 常见改动：

| 想改什么 | 改哪里 |
|---|---|
| 姓名、学号、标语、简介 | `profile` 对象 |
| 技能条、时间线 | `skills` / `timeline` 数组 |
| 统计数字条 | `stats` 数组（当前默认关闭，开关在 `settings.showStats`） |
| 作品标题、简介、标签、封面 | `works` 数组对应那一项 |
| 原作业网页访问入口 | `works[x].siteUrl` / `siteLabel`（指向 `works/` 内对应网页） |
| 外链作品（作业二博客） | `works[x].externalUrl` / `externalLabel`，并设 `external: true` |
| 作品详情页正文 | `works[x].detail` 里的段落 |
| 邮箱、联系方式 | `profile.email`、`contact` |
| 开关互动功能 | `settings` 对象（主题切换/打字机/筛选/统计/进度条/返回顶部） |
| 整站配色 | `settings.themeColor`（green/blue/red/purple/orange），或 `style.css` 的 `:root` |

> 改文字时保留引号和逗号；不会写 JS 也没关系，照着原格式替换引号里的内容就行。

**互动功能清单**：深浅主题切换（记忆选择）、打字机标语、作品分类筛选、技能卡点按展开、滚动揭示、数字滚动（当前关闭）、阅读进度条、复制邮箱、返回顶部、粒子背景随鼠标扰动。均可在 `settings` 里单独开关。

**照片展示**：已按需求删除（`settings.showPhoto: false`），关于我区域改为纯文字 + 可展开技能卡。

## 四、本地预览

- 方式一：直接双击 `index.html`。
- 方式二（推荐，接近线上效果）：在本目录打开终端运行
  `python -m http.server 8000`，浏览器访问 `http://localhost:8000`。

## 五、部署

详见 `handoff.md`。支持 GitHub Pages 与 Cloudflare Pages，零构建。

## 六、合规说明

- 全部图片为课程作业素材与自绘占位图，无第三方版权图片。
- 文案为原创，未引用未授权内容。
- 无外链脚本、无用户数据收集，离线可用。
