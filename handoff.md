# HANDOFF · 交接说明

> 把这套文件交给你（或下一位维护者）时，看这一份就够。

---

## 一、交接了什么

一个可直接运行的静态作品集网站：1 个首页 + 4 个作品详情页 + 图片素材 + 8 份项目文档。全部位于 `Assignment5（1）/`。

## 二、日常怎么维护（重点）

**改内容 → 只动 `other/data.js`**

| 场景 | 操作 |
|---|---|
| 换姓名/简介/学号 | 改 `profile` 里对应引号内的文字 |
| 换邮箱 | 改 `profile.email` |
| 加/改作品 | 改 `works` 数组里对应那一项的文字；编号 `id` 与页面 `index0N.html` 对应 |
| 外链作品（作业二） | 设 `works[x].external: true`，填 `externalUrl` 与 `externalLabel` |
| 改作品详情正文 | 改 `works[x].detail` 里的 `background/goal/process/result/reflection` |
| 开关互动功能 | 改 `settings`（主题切换/打字机/筛选/统计/进度条/返回顶部） |
| 改颜色 | 改 `settings.themeColor`，或 `style.css` 顶部 `:root` 的变量 |

改完刷新浏览器即可，**无需重新构建**。

> 语法提醒：只替换引号里面的字，保留引号 `"`、冒号 `:`、逗号 `,` 和大括号 `{}`。

## 三、本地预览

```
# 方式一
双击 index.html

# 方式二（推荐）
cd 到本目录
python -m http.server 8000
浏览器打开 http://localhost:8000
```

## 四、部署步骤

### GitHub Pages

1. 新建仓库（如 `portfolio`），把本目录所有文件上传。
2. 仓库 Settings → Pages → Source 选 `main` 分支 / `root` → Save。
3. 得到 `https://<用户名>.github.io/portfolio/`。
4. 全部用相对路径，子目录部署无需改配置。

### Cloudflare Pages

1. dashboard → Workers & Pages → Create → Pages → Upload assets。
2. 拖拽整个 `Assignment5（1）` 文件夹上传（入口是 `index.html`）。
3. 部署完成后得到 `https://xxx.pages.dev`。
4. 自定义域名：Settings → Custom domains 添加即可。

> 提交到班级展示站点 `https://nwu-newmedia-2026.pages.dev/` 时，按老师给的具体路径上传。

## 五、上线前自检清单

- [ ] 首页与 4 个二级页面都能打开，返回链接正常。
- [ ] 主题切换、作品筛选、技能展开、复制邮箱、返回顶部均可用。
- [ ] 改 `data.js` 里的姓名，首页与详情页同步变化。
- [ ] 手机宽度（375px）下无横向滚动，菜单可展开。
- [x] 邮箱为 82649233@qq.com（`profile.email`）。
- [ ] 作业二外链 `https://hjy1356.github.io/posts/` 能打开。
- [ ] 无侵权图片、无敏感内容、无外链脚本。
- [ ] 部署链接拿到后回填到 `plan.md`。

## 六、已知限制

- 02/03/04 号作品封面为渐变占位（无截图素材）。
- 这两项属于「等用户补料」，不影响站点运行与演示。
