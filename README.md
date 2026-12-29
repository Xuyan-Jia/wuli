# 悟理 WULI

> 让物理如诗歌一样优美，追求科学与美的至高境界。
>
> 观察自然 · 理解规律 · 形成思想 · 探索世界

## 一、项目目标

悟理是面向工科本科生的大学物理科学教育项目。我们以物理思想为核心，将数学语言、科学可视化、艺术设计和课堂交互融为一体，让学生不只记住公式，更能建立物理直觉、理解自然规律、掌握科学方法，并感受科学之美。

现阶段的核心任务是系统制作高水平的大学物理网页课件：每一节独立成套，可分步放映、演示和交互。未来逐步发展虚拟实验、物理教学游戏和可复用的科学可视化工具。它不是传统的商业汇报 PPT，也不是追求出稿速度的课件生成器。

**本 README 是项目唯一的长期工作总纲。** 新接手的 AI 应首先理解这里的目标、协作方式和质量标准，再读取最新源码与教学资料开展工作。项目现状以 GitHub 最新 `main` 为准，不依赖旧进度记录。工具分工与具体执行步骤见第七节。

## 二、教学内容与课程设计

- **以教材为纲。** 以吴百诗主编《大学物理》（2019 年彩色版修订本 B）为主教材，结合项目内的参考课件和学校习题册。课程目录遵循教材章、节体系，逐节建立教学设计和知识覆盖清单。
- **教学内容完整、科学严谨。** 先核对教材原文和公式、例题、参考课件、思考题与习题；扫描页和嵌入公式须阅读原页。不得因追求画面简洁而遗漏知识点，也不得擅自改动已确定的教学内容。逐题核对学校习题册中的对应习题并纳入覆盖计划，按教师确定的备课阶段安排例题、复习与作业，保留原题意和编号。
- **重视物理思想与认知过程。** 从现象或问题出发，引导学生观察、预测、思考、建立模型、推导规律、检验结论并迁移到新的情境。强调物理本质、数学思想、科学方法和必要的工程应用，不机械重复高中知识。
- **为课堂而设计。** 每页有明确的教学目的和科学主线，文字精炼但不牺牲定义、推导、条件和结论。合理安排提问、例题、演示与学生思考的时机；借助动画、实验及互动降低理解难度，而非增加认知负担。

## 三、教师与 AI 的协作模式

教师负责课程方向、知识内容及最终教学和艺术验收；AI 是主动的物理研究伙伴、教学设计师、艺术创作者、程序员和质量审核者，不只是执行排版命令。以持续对话贯通教学讨论、设计、编码、自审和交付，不止于给出建议。

**整体谋划，逐页创作，主动自审，直接交付。**

1. **接续项目：** 阅读最新 `main`、本节整体结构、相关教材、前后页面与必要的公共组件。保留已验收成果和教师调整，不重复确认已明确的要求，不自行重建平台。
2. **确定教学：** 每章先规划主线，每节先讨论教学内容和教学设计；经教师确认后，由 AI 自主完成具体表达。原则上一次打磨一页，必要时按完整教学逻辑处理相邻页，始终保证整节的连贯性。
3. **研究与创作：** 充分研究教学和艺术素材，构思有实质差别的视觉方案，选择最能表达物理思想的方式实现。
4. **渲染与迭代：** 实际运行课件，逐步观察画面，检查科学、教学、视觉与功能；出现问题由 AI 主动修改、重新渲染，直到达到交付标准。不得把明显不足的试验稿交给教师反复纠正。
5. **交付：** 用户授权直接更新代码时，自审通过后提交 GitHub，说明改动、真实测试结果及未验证范围；重要重构须提供有代表性的备选方案与真实渲染图供教师参考，仅将最终方案纳入正式课件。

高难度科学与艺术任务应投入充分思考。保持主动审美判断，认真分析教师反馈的依据；有更好的方案时可用真实作品和渲染比较说明理由，不机械迎合，也不让争论妨碍明确任务。

### 八个聊天并行备课（接手前先读）

一个聊天负责一章，编号以教师分配为准。公共框架维护者可以同时承担一章。两种工作分别使用框架分支和章节分支，分别测试和提交。八个聊天不必等待彼此完成。聊天之间通过 GitHub 的正式源码、提交和章节记录交接，不假定能读取其他聊天的上下文。

| 工作 | 分支约定 | 修改范围 |
|---|---|---|
| 第 N 章课件 | `work/chapter-01`、`work/chapter-02`，依章号类推 | 本章目录、所属各节、章内素材及测试 |
| 共享字体 | 跟随添加者的章节分支 | 仅新增完整的 `shared/fonts/<新代号>/` |
| 公共框架 | `work/framework` 或 `qa/framework-<任务>` | 播放器、编辑器、自动发现、首页、主题、工具、工作流、总 README |
| 视觉试验 | `qa/chapter-02-<任务>` 等唯一名称 | 临时采集和对比，试验代码不得进入正式提交 |

