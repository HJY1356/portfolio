/* ============================================================
 * SITE_DATA —— 全站唯一内容源
 * ------------------------------------------------------------
 * 【怎么改】只改这个文件，刷新网页即可看到变化，无需重新构建。
 *  · 引号里的文字随便换，但别删掉引号、逗号、花括号
 *  · 数组 [ ... ] 里每一项用 {} 包住，项与项之间用英文逗号隔开
 *  · 想加/减作品：在 works 数组里复制或删掉一整块 {...}
 *  · 想换主题色：改下面 settings.themeColor，或 style.css 的 :root
 * ============================================================ */
const SITE_DATA = {

  /* ---------- 0. 全站开关（灵活配置区） ---------- */
  settings: {
    themeColor: "green",          // 主题预设：green / blue / red / purple / orange
    allowThemeSwitch: true,       // 是否允许访客切换浅色/深色主题
    showPhoto: false,             // 是否展示个人照片：false=不展示（已按要求关闭）
    typing: true,                 // 标语是否打字机效果
    showProgress: true,           // 是否显示顶部阅读进度条
    showFilter: true,             // 是否显示作品筛选器
    showStats: false,              // 是否显示统计数字条
    showBackTop: true             // 是否显示返回顶部按钮
  },

  /* ---------- 1. 个人基本信息 ---------- */
  profile: {
    name: "何静怡",
    englishName: "Jingyi He",
    studentId: "2025106004",
    major: "新闻传播学 · 新媒体交互设计",
    tagline: "在叙事与界面之间，寻找设计的温度。",
    intro: [
      "你好，我是何静怡，一名正在学习新媒体交互设计的新闻传播学学生。",
      "我关心的不是把页面做得多炫，而是让人在点击与滑动之间，真的接收到信息、产生一点感受。",
      "这几年我做过古典文学的网页解读、个人博客的静态化搭建、传播学知识互动实验，也拆过悬疑叙事里的媒介建构。下面四件作品，是我交出的阶段性回答。"
    ],
    email: "82649233@qq.com",
    location: "陕西 · 西安",
    status: "本科学习中",
    years: "2025 — 至今"
  },

  /* ---------- 2. 技能（可点按展开说明） ---------- */
  skills: [
    { name: "交互设计", level: 85, note: "信息架构 / 用户路径 / 任务流程" },
    { name: "前端实现", level: 70, note: "HTML / CSS / JavaScript / 静态站" },
    { name: "视觉表达", level: 80, note: "版式 / 色彩 / 动效 / 状态对比" },
    { name: "内容叙事", level: 90, note: "文案 / 故事线 / 传播框架" },
    { name: "工具链", level: 75, note: "Hugo / Figma / Obsidian / AI 协作" }
  ],

  /* ---------- 3. 一句话亮点（统计数字条） ---------- */
  stats: [
    { num: 4,  suffix: "件", label: "代表作品" },
    { num: 5,  suffix: "项", label: "核心技能" },
    { num: 1,  suffix: "个", label: "文件改全站" },
    { num: 0,  suffix: "依赖", label: "离线可用" }
  ],

  /* ---------- 4. 经历时间线 ---------- */
  timeline: [
    { year: "2026", title: "个人网站 · 作品集上线", desc: "把四年的课程作业整理成可手改的静态作品集，部署到公开站点。" },
    { year: "2025", title: "媒体如何建构真相", desc: "以新闻传播视角拆解悬疑叙事，产出可编辑 PPTX + 网页演示 + PDF。" },
    { year: "2025", title: "传播学互动实验室", desc: "用 Vibe Coding 方式做传播学知识的可交互讲解页面。" },
    { year: "2025", title: "个人博客 · 静态化搭建", desc: "用 Hugo + PaperMod + GitHub Pages 搭建长期可迁移的内容站。" }
  ],

  /* ---------- 5. 作品列表（对应 index01 ~ index04） ----------
   * id 与页面文件名对应：id "02" -> index02.html
   * external 为 true 时，卡片显示「访问外部站点」按钮
   */
  works: [
    {
      id: "01",
      number: "01",
      category: "内容叙事 / 网页设计",
      title: "红楼梦 · 名著互动解读",
      subtitle: "把一部古典长篇，拆成可探索的网页叙事",
      year: "2025",
      tags: ["HTML", "CSS", "滚动动效", "音视频"],
      cover: "images/work-assignment1.png",
      color: "#8E5A5A",
      summary: "第一份网页作业。以《红楼梦》为内容内核，用 banner、人物卡、研读场景和背景音乐/视频，做了一次「图文 + 声画」的综合表达尝试。",
      link: "index01.html",
      siteUrl: "works/a1/index.html",   // 原作业网页（本地打包，可离线/线上直接打开）
      siteLabel: "打开原作业网页",
      external: false,
      detail: {
        background: "《红楼梦》信息密度高、人物关系复杂，线性文字很难让人快速建立印象。作业希望借网页的多媒体与交互能力，把「读」变成「逛」。",
        goal: "让陌生读者在三分钟内抓住主要人物与情绪基调，同时保留原著的审美气质，而不是做成一页信息堆砌。",
        process: [
          { label: "信息分层", text: "把内容切成 banner、人物、研读、影像四段，每段一个视觉重心，降低同时处理的信息量。" },
          { label: "声画配合", text: "加入背景音乐与两段视频，用声音定调、用画面补充文字以外的氛围。" },
          { label: "风格统一", text: "选择低饱和的古典色板，配衬线标题，让整页气质贴近原著。" }
        ],
        result: "完成了第一份可滚动、可播放、可跳转的综合网页，也第一次体会到「动效服务内容」而不是「动效炫技」的差别。",
        reflection: "现在回头看，信息层级还可以更克制；但正是这份作业让我确认：自己更想做有叙事感的界面。"
      }
    },
    {
      id: "02",
      number: "02",
      category: "博客搭建 / 内容工程",
      title: "个人博客 · Hugo 静态化搭建",
      subtitle: "用 Markdown 写作、用 GitHub Pages 发布，做一座长期可迁移的内容站",
      year: "2025",
      tags: ["Hugo", "PaperMod", "GitHub Pages", "Obsidian"],
      cover: "",
      color: "#4A7C8C",
      summary: "作业二：从零搭一个属于自己的博客。内容用纯 Markdown 写在 Obsidian 里，用 Hugo + PaperMod 生成静态页面，再发布到 GitHub Pages。站点已上线，可点进外部链接查看真实效果。",
      link: "index02.html",
      external: true,
      externalUrl: "https://hjy1356.github.io/posts/",
      externalLabel: "访问线上博客",
      detail: {
        background: "笔记散落在本地文件夹和各类笔记软件里，既不好检索，也不方便长期保存和迁移。作业二要解决的问题是：怎样让写过的东西真正「留下来、能带走、能公开」。",
        goal: "搭一个零运维、纯文本、可迁移的内容站：写作在本地完成，发布走一条固定流程，内容五年后还能原样搬走。",
        process: [
          { label: "选型", text: "对比动态博客与静态站后，选 Hugo + PaperMod：生成快、主题干净、无数据库，天生适合长期归档。" },
          { label: "内容流", text: "文章先在 Obsidian 本地库写成 Markdown，打磨后再发布到站点，本地与线上各司其职。" },
          { label: "发布", text: "用 GitHub Pages 托管静态文件，改完 Markdown 推送即更新，不需要买服务器。" },
          { label: "结构", text: "站点分文章、短记、作品、关于四个板块，把「长文 / 碎片 / 成果 / 自我介绍」分开承载。" }
        ],
        result: "站点已上线：文章、短记、作品、关于四个导航可用，测试文章已发布。这条「本地写作 → 静态生成 → 线上发布」的路径后来被沉淀成可复用方法。",
        reflection: "这次最值得留下的不是「用了 Hugo」，而是确认了一件事：内容用纯文本存、发布交给静态站，是普通学习者最省心的长期方案。"
      }
    },
    {
      id: "03",
      number: "03",
      category: "交互实验 / 知识讲解",
      title: "传播学互动实验室",
      subtitle: "用 Vibe Coding 把抽象理论变成可点的实验",
      year: "2025",
      tags: ["Vibe Coding", "交互讲解", "传播学", "动效"],
      cover: "",
      color: "#4A7C8C",
      summary: "把传播学概念做成可操作的互动页面：读者不是读定义，而是通过点击、切换、对比，自己「看见」理论在发生。",
      link: "index03.html",
      siteUrl: "works/a3/index.html",
      siteLabel: "打开原作业网页",
      external: false,
      detail: {
        background: "传播学概念常被讲得很抽象。学生能背下定义，却说不清它在现实里长什么样。作业试图用交互补上这一环。",
        goal: "把一个概念拆成几个可操作的步骤，让读者通过动手操作得到结论，而不是被灌输结论。",
        process: [
          { label: "概念选择", text: "挑出最适合可视化的概念，优先选有「结构」和「关系」的，比如议程设置、框架、拟态环境。" },
          { label: "交互设计", text: "为每个概念设计一种操作：拖拽、切换、开关，让抽象关系变成可见的变化。" },
          { label: "Vibe Coding", text: "用自然语言驱动开发工具快速搭建原型，把精力放在「讲清楚」而不是「写代码」上。" }
        ],
        result: "产出一页可交互的知识讲解页面，概念从「要背」变成「玩过就懂」。",
        reflection: "这次最关键的收获：交互不是装饰，它是解释本身的另一种语言。"
      }
    },
    {
      id: "04",
      number: "04",
      category: "新闻传播 / 叙事拆解",
      title: "媒体如何建构真相",
      subtitle: "从东方快车到喜鹊谋杀案：拆开叙事的框架",
      year: "2025",
      tags: ["新闻传播", "框架理论", "PPTX", "网页演示"],
      cover: "",
      color: "#A63A3A",
      summary: "以新闻传播视角读推理小说：真相不是躺在现场等你发现，而是由「谁在叙述、选择哪些线索、如何编排顺序」一步步建构出来的。",
      link: "index04.html",
      siteUrl: "works/a4/index.html",
      siteLabel: "打开原作业网页",
      external: false,
      detail: {
        background: "推理叙事把「建构」做到了极致：读者拿到的是选择性投喂的信息，跟着侦探走一条被设计好的认知路径。这与新闻生产高度同构。",
        goal: "用悬疑案例讲清传播学的核心命题：新闻不等于事实本身，而是经过框架、议程与叙事建构出的「拟态环境」。",
        process: [
          { label: "理论映射", text: "把议程设置、框架理论、把关人、拟态环境、使用与满足五个概念，逐一对应到推理叙事的具体机制。" },
          { label: "多形态交付", text: "同一内容做成三件套：可编辑 PPTX 用于课堂、单文件 HTML 用于展示、PDF 用于归档。" },
          { label: "视觉定调", text: "用墨黑、猩红、暗金、米白的红黑复古悬疑风，深浅双轨，兼顾氛围与投屏可读性。" }
        ],
        result: "交付 10 页原生 PPTX、网页演示页与 PDF，并把「案例分析 → 传播学解码」的方法沉淀成可复用流程。",
        reflection: "做完这份才真正理解：呈现方式本身就在参与建构——连这份作品集的排版，也是一种表态。"
      }
    }
  ],

  /* ---------- 6. 联系方式 ---------- */
  contact: {
    title: "有想法，聊聊？",
    desc: "如果你对这些作品或新媒体交互设计有兴趣，欢迎联系。",
    buttonText: "给我发邮件",
    wechat: "",
    github: "https://github.com/hjy1356"
  }
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = SITE_DATA;
}
