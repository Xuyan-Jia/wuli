# §1.4 用自然坐标表示位移、速度和加速度

## P01 沿着弯道，怎样量位置？（mk-1-4-01）

衔接 §1.1 的沿轨道定位与 §1.3 的矢量速度。依据吴百诗《大学物理》上册印刷页 12–13，图 1.12、式（1.30）至（1.32），对照《第一章 质点运动学》65–69 页相关内容。

1. 让学生为调度员选择读数。圆弧上到圆心的距离不变，沿指定方向量出的弧长可以区分位置。
2. 拖过原点，比较 −60、0、120 m。负号说明在哪一侧，无法据此判断行进方向。
3. 播放从 P 到 Q 的行程。半径 120 m，圆心角 120°，弧长 80π m，弦长 120√3 m。若中途折返，路程还等于坐标变化量的绝对值吗？
4. 先预测，再缩小圆心角。虚线延长弦的方向。3° 时弧长约 6.2832 m，弦长约 6.2825 m，弦弧比趋于 1。动画只取正向，课堂补问从另一侧逼近时分子和分母的符号。
5. 在 P 固定切向正方向，切换行驶方向。比较速度与单位切向量，区分有符号的坐标变化率和非负速率。收束问题：若速率不变，速度矢量还会变吗？

### 课堂选题建议

P01–P06 建立概念并演练正向求导与反向积分。P07–P15 是可选练习，按学生表现挑选，无需逐页讲完。常规课用 P12 四种运动做一次诊断即可。若学生把切向负值等同于减速，选 P10 或 P13 之一；若混淆方向和速率，选 P15；若曲率半径仍不清楚，选 P14。可用放映栏页码跳转。

复习思考题 1.16 与 P11、P14 的同速异半径比较重复，留作备用，不另做课件。学校习题第 3 题可作课后综合练习，第 4 题涉及角坐标，放到 §1.5 角量与线量关系之后再按需选用。

## 素材与取舍