1. 开工先读最新 main，核对教师指定的章号、目标节、上次已验收的页面、课件目录及排版记录。未分配的章节不自行认领。已上线章节沿用原路径。章节聊天不改其他章节、公共组件、根目录配置和公共测试脚本。框架维护者另开提交处理跨章节需求。
2. 每一章可以在自己的目录内维护 PROGRESS.md，写明已完成页、下一页、待核对的教材问题及实测提交。章内测试和素材来源记录也放在本章，不要让八个聊天反复改同一份总表。沿用稳定的页面和元素 ID，保留教师的 layout.overrides.json。
3. 一次只验收一页。章节分支保留可发布的代码。需要日志截图时，从最新候选另建临时分支，按第七节操作。章节分支不得强推回退。再次使用旧分支前，先把最新 main 的变化合入，核对实际差异。若已有试验代码或章节边界不清，直接从最新 main 新建独立的 QA 分支。
4. 教师授权直接更新时，按第七节 E 将本次正式文件应用在最新 main 上。写前核对父提交，更新引用使用 expected_sha 和 force:false。其他聊天抢先提交时，重新读取最新版、检查同路径修改、重放本章修改并重测。不同目录可以保留双方成果，同一路径有分歧时逐项合并，无法判定的教师修改保留并说明。不要以旧仓库快照替换 main，不要合并带临时测试的分支。
5. 写完读回 main 和本次文件，核对对应 SHA 的 Actions。报告页面、提交、实测范围与遗漏。未合入 main 的字库和章节不会自动出现在其他分支中，其他聊天开始下一轮时同步即可。

**新增章节和小节**

在云端工作副本安装依赖后运行下列命令。示例仅说明创建方式，章号、节名和发布状态以教师确认的教材目录为准。已有目录不会被覆盖。

```bash
npm run new -- chapter mechanics dynamics 2 "牛顿运动定律"
npm run new -- lesson mechanics dynamics 2 1 "牛顿第一定律"
npm run dev
npm run test:chapter -- 2
npm run test:chapter -- dynamics-2-1
```

- 目录层级固定为 `courses/<学科代号>/<章或节代号>/`，代号在全站唯一，使用小写英文、数字和连字符。章目录有 chapter.json 和 index.html，节目录有 lesson.json、index.html 和 layout.overrides.json。脚手架只给出起点，章节美术和课堂内容需要单独设计。仅有 GitHub 接口时可照 tools/new-course.mjs 的模板一次提交该组文件。
- 章节目录保留 `<ol class="chapter-sections"><!-- wuli:sections --></ol>` 和公共 section-export.js。首页自动列出新增章。每节入口调用 createSlides，每张幻灯片提供稳定、唯一的 id。播放、编辑、静态保存结果、测试和导出统一使用这些入口。新节不修改 vite.config.js、首页、编辑器白名单或公共排版加载器。
- lesson.json 示例为 `{"chapter":2,"section":1,"title":"牛顿第一定律","status":"draft"}`。draft 用于制作，有直接预览网址，目录不展示，发布包不包含该课件入口。pending 用于已有的待发布说明页。published 才加入可播放目录和 PDF 生成。将待发布页升级为课件时，在原目录补充排版文件、替换页面、更新状态，保留旧网址。标题断行可提供 phrases 数组，各项连起来须等于 title。
- 浏览器通过开发服务器打开课件进行编辑。保存后确认排版文件进入正式提交。修改登记文件后开发服务会重载，先保存正在编辑的内容。跨节复用的代码或素材应由框架维护者放入 shared，确保发布时相应 PDF 缓存失效。

**各聊天如何在首页添加章节**

只编辑本章的 `courses/<学科代号>/<章代号>/chapter.json` 和本章素材。不要在根目录 index.html 手写章节入口。首页在启动和构建时按章号汇总各章。只提供 chapter 和 title 就会显示文字入口。需要完整展示封面、简介时，加入可选的 home 对象，并把封面放在本章 assets 目录内。示例中的图片需换成本章实际文件，credit 填写真实署名。

```json
{
  "chapter": 2,
  "title": "牛顿运动定律",
  "home": {
    "cover": "assets/cover.webp",
    "alt": "小车在水平轨道上受到拉力",
    "intro": "从运动的变化追问力的作用。",
    "summary": "惯性、力与加速度、作用力与反作用力。",
    "credit": "填写图片来源和授权信息"
  }
}
```

cover、alt 和 intro 为封面卡片必填字段。每章只添加一个入口。各聊天使用不同的章号、目录和分支。若同时提交，以最新 main 为基础保留其他章节，禁止用旧首页覆盖新内容。

**共享字体**

在编辑器中选择文字元素或拖选局部内容，打开“字体”下拉栏即可按分类浏览全部已登记字体。选定后可查看中文、数字、英文和希腊字母样张。系统字体在不同设备可能回退。跨设备需要固定字形时优先使用仓库托管的 WOFF2。KaTeX 公式保留原有数学排版。

每个聊天都可以按需增加字体。先查 main 和 [字库说明](shared/fonts/README.md)，核对网页分发、PDF 嵌入许可和来源。一个新目录包含 font.json、LICENSE 和字重文件。禁止删除、覆盖、复用旧代号、替换原有字形或改变其他章节的默认字体。升级字体另用新代号。构建时自动发现，编辑器和排版保存共用同一张字体表。浏览器按实际字形需求加载，新增选项无需给所有页面预加载字库。

**按章测试与发布**

