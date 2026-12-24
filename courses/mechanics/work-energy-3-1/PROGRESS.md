# §3.1 功

P01 对应教材印刷第 44 页 §3.1.1 式（3.1）、（3.2）及参考课件第 2–3 页。以地面为参考系，假设吊运无摆动，箱体纯平动。虚线轮廓是初态，箭头从同一作用点的初始位置出发。各次比较均取匀速直线段，不讨论起停。只求绳对货箱的功。

1. 先预测水平移动时拉力做功的正负，追问“哪个力对哪个物体做功”。
2. 引入点积，辨认夹角与沿力方向的有符号投影。
3. 代入数值，区分没有拉力和拉力做功为零。
4. 改变终点高度。先预测再切换下降、水平、上升。追问“匀速上升时，拉力做正功，动能为什么没变？”引向 §3.3。

后续需安排功的标量性、单位、参考系、变力的微元与积分、功率。学校习题册第三章第 1–4 题涉及后续知识，本页只用自编判断题。

## 素材与设计

- [OpenStax · College Physics 2e](https://openstax.org/books/college-physics-2e/pages/7-section-summary) 与 [The Physics Classroom · Work and Kinetic Energy](https://www.physicsclassroom.com/Physics-Interactives/Work-and-Energy/Work-and-Kinetic-Energy) 提供恒力做功与交互比较的教学参考。这里固定拉力和水平位移，改变竖直投影。
- [苏黎世设计博物馆 · Zermatt](https://old.eguide.ch/en/objekt/zermatt/) 提供山峰剪影和色面构图参考。
- 所有场景、吊具、几何图形均为本课原创 SVG 示意，未嵌入外部媒体。

## P02 · 功的正负由什么决定？

教材第 44 页式（3.1）和（3.2）及其下方的标量说明，参考课件第 2–3 页。自编对照题接续 P01。本页固定恒力大小和位移，每个夹角代表一次独立的直线运动。只求指定恒力的功，其他力可以约束运动方向。

1. 请学生比较 60° 与 120°，先猜测功的符号和绝对值。
2. 把力投影到位移方向。正投影为 5 N，功为 20 J。引入焦耳。
3. 夹角增至 120°。投影变号，功为 −20 J。负号不表示功有方向。
4. 请学生设法得到 −40 J。拖动角度或滑块比较 0°、90°、180°。追问同样大小的正功如何实现。改变角度是在比较多次运动，不表示在一次运动中改变力。

后续先讨论功与参考系，再进入变力做功。保留学校习题册第 1–4 题到相应教学环节。

### 图形和教学参考

- [GeoGebra · Dot Product](https://www.geogebra.org/m/SvBjr8XM) 和 [PhET · Vector Addition](https://phet.colorado.edu/en/simulations/vector-addition) 提供旋转矢量、同步观察分量的交互思路。这里用独立的有符号投影标尺，避免力与位移箭头在共线时重叠。
- [Khan Academy · Work example problems](https://www.khanacademy.org/science/physics/work-and-energy/v/work-example-problems) 用于比较功的例题组织。
- [Science Museum Group · Brass protractor](https://collection.sciencemuseumgroup.org.uk/objects/co59710/brass-protractor) 的半圆刻度及 [MoMA · Cubism and Abstract Art](https://assets.moma.org/documents/moma_catalogue_2748_300086869.pdf#page=132) 中的几何构成提供造型参考。图形为原创 SVG，无外部媒体嵌入。

## P03 · 换个参考系，功会变吗？

对应参考课件第 3 页“作功与参考系有关”，承接教材印刷第 44 页式（3.2）。自编演示，学生先从地面和货梯两个视角预测，再用另一部匀速快梯检验负功。只计算货梯地板对箱子的支持力做的功。假设箱子随货梯匀速平移，接触处没有滑动，地面近似惯性系，各系轴向相同，比较同一时间段。

1. 播放 2 秒，指出箭头 N 为地板对箱子的支持力。右边虚线标记所选参考系内的初始位置。
2. 地面系中向上 4 m，支持力做功 +400 J。
3. 货梯系中位移为零，支持力依然存在，做功为零。
4. 快梯系中向下 4 m，支持力做功 −400 J。暂停后换参考系，观察时间和力不变，位移随参考系改变。若追问动能为何不变，可让学生计算重力的功，合力做功在本例三系中均为零。

取向上为正。观察者相对地面的速度为 u，则 Δy = (2 m/s − u)t，支持力的功为 100 N × Δy。每米对应 50 个逻辑像素，楼体和导轨相对观察者同步平移，日轮按远景处理。下一页进入变力做功和微元分割。

### 参考与原创说明

- [SFU · Frames of Reference](https://www.sfu.ca/phys/demos/audiovisual/avframesofref.html)、[NTNU · Relative Motion](https://www.compadre.org/portal/items/detail.cfm?ID=1147) 与 [PhET · The Moving Man](https://phet.colorado.edu/en/simulations/moving-man) 提供换视角、时间回放与读数联动的教学思路。
- [美国国会图书馆 · 曼哈顿天际线摄影](https://www.loc.gov/pictures/item/2018700450/) 和 [Stan Galli · New York](https://www.loc.gov/item/2007676183/) 提供城市轮廓与海报色面参考。
- 货梯、城市、标线和时间演示均为原创矢量示意，无外部媒体嵌入。

## P04 · 变力做功与微元法

教材印刷第 44 页式（3.3）至（3.7），参考课件第 4–8 页。自编圆弧例题。固定光滑圆轨道提供法向约束，只求沿运动方向的 2 N 切向力做的功。它的方向在变，故不能当作恒力。

1. 先问 8 J 为什么偏小。起点处力方向上的投影只有 4 m，实际每一步都沿当时的力前进。
2. 沿弧走，连弦求位移。指出段首力和弦并不平行，勿把弦长当成沿力的投影。
3. 让学生依次点 1、2、4、8、16、32。各段对应的圆心角为 π/(2n)，弦在段首切线上的投影为 R sin(π/(2n))，故近似功为 8n sin(π/(2n)) J。程序逐段做点积，可用此式独立检验。由下方趋近是本例的特性。
4. 一般情形取分割中最大弧长趋于零，ds 为元位移的大小，L 指定从 a 到 b 的路径。青色元位移箭头为辨识而平行错开。回到本例，弧长为 2π m，功为 4π J。追问若只保留法向力，它做多少功？

### 素材与设计

- [GeoGebra · Line Integral](https://www.geogebra.org/m/FhFxm9Dx) 和 [MIT OCW · Example: Line Integrals for Work](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/3.-double-integrals-and-line-integrals/part-b-vector-fields-and-line-integrals/session-59-example-line-integrals-for-work/) 启发分段操作与投影提问。
- [美国国会图书馆 · Urania’s Mirror](https://www.loc.gov/pictures/item/2013645050/) 与 [Cooper Hewitt · Herbert Bayer](https://www.cooperhewitt.org/publications/herbert-bayer-inspiration-and-process-in-design/) 提供星图刻线与几何版式参考。象限仪图形与计算交互均为原创，离线运行，无外链素材依赖。

## P05 · 从速度到功

采用《第三章 功和能》课件第 7–9 页原题，承接 P04 的线积分。以地面为惯性系，i、j 分别沿 x、y 正方向，式中物理量取 SI 数值。图为模拟，位置等比例，速度、力各用独立比例。

1. 从速度读方向。每隔 0.10 s 曝光一次，轨迹 x = 4t³/3，y = 16t。纵向间隔相同，横向间隔渐大。先让学生预测合力方向。
2. 求导得合力，再展开点积。F_y = 0，故虽有纵向位移，合力只通过水平分量做功。
3. 从 y 确定时刻，从 v_x 求 dx。追问把 16、32 直接写在对时间的积分号上会错在哪里。
4. 积分得到 1200 J。拖到 1.50 s，累计 325 J（27.1%），余下 875 J。随 t 增大，水平力和水平速度都增大，单位时间内做功更多。后续安排合力功的可加性及功率。动能差仅用于程序独立验算。

### 素材与设计

- [MIT OCW · Parametrized Curves](https://www.ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/pages/unit-4-techniques-of-integration/part-c-parametric-equations-and-polar-coordinates/session-81-examples-using-parametrized-curves/) 和 [GeoGebra · Work along a curve](https://www.geogebra.org/m/fnCKwmTP) 启发用时间控制曲线上的采样点。
- [Science Museum Group · Marey 的连续摄影机](https://collection.sciencemuseumgroup.org.uk/objects/co18358/chronophotographic-camera) 启发等时曝光。[Letterform Archive · Bayer’s World Geo-Graphic Atlas](https://exhibitions.letterformarchive.org/bauhaus/walkthroughs/bayer-s-world-geographic-atlas) 提供网格、刻度及对照图参考。全部图形和交互为原创，无外部媒体依赖。

## P06 · 合力的功

对应《第三章 功和能》第 10 页第 3 点。自编雪橇例题，衔接 P05 的合力功。以地面为参考系，雪橇按质点处理。三次独立实验均有足够的向右初速度，可滑完 4 m。图中四个力采用 2.5 px/N，位移箭头独立标示方向。上图是场景插画，下图是受力图。

1. 观察四个力与位移的夹角。重力与支持力做功各为零，但大小不同。绳向上提了 30 N，故支持力只有 70 N。
2. 拉力做 160 J，摩擦力做 −80 J。功为标量，保留正负号直接相加。
3. 先合成，竖直分量相消，水平方向余 20 N。再算功，与前一步对照。
4. 在同一参考系、同一质点的同一段实际路径上，利用点积和积分的线性性，先拆开每一小段的点积，再分别积分。不能撤去其他力后重新求轨迹。切换摩擦力 20、40、50 N。总功为 80、0、−40 J。最后一次向右滑行却减速。追问做同样的功，用时不同有什么区别？下一页引入功率。

### 素材与设计

- [OpenStax 第七章习题](https://openstax.org/books/university-physics-volume-1/pages/7-problems) 与 [Khan Academy 摩擦功例题视频](https://www.youtube.com/watch?v=YvacYWgygaA) 提供分力功与总功对照的参考。[PhET 力与运动](https://phet.colorado.edu/en/simulations/forces-and-motion-basics?locale=en) 启发保持其余条件不变时切换摩擦力。
- [极地雪橇影像](https://www.freezeframe.ac.uk/collection/photos-british-antarctic-expedition-1910-13-ponting-collection/p2005-5-1287)、[Rockwell Kent 的格陵兰峡湾作品](https://www.clevelandart.org/art/1960.203) 为雪橇结构、山脊和明暗关系提供参考。雪原全景与矢量图为原创，无第三方媒体嵌入。

## P07 · 平均功率与瞬时功率

原课件第 10 页第 4 点。接 P06 的做功快慢问题，回到 P05 的质点，复用 trace.js 的 stateAt。地面参考系，所有式子按国际单位制取数值。纵轴为从 t = 1 s 起合力累计的功，不是功率。

1. 先认坐标。全段的割线斜率为 1200 W。强调 1 W = 1 J/s，瓦特是功率单位。
2. 读出中点的累计功 325 J，后半秒的增量为 1200 − 325 = 875 J。两段平均功率为 650 W 和 1750 W。追问中间时刻的功率是否必等于全段的平均功率。
3. 保持左端不动，依次选择 0.50、0.20、0.05、0.01 秒。尖标指向相邻取样点；选“极限”换成实线切线。图中演示从右侧逼近，函数可微。极限为 1080 W。不能直接把零代入分母。
4. 在 1.50 s 处独立检验：120 N × 9 m/s = 1080 W。拖动时刻，比较速度水平分量与切线斜率。力和速度指向成锐角、直角、钝角时，功率依次为正、零、负。回扣 P06 的摩擦力。下一节 §3.2 转向重力做功。

### 素材与设计

- [OpenStax · Power](https://openstax.org/books/college-physics/pages/7-7-power)、[Flipping Physics · Power and Calculus](https://www.flippingphysics.com/power-calculus.html)、[GeoGebra · 割线和切线](https://www.geogebra.org/m/WSEQNNJW) 与 [Power Simulator](https://physicsfundamentalsinfo.com/labs/power-simulator) 为功率定义、取样间隔和读数联动提供参考。
- [Tektronix 历史资料](https://vintagetek.org/wp-content/uploads/2021/05/75-Historic-Pages-Commemorating-Tek-75th.pdf) 和 [MoMA 信息设计展](https://www.moma.org/calendar/exhibitions/5926) 启发刻度网格、荧光色曲线及图文对读。曲线与取样图形均由原题函数生成，无第三方媒体依赖。