- [GeoGebra 弧长交互](https://www.geogebra.org/m/e2akDj7E) 与 [弧长参数化视频](https://www.youtube.com/watch?v=Eg4uLR_pv9U) 用于设计两点靠近、观察弦弧比、过渡到单位切向量的步骤。
- [The Physics Classroom 圆周运动动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm) 与 [交互活动单](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf?lang=en-US) 启发了先猜箭头、再切换方向的挑战。
- [兰德瓦瑟高架桥](https://www.myswitzerland.com/en-us/experiences/rhaetian-railways-landwasser-viaduct) 与 [雷蒂亚铁路海报档案](https://plakatarchiv.com/verkehr/GR_Raethische_Bahn/documents/doc1/pdf/full.pdf) 提供山谷铁路、红车与深绿林地的视觉参考。改用正投影俯视，避免透视缩短弦长。地形和车辆由本页 SVG 绘制，示意轨道无地理对应。未嵌入第三方影音或远程脚本。

## 复核

在仓库根目录运行 `node courses/mechanics/kinematics-1-4/check-natural.mjs`。检查两种视口、五步往返、原点两侧、列车动画、弦弧比、反向读数与编辑器排版接口。目录进出由 `npm run test:slides` 覆盖。

## P02 匀速过弯，也有加速度吗？（mk-1-4-02）

吴百诗上册第 13–14 页，图 1.13–1.15、式（1.33）至（1.34），衔接原课件第 66–70 页的局部切线、法线与速度投影。接续 P01 的圆轨道，取顺行方向为正。本页解决方向和分解问题，分量大小及曲率半径留到后续。

1. 播放过弯，判断两个速度是否相同。车速 12 m/s，圆弧半径 120 m，起止切线相差 36°。放映时间经过压缩，车头白点代表质点。
2. 平移两支速度箭头到共同起点。粉色箭头从初速度末端指向末速度末端。切换末速率 12、18、6 m/s，比较方向和长度。
3. 让初速度等长转到末速度方向，得到中间点 E。青色箭头是转向增量，橙色箭头是沿末速度方向的变速增量。减速时橙色箭头反向。此处下标表示增量的来源，有限时间内通常不是正交投影。
4. 拖动或播放 Q 靠近 P。令圆心角 θ 由 36° 减到 2°，按恒定切向加速度计算末速率平方 144 + 180 θ/36°。每帧对两个增量同比放大，虚线沿转向增量延长，标出两矢量的夹角 90° + θ/2。请学生辨别图中 91° 与极限值 90°。不要从放大图读取实际增量大小。
5. 另取三列车经过同一个 P 的瞬间，速率都为 12 m/s，法向加速度 1.2 m/s²，切向加速度分别为 0、+1.6、−1.6 m/s²。合加速度按平行四边形绘制。追问制动时合加速度与速度的夹角是锐角还是钝角。

### 设计参考与复核

- [MIT 圆周运动加速度方向视频](https://www.youtube.com/watch?v=l_NW5pPXhg4)、[GeoGebra 圆周运动加速度](https://www.geogebra.org/m/qVFcfY4W) 和 [切向与向心分量演示](https://www.geogebra.org/m/B5avFf98) 用于比较速度三角形和轨道上的分量图。先对齐起点，再展示矢量差。
- [UCSD 圆周运动模拟](https://ptsai.physics.ucsd.edu/Phys1_Sim_1A_CircularMotionBasic_SimCode01.html) 与 [The Physics Classroom 动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm) 启发了先猜测再切换运动状态的课堂活动。
- [瑞士铁路海报](https://vintageposterarchives.com/products/zermatt-alpine-railway-matterhorn-1930s) 和 [MoMA 海报图录](https://www.moma.org/documents/moma_catalogue_2753_300299007.pdf#page=85) 提供几何山形和铁路构图参考。夜景、列车、桥梁、矢量及动画均由本页代码绘制，无外部资源请求。
- 从仓库根目录运行 `node courses/mechanics/kinematics-1-4/check-turn.mjs`，覆盖开发与构建预览、两种视口、五步往返、变速控制、夹角极限、跨页返回。P01 独立脚本继续保留。

## P03 车速加倍，转弯有何不同？（mk-1-4-03）

吴百诗上册第 13–14 页，图 1.13、1.14 和式（1.35）至（1.38）。结合《第一章 质点运动学》第 71–72 页的乘积求导。继续使用 P02 的弯道与速度图中的 E 点。这里沿行驶方向取正，v 为正速率。

1. 先预测。半径 120 m，弯道圆心角 55°，同一段轨道分别以 12 和 24 m/s 通过。两个演示均按两倍时间速率播放，速度箭头用相同标尺。点击速率可重新发车，支持暂停、继续、重播。请学生分别比较箭头长度与转过同样角度所需的时间。
2. 上图的两条半径等长，下图的两支速度箭头等长。半径与对应切线垂直，两个顶角相等。拖动角度，观察弦与转向增量的比例。即使列车提速，下图仍取初速率画第二支箭头，橙色变速项已在上一页单独处理。
3. 从相似比得到 |Δvₙ|/Δt = (v/R) |Δr|/Δt。令 Δt 从正侧趋于零，平均速度的大小趋于瞬时速率 v，故 aₙ = v²/R。演示停在 3°，极限由推导给出。追问两个 v 的不同来源。
4. 对速度矢量求导，单位切向量的导数垂直于切线，切向投影为 dv/dt。比较三条经过 (2 s, 12 m/s) 的直线，斜率分别为 +1.6、0、−1.6 m/s²。即使斜率为零，法向分量仍然存在。
5. 回到 P 点，对比两种速率和两种切向分量。图中加速度矢量共用同一标尺。匀速时大小为 1.2 和 4.8 m/s²。以相同的切向加速度 −1.6 m/s² 制动时，大小分别为 2.00 和约 5.06 m/s²。四种状态是独立瞬时情形。接下来可由合矢量方向过渡到曲率半径。

### 参考与复核

- [GeoGebra 圆周运动推导活动](https://cdn.geogebra.org/resource/pr5fzwmf/hBvl2vbUyEH8DMju/material-pr5fzwmf.pdf) 与 [Khan Academy 角速度推导视频](https://www.youtube.com/watch?v=w9Z7dUcotKw) 提供几何推导和转向快慢两种视角。采用教材的相似三角形路线，避免提前依赖角速度符号。
- [UCSD 圆周运动模拟](https://ptsai.physics.ucsd.edu/Phys1_Sim_1A_CircularMotionBasic_SimCode01.html) 与 [The Physics Classroom 活动单](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf?lang=en-US) 用于设计猜倍数、改变单一条件、再检验的互动。
- [布鲁西奥螺旋高架桥](https://www.myswitzerland.com/en-ch/experiences/circling-trains-in-brusio/)、[雷蒂亚铁路海报](https://plakatarchiv.com/verkehr/GR_Raethische_Bahn/documents/doc1/pdf/full.pdf#page=11) 和 [LACMA 收藏的 Herbert Bayer 作品](https://collections.lacma.org/object/74114) 是弧线构图与几何色块的视觉参考。日出、山谷和高架桥均用本页 SVG 绘制，轨道是教学示意，无外部媒体依赖。
- 运行 `node courses/mechanics/kinematics-1-4/check-summit.mjs` 验证开发与构建预览、两种视口、播放控制、对应边比值、斜率、四组加速度读数和跨页返回。另运行同目录的 check-turn.mjs 和 check-natural.mjs 复核前两页。

## P04 弯道上，箭头告诉我们什么？（mk-1-4-04）

吴百诗上册第 14–15 页图 1.15、式（1.39）至（1.42），原课件自然坐标系下的加速度。把 P03 的分量合成用于判读方向，再推广到一般平面曲线。

1. 只给出速度和合加速度。先投票，再说出黄箭头沿白箭头方向的投影是正还是负。
2. 行驶方向为切向正向。固定法向分量 1.2 m/s²，切向分量分别为 +1.6、0、−1.6 m/s²。对应夹角 36.9°、90°、143.1°。先用余弦判断投影符号，避免用反正切误取象限。某一瞬间相互垂直只能推出该瞬间速率导数为零。
3. 换成抛物线轨道。比较三个相切且圆心在同侧的圆。半径 60 m 的圆弯得过急，180 m 的过缓。顶点处与轨道曲率相同的圆半径为 120 m。
4. 沿轨道移动 P。设 p = 120 m，横坐标 x = pu，纵坐标 y = pu²/2。圆心为 (−pu³, p + 3pu²/2)，半径 ρ = p(1 + u²)^(3/2)。虚线沿法线，圆心随位置变化。以 12 m/s 通过，顶点法向加速度为 1.20 m/s²，两侧 u = ±1 时约为 0.42 m/s²。白箭头为速度，黄箭头为法向加速度，采用不同标尺。
5. 给定法向加速度上限 1.2 m/s²，以 18 m/s 匀速试算。右侧读数约为 0.95 m/s²，顶点达到 2.70 m/s²。全段的最小曲率半径决定可用的最大恒定速率，为 12 m/s。这是课堂设定的单一约束，实际铁路设计还涉及多项条件。

### 设计参考与复核

- [伊利诺伊大学切向与法向基底](https://dynref.engr.illinois.edu/rkt.html)、[GeoGebra 抛物线与渐屈线](https://www.geogebra.org/m/yw7nqc2e) 和 [抛物线的曲率圆视频](https://www.youtube.com/watch?v=-HEMsQoFXzE) 用于设计沿轨道移动的点、法线和曲率中心。课堂先试放相切圆，再揭示曲率半径。
- [The Physics Classroom 运动判断活动](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Name-That-Motion/Video/Video-Notes/VideoNotes.pdf?lang=en-US) 启发了开场的三选一判断和分项反馈。
- [兰德瓦瑟高架桥](https://www.myswitzerland.com/en-ch/experiences/rhaetian-railways-landwasser-viaduct/) 与大都会艺术博物馆藏歌川广重的 [Snowy Gorge](https://www.metmuseum.org/art/collection/search/56683) 和 [Twilight Moon at Ryōgoku Bridge](https://www.metmuseum.org/art/collection/search/45294) 提供雪谷色调、河流与桥梁构图参考。俯视地形、列车和科学示意均为本地 SVG，无外部媒体依赖。
- 运行 `node courses/mechanics/kinematics-1-4/check-gorge.mjs`。检查两种视口、开发版与构建预览、分步往返、夹角象限、候选圆、五个位置的圆心距离与法线正交性、超限判断和跨页返回。

## P05 汽车减速过弯（mk-1-4-05）

吴百诗上册第 15 页例 1.7。把前四页的弧长坐标、单位切向量、两项加速度和夹角用于一道完整的圆弧运动题。半径 R = 200 m，s = 20t − 0.2t²，使用米和秒。海岸公路为教学示意，车辆图标放大，白点表示质点。

1. 先判断对弧长坐标求两次导数得到什么。若直接写出加速度大小，追问汽车行驶方向是否改变。
2. 演示区间为 0 至 10 s，取行驶方向为正。v = 20 − 0.4t，切向分量恒为 −0.4 m/s²。第 1 秒末 s = 19.8 m，v = 19.6 m/s，速度沿该点切线向前。
3. 指出法向量沿半径指向 O。第 1 秒末法向分量为 19.6²/200 = 1.9208 m/s²。先请学生判断合加速度在法线哪一侧，再揭示合矢量。
4. 两项以同一标尺首尾相加，合加速度大小约为 1.96 m/s²，与速度的夹角约为 101.8°。负的切向分量使合加速度向车后偏转。
5. 拖动或播放，比较第 1 秒末和第 10 秒末。后者速率 16 m/s，法向分量 1.28 m/s²，合加速度大小约为 1.34 m/s²。车速下降使法向分量变小，切向分量不变，但局部基向量仍在转动。下一题将从已知切向加速度出发反求速度和路程。

### 素材与复核

- [汽车弯道运动讲解视频](https://www.youtube.com/watch?v=pecqO-7jm8Y)、[GeoGebra 切线与法线](https://www.geogebra.org/m/BkVwecGW) 和 [The Physics Classroom 圆周运动动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm) 用于对照随位置转动的局部坐标。结合 [Concept Builders 活动方式](https://www.physicsclassroom.com/getattachment/Concept-Builders/Directions/Student-Usage/StudentManual.pdf?lang=en-US)，安排两次判断和针对选项的提示。
- 参考 [海岸公路航拍](https://unsplash.com/photos/curving-road-along-the-rugged-coastline-by-the-blue-ocean-kDzsKmsLZrU)、[Falcucci 1932 年摩纳哥大奖赛海报](https://www.posterauctions.com/auctions/2024/07/rare-posters/062-monaco-grand-prix-1932) 与 [MoMA 汽车设计图录](https://assets.moma.org/documents/moma_catalogue_411_300063104.pdf#page=2) 的弯道构图、冷暖对比和车身轮廓。海岸、帆船、车辆及运动图均由本页 SVG 绘制，无远程媒体依赖。
- 在根目录运行 `node courses/mechanics/kinematics-1-4/check-coast.mjs`。检查两种视口和开发、预览两种环境，覆盖问答、五步往返、位置角、半径、速度切向性、加速度矢量和、播放暂停和跨页复位。

## P06 第 2 秒内，走了多远？（mk-1-4-06）

吴百诗上册第 15 页例 1.8。上一题从弧长求导，本题从给定切向分量积分。半径 3 m，切向分量 3 m/s²，初速率为零。与教材同向，从圆周最右端 O′ 逆时针出发。

1. 先猜加速度大小是否恒定。初始时刻法向分量为零。随着速率增大，法向分量增大，即使切向分量恒定，合加速度的大小也会改变。
2. 沿运动方向取正，积分得到 v = 3t（采用 SI 单位）。以四分之一速度演示第 1 秒，白色图线的斜率就是切向加速度，圆周上的箭头始终沿切线。
3. 第 1 秒末速率为 3 m/s，切向与法向分量均为 3 m/s²。向量图中两个等长分量正交，合加速度大小为 3√2 m/s²，约 4.24 m/s²，方向从切向正向朝圆心偏转 45°。
4. 从 t = 0 积分得 s = 1.5t²。判断“第 2 秒内”的起止时刻。选择 1 到 2 s，第一秒的圆弧和三角形一起变暗，第二秒的圆弧与梯形保留金色。
5. 先算 s(2) − s(1) = 6 − 1.5 = 4.5 m，再用梯形面积核对。可拖动进度条、播放、暂停或跳转至两个端点。位置角为 s/R，第一秒转过 0.5 rad，第二秒又转过 1.5 rad。若误答 6 m，请学生指出多计的是哪一块面积。

### 素材与复核

- [OpenStax 非匀速圆周运动](https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-and-nonuniform-circular-motion)、[圆周运动加速度视频](https://www.youtube.com/watch?v=_0PrwAbgoMA) 与 [GeoGebra 速度图](https://www.geogebra.org/m/pe7ucHNr) 用于组织切向箭头、加速度分解与速率图演示。[Physics Aviary 读图挑战](https://www.thephysicsaviary.com/Physics/APPrograms/FindingDistanceFromVelocityGraph/) 启发了时间区间选择题。
- 视觉参考包括 [NASA 星轨照片](https://science.nasa.gov/image-article/apod-1996-december-01-star-trails-in-northern-skies/)、[康定斯基《几个圆》](https://www.guggenheim.org/artwork/1992) 与 [索尼娅·德洛内《色彩节奏》](https://www.moma.org/collection/works/38198)。外围星轨和内圈色块作背景，白色刻度圆为质点轨迹。图形与动画由本页 SVG 绘制，不依赖远程媒体。
- 运行 `node courses/mechanics/kinematics-1-4/check-dial.mjs`。检查开发和构建预览、两种视口、暂停续播、五步往返、相邻页跳转、分量正交与矢量和。取五个时刻，分别从 SVG 读取质点位置和着色多边形面积，与弧长方程对照。

## P07 转弯，一定会变快或变慢吗？（mk-1-4-07）

吴百诗上册第 16 页，图 1.16、1.17，式（1.43）、（1.44），配合原课件第 79–81 页的四类运动讨论。方向角沿用 P04 从速度正向量起的约定，本页侧重分量与运动类型的关系。

1. 每半秒记录一次，四只鸟都在 4 s 内飞过 8 m。请先猜哪条轨迹对应匀速率曲线运动。曲线上的路程按弧长比较。有限的采样点提供线索，后面的连续模型用于验证。
2. A 是匀速直线运动，B 是加速直线运动。两者的法向分量始终为零。切换到第 2 秒末，两者瞬时速率都是 2 m/s，但切向分量不同。
3. C 以 2 m/s 沿抛物线飞行。切向分量为零，法向分量随曲率变化。拖至 1.5 s，观察最低点处的法向分量。强调只在某一瞬间切向分量为零，不能说明整段运动速率恒定。
4. D 沿同一条曲线加速，两个分量都不为零。白色是速度，红色是切向加速度，蓝色是法向加速度，黄色是两者的矢量和。速度和加速度分用不同标尺。轨迹中的白点记录质点，鸟形是方向示意。
5. 反求曲率半径。D 在 t = 2 s 到达最低点，速率为 2 m/s，加速度大小 1.3 m/s²，切向分量 0.5 m/s²。利用正交关系得到法向分量 1.2 m/s²，再求得 ρ = 10/3 m。若法向分量为零，不能用此式求有限半径。

### 计算与复核

取 SI 单位。A、C 的弧长 s = 2t，B、D 的弧长 s = t + t²/4。曲线 y = x²/(2k)，k = 10/3 m，顶点在 s = 3 m。给定 s 由弧长积分反求 x，再用切向量和曲率半径 k[1 + (x/k)²]^(3/2) 计算矢量。该模拟只描述质点运动，不涉及真实飞行动力学。

- [伊利诺伊大学切向和法向基底](https://dynref.engr.illinois.edu/rkt.html)、[曲线运动加速度视频](https://www.youtube.com/watch?v=BdtzuJG97AY) 与 [GeoGebra 法向加速度演示](https://www.geogebra.org/m/nH6FNTu5) 用来对照随动矢量与曲率关系。[The Physics Classroom 运动判断活动](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Name-That-Motion/Video/Video-Notes/VideoNotes.pdf?lang=en-US) 启发了开场的四选一判断。
- [马雷的飞鸟连续摄影](https://www.metmuseum.org/art/collection/search/286544) 与 [埃杰顿的高尔夫挥杆频闪摄影](https://www.moma.org/collection/works/52027) 启发了等时取样的构图。飞鸟、日落、山脊和轨迹均由本页 SVG 绘制，离线呈现。
- 运行 `node courses/mechanics/kinematics-1-4/check-swift.mjs` 检查开发版与构建预览、两种视口、36 个采样点、矢量长度与方向、分量合成、箭头边界、暂停复位和前后翻页。

## P08 同一位置，同一方向吗？（mk-1-4-08）

吴百诗上册第 13 页“想想看”1.12、1.13。延续 P07 对速率与方向的区分，从有向弧长坐标过渡到换向判断。两个例子均取逆时针为正，原点 O′ 在圆的最右端。

1. 先投票：有向弧长对时间的导数取绝对值，与位矢对时间的导数取模，是否相等？若用有限弧长大于弦长反驳，回看 P01 中的弦弧比极限。
2. 由单位切向量的模为 1 得证。第一问切换同一点的正负速度投影，速率同为 2 m/s。位矢先求导再取模，与先取模再求导要分清。
3. 第二问给出 s = t³ − 2t²，故速度沿切线正向的投影为 t(3t − 4)。t = 1 s 时为 −1 m/s，沿顺时针；t = 2 s 时为 4 m/s，经过 O′ 沿逆时针。坐标为零不意味着速度为零。
4. t = 4/3 s 时速度为零，此刻无运动方向。比较 1.2 s、4/3 s、1.5 s 前后的符号，确认发生换向。可用 s = (t − 1)³ 说明仅靠导数为零不能判定换向。
5. 在 0 到 2 s 内解 s = −1 m，得到 1 s 和 (1 + √5)/2 s。用两个按钮切换，比较白色速度箭头和图线切线。定位最低点时，斜率为零，速度箭头消失。题中没有指定半径，图示取 1 m，位置角为 s/R。播放速度为实际的四分之一。

### 参考和复核

- [伊利诺伊大学切向与法向基底](https://dynref.engr.illinois.edu/rkt.html)、[Khan Academy 运动数据解读视频](https://www.youtube.com/watch?v=-1xbgz26ZNs) 与 [GeoGebra 运动图线](https://www.geogebra.org/m/atqQ7j3J) 用于设计圆周位置和图线斜率联动。[Physics Classroom 读图练习](https://www.physicsclassroom.com/getattachment/curriculum/1dkin/1dkin6.pdf#page=1) 启发了先判断再切换时刻验证的交互。
- 参考 [大英博物馆星盘](https://islamicworld.britishmuseum.org/collection/RRM37/)、[大都会艺术博物馆星盘导览](https://www.metmuseum.org/audio-guide/6694) 和 [美国国会图书馆星图](https://www.loc.gov/item/2013593157/)。用金属刻度和网格衬托有向弧段，内部星纹为装饰。图形及动画用本页 SVG 绘制，无远程资源依赖。
- 在项目根目录运行 `node courses/mechanics/kinematics-1-4/check-brass.mjs`。核对五步往返、同位置反向、换向点零矢量、指定时刻的角位置与图线斜率、暂停续播及返回上一页。图线使用三次贝塞尔曲线精确表示三次函数。

## P09 加速度总指向圆心吗？（mk-1-4-09）

吴百诗上册印刷页 14，想想看 1.14、1.15。先由速度还原圆轨道，再比较同一瞬时速度下的不同加速度。

1. 1.14 给出 x = −4 m，速度沿 y 轴负方向。半径垂直速度，故 y = 0。让学生在最左端用手比出速度，投票判断转向。
2. 逆时针，半径 4 m，速率 2 m/s。切向加速度为零，法向加速度大小为 1 m/s²。速度和加速度用不同箭长标度。
3. 切换最高点与最右端。按 (x,y) 分量写，速度依次为 (−2,0)、(0,2) m/s，总加速度等于法向加速度，依次为 (0,−1)、(−1,0) m/s²。两次定位均按逆时针转动，动画时长仅用于过渡。
4. 1.15 另起情境，依原图在第一象限 M 点沿顺时针运动。先画指向 O 的法向箭头，再判断减速时的切向箭头。以速度方向为切向正方向，和图中标出的 τ 方向相反。
5. 固定位置和速度，滑块选择切向与法向分量之比 −1、−0.5、0、0.5、1。用平行四边形作图，合加速度与速度的夹角依次从钝角经直角变为锐角。题目只给出加速或减速，不能唯一确定夹角。可追问瞬时速率变化率为零能否推出全程匀速率。

### 素材与验证

- [MIT 8.01 视频 10.1](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/10/)、[Physics Classroom 圆周动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm)、[课堂探究活动](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf) 和 [GeoGebra 分量演示](https://www.geogebra.org/m/B5avFf98) 分别用于设计分解顺序、随动箭头、预测反馈与分量调节。
- 参考 [Sonia Delaunay《Colored Rhythm》](https://www.metmuseum.org/art/collection/search/485826) 的色彩节奏和 [El Lissitzky《Proun 1 A》](https://www.moma.org/collection/works/165512) 的几何构成。用断开的色环包围连续的细轨道，箭头以纸色描边。图形、动画及判断题均为本页原创，离线运行。
- 在根目录运行 `node courses/mechanics/kinematics-1-4/check-orbit.mjs`。验证正反翻页、答题反馈、两个坐标位置、五档合矢量方向、公式渲染和内容边界。

## P10 50 秒后，还在减速吗？（mk-1-4-10）

吴百诗上册印刷页 16 想想看 1.16，回看第 15 页例 1.7 和 P05。假设给定的弧长坐标函数在 50 秒后继续成立。固定沿路向右为正，切向分量的正负相对于此方向。

1. 展示 30 秒时的汽车。先投票预测 50 秒后速率的变化，追问负的切向分量到底意味着什么。
2. 对 s = 20t − 0.2t² 求导，切向速度投影 vτ = 20 − 0.4t，切向加速度分量恒为 −0.4 m/s²。前 50 秒速度投影为正，速率减小。
3. 在 49、50、51 秒之间切换，速度投影依次为 0.4、0、−0.4 m/s。50 秒时弧长坐标取最大值 500 m，速度为零，法向分量为零，切向加速度仍然存在。导数变号说明汽车换向。
4. 切换 30、70 秒。两次位置均为 420 m，速度投影分别为 8、−8 m/s。50 秒后切向加速度与速度同向，汽车反向加速。
5. 拖动或播放 20–80 秒区间。白色速率图在前半段与绿色速度投影图重合，后半段关于零线对称。速率在换向点不可导。非零速度时，速率变化率的符号与 vτ aτ 一致，因为法向加速度垂直于速度。

图示取半径 330 像素，角位置相对换向点为 (s − 500)/200 弧度。车身放大，车头保持沿正向，回程倒行。两箭头只示方向，不共用标尺。播放为五倍速，滑块步长 0.1 秒。

### 素材与复核

- 参考 [GeoGebra 运动图线动画](https://www.geogebra.org/m/gwgqusaw)、[Khan Academy 加速度视频](https://www.khanacademy.org/science/physics/ap-physics-1/ap-one-dimensional-motion/ap-acceleration-tutorial/v/acceleration) 和 [Physics Classroom 图线配对挑战](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Match-That-Graph/Video/Video-Notes/VideoNotes.pdf)。先预测再看图线，通过同一位置的两个时刻辨析速度和速率。
- [美国国会图书馆 WPA 旅行海报](https://www.loc.gov/collections/works-progress-administration-posters/articles-and-essays/collection-highlights/travel-and-tourism/) 和 [蒙大拿旅行海报](https://www.loc.gov/static/classroom-materials/usa-montana/documents/poster.pdf) 启发了叠色山脊、夕阳和公路剪影。原创 SVG 与交互均可离线放映。
- 在仓库根目录运行 `node courses/mechanics/kinematics-1-4/check-pass.mjs`。检查五步往返、换向前后、同位置反向、速率折线、播放暂停、窗口边界和跨页返回。

## P11 两套公式，巧合吗？（mk-1-4-11）

教材第 16 页想想看 1.17，回看第 15 页例 1.8 和 P06。圆周起点从右端转至下端，初始切向正方向与直轨道相同。两轨均以起点为坐标原点，沿运动方向为正，运动不折返。

1. 先看第 1 秒末的两条轨迹，预测第 2 秒末的路程。若有人比较弦长和直线距离，请他沿红线数格。
2. 两种运动都满足 ds/dt = v 和 dv/dt = aτ。在相同的初始条件下，对相同的常量切向分量积分，得到相同的速率和坐标函数。这个推理也适用于一般光滑曲线。直线的坐标增量在这里等于路程，圆弧的弦长一般不等于路程。
3. 四分之一速度播放。每米 50 像素，圆弧转角 s/R，直轨道平移 s。第 2 秒末路程均为 6 m，速率均为 6 m/s，圆轨道的切线方向已经转过 2 rad。
4. 第 1 秒末圆轨道切向和法向分量各为 3 m/s²，合加速度大小为 3√2 m/s²。直线的法向分量为零。用此反例区分恒定的切向分量与恒定的加速度矢量。
5. 第 2 秒末只画法向加速度。半径取 4、3、2 m 时，其大小依次为 9、12、18 m/s²。此步三个半径共用一个箭长标度，与上一步放大的分解图分开比较。

### 素材与复核

- [伊利诺伊大学自然基底动画](https://dynref.engr.illinois.edu/rkt.html)、[MIT 圆周运动视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/10/)、GeoGebra 的[圆周](https://www.geogebra.org/m/U7UC6UaR)与[直线](https://www.geogebra.org/m/KBbfzzbf)演示及 [Physics Classroom 运动判断练习](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Name-That-Motion/Video/Video-Notes/VideoNotes.pdf) 用于设计同步实验、分量比较和先预测再验证的环节。
- 借鉴 [Herbert Bayer 展览海报设计](https://www.moma.org/collection/works/220977)、[康定斯基《构成第八号》](https://www.guggenheim.org/artwork/1924) 的几何关系与 [Anni Albers 织物样本](https://www.metmuseum.org/art/collection/search/480817) 的交错纹理。原创 SVG，外圈装饰短线与轨道上的米刻度分离，放映无需联网。
- 在项目根目录执行 `node courses/mechanics/kinematics-1-4/check-loom.mjs`。用浏览器测量两条红线路径及速度箭头，复核分量直角和合加速度方向、半径切换、暂停、翻页与版面边界。

## P12 哪些加速度为零？（mk-1-4-12）

教材第 16 页想想看 1.18。用同一套频闪记录比较四种运动。在图示时间段内，速率不为零，两条曲线取圆弧，两种变速运动的速率持续增大。

| 运动 | 切向分量 | 法向分量 | 合加速度大小 |
| --- | --- | --- | --- |
| 匀速直线 | 0 | 0 | 0 |
| 匀速率曲线 | 0 | 非零 | 非零 |
| 变速直线 | 非零 | 0 | 非零 |
| 变速曲线 | 非零 | 非零 | 非零 |

1. 先看四条轨迹。每排十一个点，间隔时间相同。学生任选一个问号，说明理由后点击核对。再点可隐藏。播放或拖动显示白色速度箭头，可暂停、隐藏和复位。
2. 揭示切向分量。沿轨道量点距，前两排等距，后两排间距逐渐增大。点距直接反映区间平均速率，结合给定运动规律判定瞬时分量。
3. 揭示法向分量。比较第一、二排，速率相同，第二排速度方向在转动。直线曲率为零，圆弧的曲率为半径的倒数。
4. 两个分量互相垂直，无法相互抵消。一般情况下，变速运动的速率变化率可在孤立时刻为零，曲线也可有曲率为零的点。不要把这四个例子推广到所有瞬间。
5. 反选练习。点击左侧运动名称，将该行实际分量与题设比较。换题依次轮换四种组合，选错时分别提示检查速率或方向。

模拟取归一化时间 u ∈ [0,1]，两种弧长函数分别为 500u 和 500(0.4u + 0.6u²) 像素。直线和半径 540 像素的圆弧使用同一长度标度，箭长正比于弧长函数的导数。每次完整播放 6 秒。

### 教学与视觉参考

- [Physics Classroom 运动分类练习](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Name-That-Motion/Video/Video-Notes/VideoNotes.pdf)、[GeoGebra 切法向分解演示](https://www.geogebra.org/m/YNuuAzEj) 和 [MIT 速度转向视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/9-1/) 用于设计先读轨迹、再看箭头、最后反选的顺序。
- 参考 [马雷的连续摄影](https://www.metmuseum.org/art/collection/search/265892) 与 [Cooper Hewitt 收藏的 1968 年平面设计](https://www.cooperhewitt.org/2016/08/16/1968-logo-gold/)，以深色底和等时亮点记录运动，平行细线区分轨迹。原生 SVG 与交互均离线运行。
- 仓库根目录运行 `node courses/mechanics/kinematics-1-4/check-strobe.mjs`，检查 12 个判读结果、轨道几何、速度箭头、四轮反选、动画控制、正反翻页与投影边界。

## P13 切向分量为负，就减速吗？（mk-1-4-13）

吴百诗上册第 16 页复习思考题 1.12、1.13。承接 P10 的固定正向与 P12 的分量判断。此处用 vτ 表示有符号的速度投影，用速度矢量的模表示速率。

1. 先问负的切向分量能否独自判断减速。若切线正方向与速度相反，负的切向分量恰好意味着加速。
2. 翻转 P 点的切线正方向。绿色箭头反向，速度和加速度不变，两个投影同时变号，乘积仍为负。只在沿瞬时速度取正时，切向分量才直接等于速率变化率。
3. 在题图给出的逆时针绕行中，P 点速度与指向右焦点 O 的加速度成钝角，因此减速。也可沿焦点连线判断，此时质点正在远离 O。
4. Q 点两矢量成锐角，质点加速。由速度平方对时间求导得速率变化率等于速度和加速度的点积除以速率。速度为零时不能用这一判据。
5. 同一条椭圆上，最靠近 O 的长轴端点速率最大，最远端速率最小。两处都存在非零加速度，速率变化率为零。可追问：若换成顺时针经过同一点，判断会怎样改变？

### 示意参数与复核

- 椭圆半轴为 240、195 画布单位，焦距的一半为两半轴平方差的平方根。偏近点角 P 取 120°、Q 取 300°。夹角数值来自本页示意参数，教材只要求定性判断。箭长仅用于辨识方向。外圈刻线为装饰。
- 用平近点角随时间均匀变化的开普勒椭圆演示一周，播放周期 12 秒。用偏近点角的切向导数确定速度方向，加速度指向焦点。解题只用方向信息，无需引入引力公式。
- 在根目录运行 `node courses/mechanics/kinematics-1-4/check-folio.mjs`。检查投影反号、P 与 Q 的判读、长轴端点、沿轨迹采样的切向与指焦方向、动画暂停、内容边界及跨页往返。

### 教学与视觉参考

- [PhET 开普勒定律](https://phet.colorado.edu/sims/html/keplers-laws/1.1.4/keplers-laws_zh_TW.html)、[内布拉斯加大学轨道模拟活动](https://astro.unl.edu/naap/pos/naap_pos_sg.pdf)、[GeoGebra 椭圆演示](https://www.geogebra.org/m/EDRSvy2k)、[开普勒定律视频](https://www.youtube.com/watch?v=LjY7PiTFp0c) 和 [Physics Classroom 运动判断练习](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Name-That-Motion/Video/Video-Notes/VideoNotes.pdf) 用于设计轨道拖动、端点定位和方向判断反馈。
- 参考美国国会图书馆的[教学用太阳系图版](https://www.loc.gov/static/classroom-materials/understanding-the-cosmos-changing-models-of-the-solar-system-and-the-universe/documents/solarSystem.pdf)与[天球平面图](https://www.loc.gov/resource/g3190.ct003802/)，以及[大都会艺术博物馆星盘](https://www.metmuseum.org/art/collection/search/923639)。用细刻线、放射纹与双色方向箭头区分背景和物理量，图形及交互均为原创，可离线使用。

## P14 越往外走，转弯越慢？（mk-1-4-14）

吴百诗上册印刷页 16，复习思考题 1.14。沿运动方向取正，s 为从起点量起的弧长。

1. 先预测速率。若学生认为越往外走路程越长所以速度越大，请他比较相同时间内走过的弧长。
2. 由 s = kt 得速率为 k，切向加速度为零。每隔 2 秒标一点，沿曲线相邻两点之间的弧长都是 4 米，弦长未必相同。
3. 比较两个位置的曲率圆。圆心在局部法线上，通常不与螺旋极点重合。曲率半径反映这一点附近的弯曲程度。
4. 本页示例取速率 2 m/s。内侧 A 点的曲率半径为 3 m，外侧 B 点为 9 m。法向加速度分别为 4/3、4/9 m/s²。红箭头使用同一标度，表示加速度，箭头末端不代表曲率中心。速度方向的转动速率 v/ρ 分别为 2/3、2/9 rad/s。
5. 播放或拖动验证变化趋势。按题目通常设想，螺旋向外逐渐平缓，ρ 增大，所以法向加速度减小。题目没有给出轨道方程，单凭弧长正比于时间，无法保证任意螺旋线的曲率都单调下降。可追问：若途中又有一段急弯，哪一项加速度会变？

### 演示模型与复核

- 对数螺旋线 r = r₀ exp(bθ)，b = 0.2，r₀ 取 1/√(1+b²) 米。由 ds/dθ = r√(1+b²) 及切向角与极角之差恒定，得 ρ = ds/dθ = 1 m + bs。令 s = 2t（米、秒），得到 ρ = 1 + 0.4t。由 ρ 反求 θ，再按切向、法向绘图。每米 21 个画布单位，播放为两倍速，进度范围 0–30 秒。
- 运行 `node courses/mechanics/kinematics-1-4/check-shell.mjs`。检验五步往返、等时点数量、A/B 半径及箭长、多个时刻的圆与轨道接触及半径垂直速度、播放暂停、回到起点和前页跳转。

### 素材与设计

- [MathWorld 对数螺旋](https://mathworld.wolfram.com/LogarithmicSpiral.html)、[GeoGebra 等角螺旋](https://www.geogebra.org/m/zsHgCvq7)、[曲率圆视频](https://www.youtube.com/watch?v=d1NSiH-ilcw) 与 [Physics Classroom 圆周运动活动](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf) 用于设计参数模型、移动曲率圆、预判与定点比较。
- 参考大都会艺术博物馆的[鹦鹉螺杯](https://www.metmuseum.org/art/collection/search/193582)、[贝壳工艺品](https://www.metmuseum.org/art/collection/search/185859) 和[芝加哥艺术博物馆的 Weston 摄影资料](https://archive.artic.edu/edwards/edward-weston/)。用金色细线和青色渐变塑造贝壳内壁，肋纹仅作装饰。轨道为数学模型，未把实物贝壳当作精确曲线。图形和动画均为原创，放映无需联网。

## P15 速率和方向怎样变？（mk-1-4-15）

吴百诗上册第 16 页复习思考题 1.15，配图见第 17 页。保留原图的三个方向关系，取夹角 90°、35°、145° 作示意。教材未给出具体锐角和钝角的度数。速度均非零，沿速度方向取切向正向。

1. 先投票选出速率增大的图。速度竖直向上，只有 (b) 的加速度有向上的分量。
2. 青色箭头为平移后的切向分量。由 aτ = |a| cos θ 可知，(a) 的速率变化率为零，(b) 增速，(c) 减速。强调判断的是这个瞬间。
3. 单独判断方向。作答后显示黄色法向分量，三者均非零且向右。(a) 的加速度全部用于改变速度方向。
4. 把两个判断合起来。尤其请学生解释为什么 (c) 可以同时向右偏转和减速。仅凭 (a) 这一瞬间的垂直关系不能断言全程匀速率。
5. 拖动或演示 0° 至 180° 的夹角变化，表示不同瞬时状态的比较。采用相同的加速度长度标度，切向和法向投影分别按余弦和正弦绘制。0° 与 180° 时没有法向分量，90° 时没有切向分量。速度和加速度量纲不同，不能用箭长直接比较二者大小。

### 素材与复核

- 参考 [Physics Classroom 运动辨认练习](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Name-That-Motion/Video/Video-Notes/VideoNotes.pdf)、[GeoGebra 加速度分解动画](https://www.geogebra.org/m/B5avFf98) 与 [MIT 速度转向视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/9-1/)。按预测、分量验证、变角检验的顺序组织问题。
- [英国科学博物馆航空罗盘](https://collection.sciencemuseumgroup.org.uk/objects/co55516/aero-compass) 和 [Josef Müller-Brockmann 音乐会海报](https://www.moma.org/collection/works/6239) 为刻度、对齐与色彩设计参考。外圈橙弧随夹角变化，细刻度间隔 5°。图形用本地 SVG 绘制，放映不依赖网络。
- 在仓库根目录执行 `node courses/mechanics/kinematics-1-4/check-bearing.mjs`。核对三组方向、投票反馈、揭晓时机、九个角度的箭长与零分量、暂停续播控制、五步进退和跨页返回。
