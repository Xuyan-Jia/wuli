# §1.2 质点的位移、速度和加速度

## P01 跑了一圈，位移有多大？

承接 §1.1 末页的“同一位置可对应不同时刻”。以地面为参考系，忽略跑者尺寸。依次提问、投票、显示位移、回到起点。按右键推进，左键回看。

- 起点 A。先预测回到 A 后的位移。
- 半圈。黄线长度为 200 m，先让学生指出哪个方向是位移方向。
- 连接 A、B。白箭头从初位置指向末位置，大小为直道间距 80 m。位矢之差与坐标原点的选择无关。
- 一圈。路程 400 m，位移为零矢量。追问能否据此判断冲线瞬间的速度。

跑道是理想几何模型。两段直道各长 200 − 40π m，两段半圆弧各长 40π m。绘图比例 3.65 逻辑像素每米，外道宽度为装饰性示意，动画时间不代表比赛计时。

## P02 路线不同，位移相同

**教学目标**

1. 将位移理解为位置矢量的增量，而不是质点走过的轨迹长度。
2. 能用起点、终点和矢量箭头区分位置矢量、位移矢量与路程。
3. 理解位移只由初、末位置决定；改变运动路径或坐标原点，不改变位移。
4. 理解路程是标量，且始终满足 \(\Delta s\geq |\Delta\boldsymbol r|\)。

**课堂节奏**

- 第 0 拍：先让学生切换直线、沿街道、绕行三条路线。三个路线共享 P、Q 两个端点，路程由几何路径计算。
- 第 1 拍：显示 \(\boldsymbol r_P\)、\(\boldsymbol r_Q\) 和从 P 指向 Q 的 \(\Delta\boldsymbol r\)。
- 第 2 拍：此时可以平移原点。揭示 \(\Delta\boldsymbol r=\boldsymbol r_Q-\boldsymbol r_P=\overrightarrow{PQ}\)。
- 第 3 拍：对比路径长度和位移大小。只有沿直线且不改变方向时，路程才等于位移大小。
- 交互：点击“平移原点”。位置矢量随原点改变，位移矢量保持不变。引导学生说出“两个位置矢量同时减去同一个平移量，其差不变”。

**物理核对**

- 吴百诗《大学物理（上册）》2019 彩色版，第一章 §1.2.1，印刷页 4–5（上传 PDF 第 17–18 页）；重点核对式（1.7）、图 1.4、图 1.5，以及“位移与路程不同”“位移不依赖坐标原点”的论述。
- 参考课件《第一章 质点运动学.pdf》第 21–23 页：位移定义、位移的大小与方向、位移和路程的区别。
- 示意图采用统一比例：每个网格间隔 100 m；P=(−320,160) m，Q=(280,410) m（相对 O）。故 \(|\Delta\boldsymbol r|=\sqrt{600^2+250^2}=650\,\mathrm m\)。三条路线分别为 650 m、850 m、1050 m。路线长度由 SVG 几何计算，不代表真实道路测量。

## 教学素材检索

**教材、课程与交互资源**