- `npm run test:chapter -- 1` 检查指定章。`npm run test:chapter` 检查所有已制作的课件，逐步核对页面和片段顺序。它不能替代真实截图审查。原有 `npm run test:slides` 继续保留。
- Slide readability 按提交差异选章。work/chapter-NN 的越界修改会导致测试失败。涉及公共代码时执行全站分步检查和原有专项测试。CI 结果是审核信号，直接写 main 的聊天仍须遵守上述边界。
- `npm run build` 配合 `npm run preview` 供本机预览。开发和预览服务器支持通过已安装的 Chrome、Edge 或 Playwright Chromium 即时生成 PDF。缺少可用浏览器时运行 `npx playwright-core install chromium`。右键章节目录中的小节标题，选择“导出整节 PDF”。每个放映步骤生成一张横向 16∶9 页面。
- 需要另行制作含 PDF 的静态包时使用 `npm run release`，再运行 `node tools/check-static.mjs`。前者生成静态网页和每节的 lesson.pdf，后者用独立子路径模拟纯静态站点并验证下载。仅上传 dist 内的全部内容并保留目录结构。静态站点提供播放、交互和 PDF 下载，编辑器和写入接口只在本地制作环境启用。不要将 Vite 开发服务器直接对外开放。
- 日常制作只检查课件。各章聊天无需运行整站打包、批量生成 PDF 或验证静态下载。保留本地右键按需导出。GitHub Pages 首次设置在 Settings → Pages → Source 选择 GitHub Actions。需要更新课堂网站时，到 Actions → Publish WULI → Run workflow 选择 main。流程用 node tools/pages.mjs 构建，在 /wuli/ 下逐节检查后发布，不生成 PDF。日常提交不触发上线。独立的 WULI static site 用于手动制作含 PDF 的离线包。Actions 中的 wuli-site 压缩包保留 7 天。未变化的小节可复用 PDF 缓存。需要全量重建时清理 node_modules/.cache/wuli-pdf 后重新生成。离线包不会自动上线。

## 四、L4 科学美学标准

**每一页都以 L4 为常规创作目标，而非只把封面做好。**

- **L1：** 内容正确、基本可用。
- **L2：** 专业、清晰、整洁。
- **L3：** 具有独立视觉语言、出色构图与科学叙事。
- **L4：** 科学与艺术深度融合，让物理思想本身成为美的来源；作品兼具科学深度、数学美感、艺术感染力和教学价值。

我们的标准是**优美、深刻、惊艳**。不满足于整齐的模板、协调的配色或功能跑通，也不以复杂、华丽、炫技来冒充艺术深度。极简图形、一行优美的公式、真实影像或沉浸式动态实验，都可以达到 L4。

### 素材研究与艺术学习

创作和重构前，充分搜索国内外优质教学资源，包括科学摄影、专业插画、实验、动画、视频、教学游戏和交互式科学解释；精选真正服务于学习目标的素材或方法，将其应用到作品中，而不是只附参考链接。

广泛借鉴艺术与科技领域的平面设计、科学期刊与杂志、书籍与绘本、著名画作、雕塑、电影、摄影、建筑和科学博物馆展陈。学习优秀作品如何运用字体、网格、比例、光影、视觉叙事和空间节奏；例如科学期刊的编辑设计、3Blue1Brown 的数学叙事、Bartosz Ciechanowski 的科学绘图与交互。借鉴思想与方法，形成悟理自己的艺术语言，而非模仿某个现成模板。

### 六项逐页设计要求

| 维度 | 标准 |
| --- | --- |
| 字体 | 字形有审美品质与表现力，标题、正文、公式、数字和图注的角色、比例及基线协调；审查字距、字重、行距、断行与字体回退。 |
| 图像 | 科学意义明确，兼具画质、构图与艺术感染力；优先高质量真实影像、科学插画或准确的原创图形，精心处理裁切、光影及与背景的衔接。 |
| 布局 | 有清晰的视觉中心、合理的比例与层级、精致的对齐与留白。相关内容紧密，语义分组之间有呼吸空间；杜绝拥挤、贴线、杂乱和机械分栏。 |
| 文字 | 凝练、准确、自然、有思想与节奏。诗意可以启发学生，但不能代替科学内容；删去重复说明、无意义装饰及可由图形直接表达的文字。 |
| 色彩 | 明暗、冷暖和对比服务于物理关系、视觉层级及课堂情境。单页协调，整套课件有统一语言和有意义的变化，不因换页产生突兀割裂。 |
| 动画 | 让知识按理解过程逐步出现，相关图文公式同步，动效体现物理过程。每一步都是完整、稳定的构图，由教师掌控放映节奏。 |

### 大教室投影标准

- 逻辑画布为 **1600 × 900（16:9）**，以 150 人大教室后排的可读性为基准。
- **学生需要阅读的中文正文不得低于 40 px**（已由教师现场标定）。重要标题、数值、公式和科学图形标注也必须清晰；非重点页眉、刻度、角标等可酌情缩小。
- 标题通常参考 64–76 px，公式以实际数学字形及上下标可读性定尺。字体与大小由该课程已确认的视觉体系决定；同一节保持一致，不机械套用其他课程的字体。
- 不为塞进内容而缩小必读文字；优先精简措辞、优化布局、分步呈现或拆页。

## 五、科学可视化与交互

物理图形本身也是教学内容。坐标轴、刻度、数值、原点、点的位置、矢量方向、标注、单位、量纲、比例、模型近似及边界条件必须严格正确，相关几何元素共用一致的坐标和计算关系。明确区分真实实验、示意图和模拟结果，不为美观改变物理事实。

应根据知识特点选择静态图形、动态模拟、视频观察、参数实验或教学游戏。需要控制时间的演示应有必要的播放、暂停、拖动与重置功能；交互结果与公式、图形及读数一致。操作不得误触翻页，离页停止无用计算。静态内容不强加动画或交互。

## 六、质量验收：先自审，再交付

**代码正确不代表画面正确，自动化测试通过不代表达到了 L4。**

每次交付前，AI 必须完成以下检查：

1. **科学与教学：** 核对教材覆盖、物理模型、公式推导、单位、标注、适用条件、教学顺序与学习目标。
2. **实际视觉：** 在真实浏览器运行正式课件，渲染并亲自查看每一个放映阶段的整体画面与关键局部。仔细检查对齐、字距、间距、图形几何、公式、遮挡、溢出、留白、投影可读性及前后页的秩序。不得以源码检查、模拟示意图或仅查看最终状态代替渲染。
3. **艺术判断：** 对照六项美学原则，比较有效方案、反复精修并重新渲染。问自己：它是否真正揭示了一个值得学习的物理思想？作品本身是否具有高水准的艺术品质？
4. **功能与回归：** 在实际开发版检查分步前进与后退、动画、交互参数极值、首屏稳定性，以及改动所影响的其他页面。运行相关自动测试；对发生过的错误建立有针对性的回归检查，防止再次出现。

发现问题立即自行修改并再次验证。科学错误、错位、遮挡、低对比度、难以阅读、功能失效，都是不可抵消的交付缺陷。**尚未完成真实渲染或存在未解决的明显问题，不得宣称验收通过或作为正式成果更新主分支。** 如受环境限制，说明实际障碍，不虚构验证结果。Chromium 测试与 Safari、真实课堂投影测试应明确区分。

## 七、AI 实际操作流程（新对话必读）

### 1. 工作环境与工具分工

本项目的实际协作方式是：教师在 ChatGPT 桌面端的对话中提出任务，AI 在具备相应工具时自行完成研究、源码获取、编程、浏览器渲染、截图、审查、迭代和远端提交。**教师无须在每次创作中手动运行代码或截图。** 各环节的分工如下：

| 工具或环境 | 具体用途 |
| --- | --- |
| GitHub 仓库 | `Xuyan-Jia/wuli` 的 `main` 保存权威源码、正式素材、依赖锁文件和规范；不是日常课件渲染服务器。 |
| GitHub 插件／连接器 | 通过授权的 GitHub 接口读取最新分支、目录、代码和提交，按需创建 Issue、查看 Actions 运行结果、获取 artifact，并提交更新。能否读写或传输二进制文件以实际工具权限为准；也可使用已授权的 Git CLI。 |
| AI 代码执行环境 | 在 AI 可用的工作区中获取源码、运行终端、处理素材、修改代码、启动 Vite、使用真实浏览器渲染、保存及查看截图。通常是独立的远程执行环境，不是教师 Mac 上的目录或 Safari。 |
| 网页搜索、图片搜索与网页浏览器 | 搜索教学与艺术素材，查找原始页面、原图地址及授权；必要时用可交互的浏览器查看网页。它与代码执行环境中的测试浏览器可能是不同环境，并非必然能访问对方的 localhost。 |
| GitHub Actions | 在 GitHub 托管的运行器执行仓库已有的工作流：下载图片、导出源码快照，以及自动化课件回归测试。临时分支也可借助该测试执行 Chromium 真实渲染并回传截图（见本章第 2 节）。不是搜索引擎，也不负责替代 AI 的艺术审查。 |
| 教师本地 Mac | 同步正式源码，使用本地 Vite 和 Safari／Chrome 放映、编辑及最终课堂验收。 |

新会话须检查真实可用的 GitHub 权限、终端、网络、浏览器与项目资料。不要因为同属 ChatGPT 就假定上一会话的临时文件、软件环境或浏览器可以直接继承。第一手教材、参考课件和习题册从教师提供的项目资料读取，不放进公开仓库。

### 2. 已跑通的纯远端路线：从 GitHub 到真实截图再到 main

**新 AI 从这里开始。** 教师要求不访问其本机时，默认走本节。先看会话提供的环境信息和工具说明。即使有 `tools.exec_command`，它也可能连到教师的 Mac，不能靠执行 `pwd` 试探。不要访问本机目录、浏览器或 localhost。整条路线只需要 GitHub 连接器、能处理字符串的 AI 工具和能看图的接口，无须教师运行命令。若明确有独立 Linux 容器，可选第 3、5 节的直连路线。两条路线共享教学、视觉和交付标准。

| 环节 | 谁在哪里做 |
| --- | --- |
| 读源码、设计修改、组织提交、还原截图 | ChatGPT 的 `functions.exec` 调度 GitHub 插件，在 JavaScript 中处理文本。它本身不启动浏览器。 |
| 安装依赖、构建、启动 Vite、操作真实浏览器 | GitHub Actions 的 Ubuntu 运行器。Playwright 与 Chromium 在同一台运行器访问 Vite。 |
| 看图、判断、继续修改 | AI 用 `image(...)` 打开回传图像。拿到日志或通过断言都不能代替看图。 |
| 正式交付 | AI 经授权将验收过的文件更新到 main，核对新一轮 CI。教师决定最终教学和艺术验收。 |

#### A. 确认基准并读懂目标页

以下示例适用于本次 ChatGPT 工具接口。先用 `ALL_TOOLS.filter(t=>t.name.includes('github'))` 核对可用方法和参数。下文简称均加前缀 `mcp__codex_apps__github_`。工具若改名，按实际接口映射。每次 `functions.exec` 都是新的 JS 上下文，跨调用用 `store(key,value)` 与 `load(key)` 暂存文本、SHA 和截图，或重新定义函数。不要依赖上一对话的缓存。只输出摘要，避免把整份日志或 Base64 展开到对话。

```js
const repo = 'Xuyan-Jia/wuli';
async function gh(name, args) {
  const r = await tools['mcp__codex_apps__github_' + name](args);
  if (r.isError || !r.structuredContent) throw Error(name + ' ' + JSON.stringify(r.content).slice(0,400));
  return r.structuredContent;
}
const read = {repo_full_name:repo}, write = {repository_full_name:repo};
const head = async branch => (await gh('fetch_commit',{...read,commit_sha:branch})).commit.sha;
const file = async (path,ref) => (await gh('fetch_file',{...write,path,ref})).content;
const git = async path => JSON.parse((await gh('fetch',{
  url:'https://api.github.com/repos/'+repo+'/git/'+path
})).content);
const base = await head('main');
store('base',base);
const tree = await git('trees/'+base+'?recursive=1');
if (tree.truncated) throw Error('需逐个读取子树');
text(tree.tree.filter(x=>x.type==='blob').map(x=>x.path));
```