- [OpenStax University Physics Vol. 1 §4.1 Displacement and Velocity Vectors](https://openstax.org/books/university-physics-volume-1/pages/4-1-displacement-and-velocity-vectors)：位置矢量、位移矢量及其分量表达。
- [OpenStax College Physics §2.1 Relative Motion, Distance, and Displacement](https://openstax.org/books/physics/pages/2-1-relative-motion-distance-and-displacement)：用真实出行路线说明路程与直线位移的区别。
- [MIT OpenCourseWare 8.01SC · 1.3 Displacement Vector in 1D](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-1-kinematics/1-3-displacement-vector-in-1d/)：本科课程视频与文字定义。
- [PASCO · Investigation 3A: Displacement](https://www.pasco.com/curriculum/essential-physics/BookInd-1263)：一维与二维位移交互练习，包含移动坐标原点的活动。
- [Distance vs Displacement MicroSim](https://dmccreary.github.io/intro-to-physics-course/sims/distance-displacement/)：p5.js 交互模拟，比较实际路径与端点连线。
- [PhET · The Moving Man](https://phet.colorado.edu/en/simulations/moving-man)：位置、速度、加速度与图像的交互模拟，作为后续速度页的教学资源。
- [The Physics Classroom · Distance vs. Displacement](https://www.physicsclassroom.com/Physics-Video-Tutorial/Kinematics/Distance-vs-Displacement/Learning-Tools)：视频、讲义和例题。
- [Universitat Politècnica de València · Position and Trajectory Vector](https://www.youtube.com/watch?v=aS6nSRKtoxw)：从参考系、位置矢量过渡到轨迹和位移的短视频。

**平面设计与视觉艺术参考**

- [Smithsonian Cooper Hewitt · Otl Aicher, Münich Olympics (1972)](https://www.si.edu/object/munich-olympics%3Achndm_1997-19-167)：网格、图形符号和系统化信息层级。
- [SFMOMA · Otl Aicher: München 1972](https://www.sfmoma.org/exhibition/otl-aicher/)：统一网格、动态配色和图形语言如何形成完整视觉系统。
- [London Museum · How Harry Beck revolutionised the Tube map](https://www.londonmuseum.org.uk/collections/london-stories/harry-beck-revolutionised-the-tube-map/)：将复杂路线抽象为易读图解的设计方法。
- [Inventory Press · Bruno Munari, Design and Visual Communication](https://www.inventorypress.com/product/bruno-munari-design-and-visual-communication)：以客观、清晰的视觉传达组织图像、运动和文字。
- [NASA · Apollo Mission Flight Plan](https://science.nasa.gov/resource/apollo-mission-flight-plan-1967/)：科学任务路线图的线条、标记和信息编排参考。

本页的地图、路径、箭头、坐标网格和动画均为原创 SVG/JavaScript。外部素材用于教学研究与视觉方法参考，不直接复制第三方图片或视频。页面不依赖放映时联网。

## 后续核对

P02 完成位移的定义、路径依赖性与坐标原点不变性。后续页面继续处理位移大小与位矢大小变化的区别、平均速度、瞬时速度、速率及加速度，避免在本页提前塞入导数内容。

## P03 半径不变，位移就为零吗？

吴百诗《大学物理》上册印刷页 5，式（1.8）。接 P02 的位矢差，固定圆心作原点，选择半径 5 m 的圆周。先预测，四分之一圈比较两条半径，半圈观察直径，最后用滑块挑战“找出位移大小等于半径的转角”。取 0° 到 180°，唯一答案 60°。白箭头表示位移，黄色为轨迹，青色为位矢。近半圈时淡出青色避免箭头重叠。星轨仅作背景，动画时间不表示角速度。

- 位矢大小的变化为末半径减初半径，可以为负。位移大小是先作矢量差再取模，非负。本例读数分别为 0 和 2R sin(θ/2)。下一页讨论平均速度。
- 交互参考 [GeoGebra 圆周运动演示](https://www.geogebra.org/m/chJsggZx)、[圆周运动位置与速度矢量视频](https://www.youtube.com/watch?v=S9_Oe51XkVY) 和 [The Physics Classroom 圆周运动活动](https://www.physicsclassroom.com/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion)。用角度控制与目标值挑战检验预测。
- 视觉参考 [NASA 北天星轨](https://science.nasa.gov/image-article/apod-1998-september-12-star-trails-in-northern-skies/) 与 [古根海姆馆藏康定斯基作品](https://prints.guggenheimstore.org/feature/vasily-kandinsky)。用不同亮度与弧长组织同心线条，原创 SVG 绘制，离线运行。
- 延用教师 P01、P02 手工排版中的 KaTeX Main 数字、点名和单位。新页正文内的数学符号用 KaTeX。

## P04 平均速度与平均速率

吴百诗《大学物理》上册第 5 页式（1.9）。固定池岸参考系，以 A 为原点、向右为正。先让学生投票，再按右键分步比较白箭头与黄线。泳者此刻向左游，从出发到此刻的平均速度却向右，这是引出瞬时速度的关键。

去程 50 m，回程 x m。为看清折返，两条路线在图中错开，实际沿同一直线运动。挑战环节设速率恒为 2 m/s，忽略转身时间。总用时 (50+x)/2 秒，平均速度的水平分量为 2(50−x)/(50+x) m/s。先预测再拖动，回程 0、30、50 m 分别对应 2、0.5、0 m/s。平均速率始终为 2 m/s。加问：回到起点后再休息 10 秒，以这一刻为终点，平均速率降到 100/60 m/s，平均速度仍为零。

- 教学参考 [游泳折返视频题](https://www.youtube.com/watch?v=9yd4hAnH6B8)、[ComPADRE 平均速率与平均速度交互](https://www.compadre.org/portal/items/detail.cfm?ID=7253)、[OpenStax 3.2](https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed)。改编为先预测再拖动的回程挑战，数据自拟。
- 视觉参考 [霍克尼泳池版画](https://geistmc.com/our-artists/david-hockney/series/pool-prints/) 的水面线条与 [Poster House 慕尼黑奥运会海报展](https://posterhouse.org/wp-content/uploads/2024/04/PH_Exh_Munich-Olympics_Archive.pdf#page=21) 的运动图形和色彩分区。泳者、浮标和水面均为原创 SVG，水纹支持减少动态效果，放映时无需联网。

## P05 瞬时速度

教材第 5–6 页，式（1.10）与图 1.6。从上一页游泳往返的平均速度为零追问，运动员在途中静止了吗？换用网球的光滑轨迹，避免在理想化瞬时折返点求导。

1. 频闪间隔 0.08 s。让学生在 P 处用手比出速度方向。
2. 初始间隔 0.80 s，两点等高。蓝箭头代表平均速度，虚线沿割线。位置和速度采用不同标尺。
3. 自动缩到 0.20 s，再让学生寻找平均速度大小超过 4.9 m/s 的最大滑块读数（0.02 s）。间隔为 0.01 s 时读数约 4.96 m/s，不能当作极限值。
4. 橙箭头表示极限速度，沿切线向右上方。以 P 为原点，位置为 (3τ, 4τ−5τ²)，使用国际单位制。平均速度为 (3,4−5Δt)，取极限得到 (3,4)，瞬时速率为 5 m/s。s 为累计路程。演示只取正间隔，模型在 P 处可导。若速度为零，不能给零矢量指定方向。

教学借鉴 [MIT OCW 二维瞬时速度](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/3-1/)、[PhET 二维运动](https://www.compadre.org/portal/items/detail.cfm?ID=6095) 和 [3Blue1Brown 导数演示](https://www.3blue1brown.com/lessons/derivatives/)，将向量、时间滑块与逼近目标结合。视觉借鉴 [MIT 埃杰顿频闪摄影资料](https://ocw.mit.edu/courses/ec-050-recreate-experiments-from-history-inform-the-future-from-the-past-galileo-january-iap-2010/3cb4bd1fdb1a2429a1024722922dd3f0_MITEC_050IAP10_lec01.pdf) 和 [大都会艺术博物馆藏莫霍利-纳吉光影作品](https://www.metmuseum.org/art/collection/search/265197)。图像与动画为本地原创 SVG，无外部运行依赖。

## P06 速率不变，有加速度吗？

教材上册第 6 页 §1.2.3，式（1.11）、（1.12），图 1.7。接 P05 速度沿切线的结论。先重放赛车过弯，投票判断加速度是否为零。下一步显示两条等长的切向速度，再将末速度平移至初速度起点，让学生指出差矢量的方向。选左上意味着把减法做反了，右上对应矢量和。选对后显示红箭头，按右键计算平均加速度。

地面参考系，俯视图向右、向上为正。四分之一圆弧长 80 m，速率 20 m/s，用时 4 s，演示用 2.2 s 压缩播放。两个速度分别为 (0,20) 与 (20,0) m/s。速度增量大小为 20√2 m/s，速率变化为零。平均加速度为 (5,−5) m/s²，只描述整段时间。追问若只观察入弯后很短一段时间，红箭头的方向会怎样变化？下一页引入瞬时加速度。

- [MIT 圆周运动加速度方向视频](https://www.youtube.com/watch?v=l_NW5pPXhg4)、[Physics Classroom 互动练习](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf?lang=en-US)、[GeoGebra 轨迹与速度矢量](https://www.geogebra.org/m/uxsjhpzr)。把切向速度、矢量平移和方向判断做成可重复的课堂练习。
- [Géo Ham 1936 摩纳哥大奖赛海报](https://classicvintageposters.com/1936-monaco-grand-prix-fine-art-print-poster-ap6755/) 与 [古根海姆藏康定斯基《构成八号》](https://www.guggenheim.org/artwork/1924)。取赛车海报的色彩分区和几何构图中的圆弧、斜线节奏。赛车、赛道、箭头及运动均为原创 SVG 和 JavaScript，离线可用。

## P07 瞬时加速度

吴百诗上册第 6 页式（1.13）、（1.14）。沿用 P06 的圆弧和初末速度。把 P、Q 当作光滑圆周上的采样点，以地面为参考系，直道不参与计算。

1. 复习整段 4 s 的平均加速度，蓝箭头向右下。先猜 P 点的瞬时加速度方向。
2. 固定 P，把观察间隔从 4.0 s 调到 0.1 s。挑战学生找出让读数超过 7.80 m/s² 的最长可选间隔（1.0 s）。留意 0.1 s 的平均值为 7.853 m/s²。
3. 取极限，方向水平向右。给出速度的一阶导数和位矢的二阶导数，瞬时值为 7.854 m/s²。滑块只演示正间隔，零处使用解析极限。
4. 切换为经过时间，沿弯道寻找加速度竖直向下的位置。黄箭头与橙箭头各按自己的比例绘制。这里速率恒定而速度在变，不能把速率的导数当作加速度大小。

教师核算：速率 20 m/s，角速度 π/8 rad/s。观察间隔 h 内，速度增量的模为 40 sin(πh/16)，除以 h 后取极限为 5π/2 m/s²。平均加速度相对向右方向向下偏转 πh/16。最后一拍分别显示切向速度和径向加速度，数值测试用速度分量独立计算。

- [MIT 二维瞬时加速度视频](https://www.youtube.com/watch?v=sgymEX-4FxE)、[UCSD 匀速圆周运动模拟](https://ptsai.physics.ucsd.edu/Phys1_Sim_1A_CircularMotionBasic_SimCode01.html)、[Physics Classroom 课堂活动](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf?lang=en-US)。借鉴时间区间收缩、成对矢量和目标值挑战。
- [赛车遥测图](https://docs.motorlytics.com.au/telemetry/g-force/) 与 [史密森学会藏 Beethoven 平面设计](https://collections.si.edu/search/detail/edanmdm%3Achndm_2019-22-6)。以同心圆和刻度显示固定圆心，保留 P06 赛车造型。图形和交互均在本地实现，放映无需联网。

## P08 减速过弯，加速度朝哪儿？

吴百诗上册第 6 页思考题 1.6。接上一页匀速圆周运动，先请学生在 P 点画加速度，保留答案。观察 Q 点速度，平移箭头后按末速度减初速度作图。最后固定 P 点的轨迹和瞬时速度，分别选择减速、速率不变、加速。再次作图并解释为什么“减速”不能推出“加速度与速度反向”。

在国际单位制中取 y=x²/4，P=(0,0)，Q=(1,1/4)。水平速度为 3−1.5x+0.5x²，竖直速度为水平速度乘 x/2。两点速度分别为 (3,0)、(2,1)，差为 (−1,1)。当 Q 趋近 P 时，由链式法则得 P 点加速度 (−4.5,4.5)。最后的对照实验把水平分量改为 0 和 +4.5，竖直分量保持 +4.5。速度标尺每 m/s 对应 70 px，加速度另用统一标尺。不要用一个有限时间内的速度差直接代替瞬时加速度。

一般证明可在轨迹上选取切线水平、凹侧向上的局部坐标系。对光滑曲线 y=f(x)，切点处 f′=0，若曲率非零、速率非零，则竖直加速度 f″(x)·(dx/dt)²>0。加速度朝向凹侧，但未必沿法线。静止点、拐点等需另行判断。此页只作几何理解，后续自然坐标再推一般公式。

- [GeoGebra 参数曲线上的速度与加速度](https://www.geogebra.org/m/W7yHR8Er)、[切向与法向加速度视频](https://www.youtube.com/watch?v=LQNC7klG0F8)、[Physics Classroom 矢量合成练习](https://www.physicsclassroom.com/getContentAsset/e84519e7-a47a-4bb6-b951-111926d58bf9/a7b0f33b-0cd6-405f-bda0-c4264cc9ff84/vectoradditioninteractive.pdf?language=en)。借鉴移动矢量、先作图后核对和控制变量的交互方式。
- [惠特尼美术馆 Calder《Big Red》](https://whitney.org/collection/works/2826) 与 [MoMA 米罗展览图录](https://www.moma.org/documents/moma_catalogue_1933_300062190.pdf)。用悬置的色块、弧线和留白组织画面。轨迹、向量和动画均为原创，离线可用。

## P09 终点相同，平均速度相同吗？

吴百诗上册第 6 页思考题 1.5。以桌面为参考系，观察唱片上距转轴 R 的标记点。转盘周期为 T，演示中每半圈用时 0.95 s，真实计算保留符号。将唱片上黄点与空间中固定的 A、B 位置分开说明。首圈黄色，第二圈青色覆盖，弧线重合但路程累加。

先请学生预测，分别点击半圈与一圈半，再比较一圈与两圈。四个按钮可直接跳转，重复点击重放；选择两圈显示完整对照表。关闭动态效果时直接显示终点。

| 时间 | 路程 | 位移 | 平均速度大小 | 平均速率 |
|---|---|---|---|---|
| T/2 | πR | 向右 2R | 4R/T | 2πR/T |
| T | 2πR | 零 | 0 | 2πR/T |
| 3T/2 | 3πR | 向右 2R | 4R/(3T) | 2πR/T |
| 2T | 4πR | 零 | 0 | 2πR/T |

挑战学生找出两组终点相同的运动，解释为何第一组平均速度不同，第二组却相同。追问每次到达 B 点时的瞬时速度方向和加速度方向（分别向下、向左），回扣切线与凹侧。

- 教学参考 [GeoGebra 平均速度与速率](https://www.geogebra.org/m/bkertx8x)、[圆周运动例题视频](https://www.youtube.com/watch?v=b6YbqxgK8B0)、[路程与位移演示](https://www.youtube.com/watch?v=B3qWCi9gdFE)。将端点对照和运动回放改编为四组选项的课堂预测活动。
- 视觉参考 [唱片沟槽显微摄影](https://ugsmag.com/vinyl-record-grooves-under-an-electron-microscope/)、[MoMA 馆藏 Musica Viva 海报](https://www.moma.org/collection/works/7233) 和 [Blue Note 唱片封面设计史视频](https://www.youtube.com/watch?v=kY_twIwMCOA)。用同心刻纹、双色台面和左右分栏组织信息，唱片与动画均为原创 SVG，离线可用。

## P10 离车站远了多少？

吴百诗《大学物理》上册第 6 页思考题 1.4。沿用西安站、碑林和大雁塔三个地名，另设直角三角形，图中距离仅供计算，不能用来导航。

1. 先投票。游客到车站的距离从 3 km 变为 5 km，能否说位移大小是 2 km？请学生指认两条虚线和红箭头各表示什么。
2. 再计算。两次测距相减得到 2 km，而由直角关系得到 BD = √(5² − 3²) km = 4 km。
3. 找零挑战。保持 B、D 不动，每次任选一个固定原点比较两端。滑至中点正上方，两段虚线等长。继续向右，距离变化为负，位移仍向右且大小不变。追问所有等距原点的轨迹。
4. 将原点选在 B 侧延长线上，距离增加量等于位移大小。反向追问若原点在 D 侧延长线上会怎样，引出 |OD − OB| ≤ BD，并用两次三角不等式证明。

- 教学设计参考 [Physlet 位移矢量动画](https://www.compadre.org/Physlets/mechanics/ex3_1.cfm)、[PhET 矢量相加](https://clixplatform.tiss.ac.in/phet/en/simulation/vector-addition.html)、[位置与位移视频](https://www.youtube.com/watch?v=QSTJYXIJ47A) 和 [Waterloo 讲义](https://ece.uwaterloo.ca/~ne112/Lecture_materials/Course_text.1.pdf#page=78)。把移动、观察、预测改成只改变测距原点的实验。
- 取景参考 [碑林全景](https://www.360cities.net/zh/image/xi-an-beilin-museum-6-shaanxi-province)、[大雁塔照片](https://commons.wikimedia.org/wiki/File%3AXian%2C_Big_Goose_Pagoda_%286169636399%29.jpg)。结合[长安图碑](https://www.csgpc.org/detail/8013.html)的线刻和[中国国家博物馆绘画展](https://www.chnmuseum.cn/portals/0/web/zt/202109bhqf/)的山水层次，将建筑压在图下方，保留测距线的活动空间。插画和交互均为本地原创，放映无需联网。