- 同一轮用固定 SHA 读取文件。新接手先看目录，再按任务读取。P06 示例目录为 `courses/mechanics/kinematics-1-1/`，读取 `index.html`、`position-study.js`、`position-study.css`、`typography.css`、`layout.overrides.json` 及 [知识覆盖清单](docs/kinematics-1-1-coverage.md)。同时核对前后页、教材、教师已确认的要求。改共享行为再看 `shared/components/slides.js` 和 `shared/editor/`。保留稳定 ID 与同级定位路径。
- 核对 [测试脚本](tools/check-slides.mjs)、[工作流](.github/workflows/slide-regression.yml)、`package.json`、锁文件与 Vite 入口。确定页面 ID、分步控制、交互和预期结果。P06 是 `#/mk-1-1-06`，Reveal 片段驱动 `data-step`，0–3 分别对应直线、平面、空间、坐标系对照。其他课件要按自己的状态机制编写检查。
- 在 JS 内存中保存原文及候选文件。精确替换前确认匹配次数，检查修改范围。**分别保留正式文件集和临时测试文件集**，后者只额外加入截图回传。无需下载整仓、安装 npm 或把源码 ZIP 传到 AI 端，Actions 会检出目标提交。

#### B. 在临时分支加入截图回传

此次验证过的完整示例见 [固定版本的测试脚本](https://github.com/Xuyan-Jia/wuli/blob/e3ada06305022ed00a7dce72854902fe5cd26947/tools/check-slides.mjs)。只参考捕获逻辑，每次从新 main 的测试脚本增量修改。不要用旧脚本覆盖新测试。正式 main 的 `SLIDE_SCREENSHOTS` 只保存运行器文件，当前工作流不会自动上传这些文件。

在测试脚本顶层加入临时函数。仅允许回传可公开的课件画面。**公开仓库的分支、提交和 Actions 日志均可能公开，Base64 可还原**。不得带入私有教材、未授权图片、凭据或个人信息。

```js
async function capture(page,id) {
  const jpg = await page.screenshot({type:'jpeg',quality:80});
  const data = jpg.toString('base64');
  for (let i=0; i<data.length; i+=6000)
    console.log('SHOT'+id+'_'+i+' '+data.slice(i,i+6000));
}
```

在已有逐页逐步循环中，保留原来的 `goto`、等待和 `check`；把原先对 P06 的 `checkCoordinates` 调用扩展如下。每个编号只采一次，避免开发版、预览版和多个视口同号混杂。

```js
if (n===6) {
  if (mode==='dev' && viewport.width===1600) {
    await capture(page,step);
    if (step<3) {
      await page.locator('#p6-switch').click();
      await capture(page,step+4);
      await page.locator('#p6-switch').click(); // 恢复初态再运行原测试
    }
  }
  await checkCoordinates(page,step);
}
```

| 截图编号 | 画面 | 核对重点 |
| --- | --- | --- |
| 0、4 | x 为 3、−3 | 质点、刻度和读数共线 |
| 1、5 | y 为 2、−2 | x 不变，投影不穿过数字 |
| 2、6 | z 为 2、−2 | 平面投影 Q 固定，高度变号 |
| 3 | 极、球、柱坐标 | 原点、角度、半径和符号清楚，变号按钮隐藏 |

本例默认 `reducedMotion:'reduce'`，验证稳定端点。涉及动画还要以 `no-preference` 单独检查中间帧、连续操作和复位。新页面先等 Reveal 就绪、字体和图片解码、目标页及步骤可见、动画进入所需状态，再截图。根据需要给前后页、局部裁切、全屏或构建预览另编唯一编号。日志量大时分批采集，精细线条可另取无损 PNG，须同步调整解码器和 MIME。

#### C. 提交一次试验，触发 Chromium

确认用户授权范围覆盖公开临时分支和最终提交。P06 使用过 `qa/p06-render`；新任务从最新 main 创建唯一分支，不续写来源不明的旧分支。以下函数沿用 A 中的变量。传入的 files 是“仓库相对路径 → 完整 UTF-8 文本”对象，普通文件模式为 100644。二进制另用 `create_blob` 与对应 SHA。

```js
async function publish(branch,parent,files,message,create=false) {
  if (!create && await head(branch)!==parent) throw Error('分支已变化，先核对差异');
  const base_tree_sha = (await git('commits/'+parent)).tree.sha;
  const tree_elements = Object.entries(files).map(([path,content])=>
    ({path,mode:'100644',type:'blob',content}));
  const tree = await gh('create_tree',{...write,base_tree_sha,tree_elements});
  const {sha} = await gh('create_commit',{
    ...write,tree_sha:tree.sha,parent_sha:parent,message
  });
  const ref = {...write,branch_name:branch,sha};
  if (create) await gh('create_branch',ref);
  else await gh('update_ref',{...ref,expected_sha:parent,force:false});
  if (await head(branch)!==sha) throw Error('分支读回不一致');
  return sha;
}
```

例如，本轮只改一个课件文件并增强测试时，先由 AI 编写 lessonText（课件候选）、testText（含正式回归检查）、captureText（在 testText 上加入 B 的采集逻辑）。按如下方式隔离文件集，若还改了 HTML 或 CSS，同样列入 finalFiles。

```js
const lessonPath='courses/mechanics/kinematics-1-1/position-study.js';
const testPath='tools/check-slides.mjs';
const finalFiles={[lessonPath]:lessonText,[testPath]:testText};
const qaFiles={...finalFiles,[testPath]:captureText};
store('finalFiles',finalFiles);
```

首次执行 `publish(branch,base,qaFiles,message,true)`，把返回值保存为 qaSha。后续以已验证的上轮 qaSha 为父提交，调用 `publish(branch,qaSha,qaFiles,message)`。引用冲突时读回远端，检查差异后重新应用并验证，禁止强推。只创建 Git 对象而未更新分支不会触发 push。

当前 `Slide readability` 在 push／pull request 触发，job 为 `contrast`。Ubuntu 检出源码，设置 Node 24，在运行器内将锁文件镜像地址替换为 npm 官方源，执行 `npm ci`、`npx --no-install playwright-core install --with-deps chromium`、`node tools/check-changes.mjs`。公共测试脚本自行构建并启动开发与预览服务，服务端口由脚本选择。无需外部浏览器连接运行器。

#### D. 找到本次运行，取回并打开截图

按提交 SHA 和 push 事件查找，避免误读别人的运行。刚推送可能查不到，间隔约 15–30 秒重查。状态未完成时继续等待。若一直没有运行，核对分支 SHA、触发条件、Actions 权限及队列。不要为轮询重复提交。

```js
async function inspect(sha) {
  const {workflow_runs} = await gh('fetch_commit_workflow_runs',{
    ...read,commit_sha:sha,event:'push'
  });
  const run = workflow_runs.find(r=>r.name==='Slide readability');
  if (!run || run.status!=='completed') return {pending:true,run};
  const {jobs} = await gh('fetch_workflow_run_jobs',{...read,run_id:run.id});
  const job = jobs.find(j=>j.name==='contrast');
  if (!job) throw Error('核对工作流中的 job 名称');
  const {content} = await gh('fetch_workflow_job_logs',{...read,job_id:job.id});
  return {run,job,log:content};
}
```

检查 run 和 job 的 conclusion。失败时检查失败步骤与堆栈，区分安装、启动、断言或画面问题。中途失败可看已采集的画面排错，但不能作为验收。完整日志在 `structuredContent.content`，不要输出整份日志。下面的解析函数已用第三轮 P06 日志复核。它按截图 ID 分组，按 Base64 字符偏移量排序，核对连续性和 JPEG 首尾。

```js
function recover(log, ids) {
  const frames = new Map(ids.map(id => [id, new Map()]));
  for (const [,id,offset,data] of log.matchAll(/SHOT(\d+)_(\d+) ([A-Za-z0-9+/=]+)/g)) {
    const chunks = frames.get(+id);
    if (!chunks) continue;
    if (chunks.has(+offset)) throw Error(`重复片段 ${id}/${offset}`);
    chunks.set(+offset, data);
  }
  return ids.map(id => {
    let s = '';
    for (const [offset,data] of [...frames.get(id)].sort((a,b)=>a[0]-b[0])) {
      if (offset !== s.length) throw Error(`缺片 ${id}/${s.length}`);
      s += data;
    }
    {
      const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
      const tail=s.replace(/=+$/,'').slice(-4);
      const bits=[...tail].map(c=>alphabet.indexOf(c).toString(2).padStart(6,'0')).join('');
      const pad=s.endsWith('==')?4:s.endsWith('=')?2:0;
      if (!s.startsWith('/9j/') || s.length%4 ||
          !bits.slice(0,24-pad).endsWith('1111111111011001')) throw Error(`检查 JPEG ${id}`);
    }
    return s;
  });
}

// 在同一个 functions.exec 中使用，qaSha 为本轮临时提交。
const result = await inspect(qaSha);
if (result.pending) { text(result.run?.status ?? '等待注册'); exit(); }
text([result.run.id,result.run.conclusion,result.job.conclusion]);
const pics = recover(result.log,[0,1,2,3,4,5,6]);
store('pics-'+qaSha,pics);
for (const id of [0,1,2,3,4,5,6]) {
  text('画面 '+id);
  image('data:image/jpeg;base64,'+pics[id]);
}
```

- 必须看到实际解码图像。若缺片、日志截断、重复编号、JPEG 解码失败，先检查日志格式，减少单轮图片数量，重新运行。不要拼接不同轮次的片段。历史日志可能过期，按当前源码重跑。
- 可选 artifact 路线需要工作流显式上传文件。用 `fetch_workflow_run_artifacts` 列出产物，`download_workflow_artifact` 取回引用，须能实际取得 ZIP、解包并显示图片。**P06 成功使用的是日志分片回传**，没有依赖 ZIP 自动进入工作区。
- 逐张看整页和重点局部，按本文第六节验收。自动检查几何与操作，人工视觉判断字形、遮挡、视线和课堂可读性。记录问题，回到 B、C 修改再渲染。节省上下文时可逐字节比较同条件截图，已看过且完全相同的画面无需重复展开，任何不同的画面都要重看。测试成功仍可能有标注贴线。

#### E. 只发布验收过的结果

1. 读回通过测试的 qaSha 文件，核对正式候选与试验版的差异仅含临时采集逻辑。保留有价值的回归断言。不要把日志分片、试验稿、截图和缓存带到 main。不要直接合并带有临时采集代码的分支。
2. 再次读取 main。若与 A 保存的 base 不同，先检查新改动，在新基准重新应用并重新测试。确认一致后，以 base 为父提交，调用 `publish('main',base,finalFiles,message)`。finalFiles 仅列出实际修改的正式文件。遵守分支保护，若必须走 PR 则用干净分支并明确报告状态。
3. 用 `fetch_commit` 核对 main 的 SHA 和变更文件，按正式 SHA 读回文件。用 D 的 `inspect` 等待正式 CI，正式日志通常没有 SHOT，**不要对它调用 recover**。核对各模式输出，失败要继续诊断。报告提交、运行链接、视觉迭代、实际测试与未验证范围。未经授权不删除分支。
4. 若任务仅更新说明文档，核对文档内容、代码示例、链接、差异和远端 CI 即可，不将历史课件截图说成本轮新渲染。

**可追溯实例。** [首轮](https://github.com/Xuyan-Jia/wuli/actions/runs/50805953894) 修复缺失平移量；[第二轮](https://github.com/Xuyan-Jia/wuli/actions/runs/50806335611) 分离投影与数字并增加 SVG 位置断言；[第三轮](https://github.com/Xuyan-Jia/wuli/actions/runs/50806642007) 避开球坐标半径标注；[正式提交](https://github.com/Xuyan-Jia/wuli/commit/832d999ca0aac39471d162654ab371ad58f6f114) 与 [正式测试](https://github.com/Xuyan-Jia/wuli/actions/runs/50807026399)。当时人工查看的是 1600 × 900 开发版七种状态，自动测试还覆盖 1024 × 768、构建预览、全屏和窗口。不能据此推断 Safari 或教学现场已通过。

### 3. 独立容器路线的源码与依赖

优先在执行环境中通过 Git clone/fetch 获取最新 `main`；也可用 GitHub 插件读取必要文件或完整仓库树。核对提交 SHA，不使用版本不明的旧副本，不让教师反复上传整套源码。

若执行环境无法直接获取完整仓库，可使用已配置的 [Wuli visual assets](.github/workflows/fetch-visual-assets.yml) 工作流中的源码快照功能：经授权由仓库所有者创建标题以 `wuli-source:` 开头的 Issue，等待 snapshot job 完成，从该 run 获取 `wuli-source-<run_id>` artifact。它包含 `source.zip`、`revision.txt` 和 `SHA256SUMS`，保留 1 天。验证实际 ZIP 字节、SHA-256 与目标版本后解压工作；插件返回下载链接不代表文件已进入执行环境。若不能直传，才请教师下载该 artifact 后上传。

依赖按 `package-lock.json` 安装。依赖缺失或版本变化时，在可联网环境中执行 `npm ci`；已正确安装则直接复用。若网络受限，可从项目资料获取 `wuli_render_deps.zip`（离线渲染缓存），在临时工作区解压到仓库根目录。原包包含 Reveal.js 和 KaTeX；更新包可加入朱雀仿宋（`node_modules/@free-fonts/zhuque-fangsong`）。核对版本与完整性；这个 ZIP 不是整套源码，也不提供完整 Vite、Node.js 或浏览器。它只辅助受限环境的离线预览，不代替正式课件构建。教师如需重建，从已安装依赖的仓库根目录运行：

```bash
(
  set -e
  npm ci
  tmp="$(mktemp -d)"
  trap 'rm -rf "$tmp"' EXIT
  zip -qr "$tmp/wuli_render_deps.zip" \
    node_modules/reveal.js node_modules/katex \
    node_modules/@free-fonts/zhuque-fangsong
  unzip -tq "$tmp/wuli_render_deps.zip"
  mv "$tmp/wuli_render_deps.zip" ~/Downloads/
)
```

缓存不提交 `main`。

### 4. 搜索素材，并将素材实际带入制作环境

先使用 AI 的网页搜索、图片搜索和其他相关能力，比较科学、教学与艺术作品，精选有实际用途的素材，记录来源、原图地址与正式使用许可。能直接下载时从可信来源获取原图。

当执行环境不能直连素材网站时，使用仓库已经建好的 [Wuli visual assets](.github/workflows/fetch-visual-assets.yml) 工作流代为下载：

1. 按 [视觉素材手册](tools/VISUAL_ASSET_SKILL.md) 构造 JSON manifest（每批 1–6 张图片，包括英文文件名、直接 HTTPS 图片 URL、来源与用途）。
2. 经教师授权，由仓库所有者通过 GitHub 插件创建标题以 `wuli-assets:` 开头的 Issue，正文为原始 JSON；也可由所有者手动运行 Actions 的 workflow_dispatch。Action 调用 `tools/fetch_assets.py` 下载原图，并生成 `wuli-assets-<run_id>` artifact，保留 3 天。
3. 检查 Action 成功状态及 artifact，取得 ZIP 实际文件、解压、核验文件大小、SHA-256、格式、像素、完整解码和内容。直传不可用时请教师下载后上传，或在有网络的受控环境中运行素材脚本。
4. 在临时目录比较、裁切和处理素材，仅将最终获准使用的文件放入课程 `assets/` 并记录署名。

**搜索、下载、使用是三件事。** Action 不会帮 AI 搜索素材，也不会自动把图片提交到仓库。现有 Action 支持图片，不是通用视频、动画或教学游戏下载器；此类资源须按实际许可、可用工具和教学目的选择引用、本地素材或自行实现。

### 5. 独立容器路线的编码、渲染、截图和自主迭代

这是创作的核心。教学方案确认后，在 AI 的代码工作区实现设计，而非只在聊天中描述构图。

- 通常在同一个 AI 执行环境中从仓库根目录启动 `npm run dev`，Vite 服务地址为 `http://127.0.0.1:5173/`，打开目标课程入口和实际 slide ID。不要把该地址当作教师机器或外部云浏览器的地址。
- **优先使用执行环境中的 Playwright + Chromium 真实渲染**，而不是用绘图脚本模拟 PPT 截图。若测试浏览器缺失，按实际环境安装依赖：`npx --no-install playwright-core install chromium`（Linux 所需系统依赖也必须可用）；若已有可用的 Chromium，可按测试脚本约定指定 `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`。
- 使用 1600 × 900 视口，等待 Reveal 初始化、实际字体和图片加载、当前放映状态稳定后，使用浏览器的 screenshot 功能保存每一步 PNG。Playwright 可通过 `page.goto(...)`、`page.keyboard.press('ArrowRight')` 和 `page.locator('section.present').screenshot(...)` 做逐步截图；跳页路径和分步状态以真实源码为准。截图后必须打开图片亲自审视，不仅检查元素坐标或测试输出。
- 在重要重构中实际渲染比较几种方案，对最佳方案逐步精修；完成每次修改后重新截图观察，检查完整画面、关键局部、所有相关分步、交互和前后页。用户看到的方案图必须来自真实渲染，不能用人工绘制的模拟图冒充。
- 若正常 Vite/Chromium 环境暂时不可用，可使用已取得的渲染依赖和其他**真正能运行课件的浏览器**作临时离线预览，例如过去在 AI 执行环境中使用静态本地服务配合 WebKitGTK MiniBrowser。预览所需模块路径适配只在临时副本进行，不能误写入正式源码；这种预览不等于完整 Vite 构建或真实 Safari 验证。可交互云端浏览器只有在能打开实际预览服务时才适合用于课件渲染。任何方案都必须验证浏览器确实运行了目标页面和所需状态。

日常回归使用 `npm run test:slides`。[自动测试脚本](tools/check-slides.mjs) 默认仅检查开发版，需要同时验证构建预览时运行 `npm run test:slides -- --with-preview`。可用 `SLIDE_SCREENSHOTS=.cache/slide-checks npm run test:slides` 保存脚本中已配置的截图。新增或改动页面的完整视觉检查应另外覆盖，不能假定现有回归覆盖每页、每个交互和每个设计缺陷。

### 6. 更新 GitHub 与教师验收

只有实际渲染、自审及相关功能检查通过，才按授权提交正式源码和素材。能直接使用 Git 时核对 diff、commit 后 fast-forward push；使用 GitHub 插件时核对最新父提交、构造相关变更并更新 `main`，提交后读回确认。不把工作中的备选稿、浏览器缓存或临时截图提交到仓库。

仓库的 [Slide readability](.github/workflows/slide-regression.yml) Action 由 push／pull request 触发，在 GitHub 运行器安装依赖和 Chromium，运行 `node tools/check-changes.mjs` 按变更范围选择测试。main 上不同提交的检查独立运行，章节工作分支只保留最新一轮检查。应查看实际运行日志和结论。正式脚本负责回归检查，不会自动回传画面。纯远端创作时按本章第 2 节在临时分支额外采集截图。若失败，定位原因、修正并重新验证；不得把失败或仍在排队的测试称为通过。

交付时给出真实渲染成果、修改说明、测试结论、提交编号与未验证范围。教师在已有本地仓库中执行 `git pull --ff-only origin main`，必要时重新安装依赖，再通过 `npm run dev` 查看正式课件。本地有未提交修改时先检查差异，不强制覆盖。

## 八、工程与长期维护

- 以 GitHub `main` 为唯一权威源码。遵循既有工程结构与视觉体系，优先复用已经验证的组件；不为形式上的统一而重做已验收内容，不引入不必要的依赖或工具。
- 课件基于 HTML/CSS/JavaScript、Vite、Reveal.js、KaTeX；课程入口位于 `courses/`，公用能力见 [shared/README.md](shared/README.md)。修改页面结构须保护已保存的教师排版及稳定元素标识。
- 清理未采用方案和无用资源；不强推、不覆盖教师的改动。
- 尊重素材版权与科学资料的使用条件；正式素材须核验出处、许可、署名和修改说明。素材操作见 [视觉素材手册](tools/VISUAL_ASSET_SKILL.md)，已用素材的署名见 [素材来源与授权](docs/asset-credits.md)。私有教材、课件、习题册、密钥、缓存及临时渲染文件不进入公开仓库。

---

**整体谋划，逐页精琢；工程尽可能自动化，艺术绝不流水线化。**


### 教室离线放映

首次联网打开具体小节，第一页可以直接讲。后台缓存文件、准备本节字体和图片，分批排好各页文字与公式，绘制可安全提前准备的实验初始画面。播放、拖动、答题和需要实时计算的部分仍由当前页控制。触摸期间后台队列暂停，跳页不必等它完成。

手机放映在初始化时从 Reveal 已整理的片段建立页序、分步和相邻步骤的元素列表。点箭头时按下就翻，点画面空白处时抬手确认，避免拖动或缩放误翻。普通跨页只切换相邻两页的背景、可见性和交互状态。页码跳转、概览、结构改变或遇到嵌套页、媒体等特殊内容时沿用 Reveal 原有逻辑。

制作动画时，可用 `shared/components/prepare-art.js` 的 `prepareArt` 将固定图层、初始姿态和重复使用的曲线拆成短任务，在第一页的空闲时间准备。任务之间用 `yield` 让出主线程。不得在准备时触发真实翻页、启动动画、播放声音或覆盖用户正在操作的状态。保留随时跳到目标页的绘制路径，限制每节常驻图片的内存。

显示“本节已就绪，可离线播放”后即可断网。若只显示“本节可离线播放”，说明文件已缓存，部分画面将在使用时准备。若显示“本节缓存未完成”，请保持联网并重新打开该节。断网后使用同一浏览器、同一用户配置，直接打开收藏的该节 index.html 网址。首页和章节目录不在离线范围。清除站点数据、隐私窗口关闭或浏览器回收空间后需要重新缓存。新版本发布后联网重新打开对应小节即可更新。课件依赖请使用 Vite 可追踪的本地导入，外部链接与流媒体仍需联网。发布检查会在 Chromium 中清空普通 HTTP 缓存，断网重载 1.1、翻页并测试逐帧按钮。
