# 第二章 牛顿运动定律

首页与目录已建立。§2.1 已接入放映，P01 为气垫桌思想实验。§2.2、§2.3、§2.4 已接入放映。节名依据吴百诗主编《大学物理》彩色版修订本 B 上册目录，第 26、29、33、38 页。

## 目录思想实验

地心惯性系近似下把地球视为固定球对称天体。初始切向速率取圆轨道速率。令 θ = vt/R，拖动时间使 θ 从 0 到 1 弧度。保留引力时沿圆周前进，撤去引力时沿初始切线匀速前进。两者在同一时间内走过的路程相同。地球与卫星为示意，光晕标记共同起点。

封面为悟理原创 SVG。云纹由程序生成，未嵌入外部影像或第三方代码。设计参考如下。

- [滑铁卢大学 Newton’s Mountain](https://mjhudson.uwaterloo.ca/teaching/newtons-mountain.html) 提供水平发射与绕行的问题背景。
- [PhET Gravity and Orbits](https://phet.colorado.edu/files/guides/Activities/GravityAndOrbits-AnnotatedActivity.pdf) 启发了保留、撤去引力的对照。这里同时显示两种预测。
- [NASA Viewing Earth’s Limb](https://science.nasa.gov/earth/earth-observatory/viewing-earths-limb-3338/) 用于观察地球边缘的大气亮带。
- [芝加哥设计档案 World Atlas](https://chicagodesignarchive.org/project/2b-4) 用于研究图版与文字的分工。

## §2.1 牛顿运动三定律

### P01 撤去推力后，滑块会慢下来吗？

教材第 26 页 §2.1.1。先请学生预测等时间隔的位移，再看理想模型的频闪图，最后说明竖直方向受力平衡。取地面为近似惯性系。气垫桌水平，滑块视为质点，忽略阻力。零时刻撤去推力，之后不再接触。由合力为零预测运动，不能用模拟结果证明定律。

从 0 到 1 s，每 0.2 s 留下一个位置，共六个。最亮的圆盘表示当前滑块，暗色为过去的曝光。可在第二步重放、暂停、拖动回看。首尾中心相隔 1240 个逻辑像素，等时间隔的位移均为 248 像素。时刻与位置共用同一参数。

原创 CSS 和 SVG 示意图，未嵌入第三方素材。教学与艺术参考如下。

- [气垫上的运动演示](https://www.youtube.com/watch?v=GJw_NoELOCM) 用气垫减小摩擦。真实气垫仍有阻力，课堂图采用理想化。
- [PhET 力与运动基础](https://phet.colorado.edu/en/simulations/forces-and-motion-basics/presets?locale=en) 借鉴撤力后观察速度的交互思路。
- [MoMA 馆藏 Edgerton 频闪摄影](https://www.moma.org/collection/works/51957) 以多次曝光让时间间隔可见。
- [古根海姆 Kandinsky 展览资料](https://www.guggenheim.org/wp-content/uploads/2021/10/guggenheim-press-kit-vasily-kandinsky-around-the-circle-20211005.pdf) 借鉴深底、透明圆形和光泽对比。

P02 从阻力过渡到理想化。后续覆盖惯性系、质点平衡及分量式、动量形式与恒质量形式的第二定律、第三定律和受力对象辨析。学校习题第二章第 1 题需要简谐运动的加速度与受力分析，留待第二定律之后核对原式再安排。

### P02 如果阻力消失了呢？

对应教材第 26 页 §2.1.1 的理想化方法、参考课件第 17 页。先从 P01 真实滑块的减速追问阻力，再比较球心回升高度，调缓右坡，最后单独讨论水平极限。P03 正式表述第一定律。

- 有损耗的回升高度只作定性示意。无损耗时取均匀重力场和刚性轨道，小球从静止开始纯滚动，无滚动损耗。折返时平动与转动同时停止。课堂上用实验趋势外推，避免以预先写入程序的规律作为实验证明。
- 虚线表示球心等高线和较陡坡上的球心轨迹。球心沿切线与圆弧运动，轨面沿法线偏移一个球半径。13° 至 35° 用于显示有限折返点。水平时无有限折返点，右侧淡色球为等时间隔的位置。水平无限延伸是局部惯性系的理想模型。
- 可先请学生在屏幕上指出预期折返点，再拖动滑杆核对。请学生解释为什么仅由“路程越来越长”还不能断言速度恒定，引导他们检查水平段的合力。

本页图形由章节代码原创绘制。参考了[双斜面论证](https://scholars.luc.edu/ws/portalfiles/portal/40194435/Galileos%20Contribution%20to%20Mechanics.pdf)、[双坡演示视频](https://www.youtube.com/watch?v=0grNYi81MEE)、[PhET 滑板公园](https://phet.colorado.edu/en/simulations/energy-skate-park)的轨道调节与高度比较、[伽利略博物馆斜面仪](https://catalogue.museogalileo.it/object/InclinedPlane.html)的器械结构和 [El Lissitzky 的 Proun](https://www.moma.org/collection/works/65155) 的斜线构图。本图为思想实验示意，不复原历史仪器。

### P03 牛顿第一定律

对应吴百诗教材第 26 页与参考课件第 17 页。列车题为原创课堂判断题。学生先选观察者，再比较同一箱子的速度与合力。问静止还是运动时，要求先说相对于谁。可把时间拖到两端，再选择另一参考系。

1. 近似以地面为惯性系，车厢相对地面沿水平直线匀速平动。忽略振动和气流，箱子与车厢相对静止。两系在计时中点重合，车厢系中地面位移与地面系中车厢位移反号。图为侧视示意，太阳视为远景。
2. 以箱子为质点。重力和支持力作用于同一物体，二者平衡，不能当作第三定律的作用力与反作用力。直接指出「合力为零」并不要求每一个力都等于零。
3. 强调第一定律既说明惯性系的存在，也说明合力为零时速度矢量不变。一次观察不能判定某参考系为惯性系，需对任意自由质点成立。此处采用牛顿力学近似。
4. 质量量度惯性，惯性不是物体受到的一种力。P04 以纸灯引出质点平衡及其分量式。

原创 SVG 山谷和车厢。课堂设计参考 [OpenStax 第一律](https://openstax.org/books/university-physics-volume-1/pages/5-2-newtons-first-law)、[UCI 列车参考系讲义](https://webapps.ps.uci.edu/~cyu/p51A/LectureNotes/Chapter1/html_version/Chapter1.html)、[The Physics Classroom 受力教学活动](https://www.physicsclassroom.com/class/newtlaws/Lesson-1) 与[惯性教学视频](https://www.youtube.com/watch?v=cBUf-QGrK2I)。色块、远山和横向构图参考美国国会图书馆的[铁路旅行海报](https://www.loc.gov/item/2018646001/)与[落基山列车图](https://www.loc.gov/pictures/item/2011645309/)。未嵌入第三方图像或音视频。

### P04 质点的平衡条件

对应教材第 26 页式（2.1）、（2.2）。上一页的行李箱有两个平衡力，这一页增加到三个。纸灯题为原创课堂判断题。习题册第 3 题涉及电梯与滑轮，留到第二定律后处理。

1. 纸灯、吊环和挂饰整体视为质点。两轻绳对称，夹角均从水平线量起。请学生判断每根绳的拉力是不是灯重的一半。
2. 近似取地面为惯性系，列平衡矢量式和三分量式。先于讨论具体的坐标投影说明三个力都在纸面内，垂直纸面的分量分别为零。
3. 取水平向右为 x 正方向，竖直向上为 y 正方向。两拉力的水平分量抵消，竖直分量各为 6 N。30° 时每根绳的拉力为 12 N。
4. 拖动滑杆比较一组独立的静止构型。力矢量按每牛顿 14 个逻辑像素绘制，读数保留一位小数，几何计算使用未舍入值。倾角 15° 至 60°。趋近水平时所需拉力趋于无穷，完全水平时没有有限拉力可使灯平衡。仅作理想模型讨论。

图形为原创 SVG。参考 [OpenStax 受力分析](https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws)、[交通灯静力学演示](https://www.youtube.com/watch?v=8DDEtDuw4zM)的角度辨别和 [PhET 矢量相加](https://phet.colorado.edu/en/simulations/vector-addition) 的分量显示。灯罩取材于[野口勇纸灯](https://www.moma.org/collection/works/2728)的透光结构，水面与夜色借鉴[广重两国桥夜景](https://collections.artsmia.org/art/64859/fireworks-at-ryogoku-bridge-utagawa-hiroshige)的明暗层次。未嵌入外部作品。

下一页转入牛顿第二定律。先问合力不为零时运动状态怎样改变，再引入动量及其变化率。

### P05 牛顿第二定律

对应教材第 26 页图 2.1、式（2.3）和（2.4），以及原课件第 18–20 页。从上一页的合力为零过渡到只受重力的小球。先让学生预判速度箭头会不会转到竖直方向。

1. 近似取地面为惯性系。对恒质量小球，初速度水平向右 10 m/s，重力加速度取 10 m/s²。画面以四分之一速度演示前 1 s，每 0.2 s 留一点，1 s 处仍在飞行。轨迹每米 40 个逻辑像素。不同物理量的箭头各用独立标度，只比较方向。
2. 把抛出时和 1 s 末的动量平移到同一起点，按相同标度画图。请学生从初动量尖端指向末动量尖端，读出这一秒内动量的变化。两支动量箭头水平投影相同，竖直投影之差向下。
3. 区分一段时间的变化量与某时刻的变化率。让时间间隔趋近于零，由平均变化率过渡到瞬时变化率，再给出第二定律。平抛图用来解释方向关系，定律本身有实验依据。
4. 质量不变时才能将质量提出时间导数。回到小球，水平加速度为零，初速度的水平分量得以保留。

参考 [PhET 抛体运动](https://phet.colorado.edu/en/simulations/projectile-motion) 的慢放观察、[平抛演示](https://www.youtube.com/watch?v=dyrTl07pLoQ) 与 [Physics Classroom 抛体探究](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Vectors-and-Projectiles/Projectile-Simulator/Projectile-Simulator-Exercise-1/ProjectileSimDirns.pdf) 的分量问题。山脊的切面与冷暖分层借鉴 [Herbert Matter 的海报构图](https://www.moma.org/calendar/exhibitions/340) 和[葛饰北斋《凯风快晴》](https://www.metmuseum.org/art/collection/search/55736)。插画与交互均为原创，离线运行。

下一页建议用可控的合力和质量做定量比较，检验加速度与二者的关系。

### P06 质量与惯性

衔接原课件第 20 页的惯性质量。两辆车均视为质点，地面近似为惯性系，每次试验中各车质量保持不变。图中给出含配重的总质量和水平合力，竖直方向受力平衡。甲车始终为 1 kg、1 N。每组都从同一位置静止出发。加速度由第二定律计算，仿真用于比较推论，不能代替实测验证。

1. 乙车为 2 kg、2 N。请学生预测哪辆车在前，说明理由。
2. 先让两车合力相同。乙车为 2 kg、1 N。两秒内甲走 2 m、乙走 1 m。请比较达到同一速度所需的时间。
3. 再让两车质量相同。乙车为 1 kg、2 N。两秒内甲走 2 m、乙走 4 m。追问等时间隔内的点距为什么逐渐增大。
4. 回到原题。两车的合力与质量之比相同，初始条件也相同，因而始终并排。追问若两车初速度不同，加速度相同还够吗？

后三步默认保留两秒末的画面，按重演同步运动。每米 210 个逻辑像素，每牛顿 80 个逻辑像素。白色三角尖端指示位置，圆点记录每半秒的车身中心横坐标。

教学设计参考 [PhET 力和运动](https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_zh_TW.html)、[牛顿第二定律小车实验视频](https://www.youtube.com/watch?v=FOFvcNH6IR0) 和 [Physics Classroom 教学活动](https://direct.physicsclassroom.com/getattachment/Teacher-Toolkits/Newtons-Second-Law/Newtons-Second-Law-PDF-Version/ForceFBDs.pdf)。等时留点借鉴 [Edgerton 频闪摄影](https://ocw.mit.edu/courses/ec-050-recreate-experiments-from-history-inform-the-future-from-the-past-galileo-january-iap-2010/3cb4bd1fdb1a2429a1024722922dd3f0_MITEC_050IAP10_lec01.pdf)，共用标尺与色块分层参考 [Müller-Brockmann 展览海报](https://www.moma.org/collection/works/5650)。小车与轨道均为原创 SVG。

下一页建议在运动中撤去合力，辨析加速度的瞬时改变和速度的连续性。

### P07 牛顿第三定律

对应教材第 27–28 页 §2.1.3、图 2.4、式（2.8），原课件第 26 页。用上一页的两种质量预测接触力。学校习题第二章第 1 题还涉及简谐运动，保留到应用环节。P06 末尾建议的撤力问题可在 P01 与 P06 间回访，第二定律的瞬时性、叠加原理和式（2.5）至（2.7）尚需专题展开。

1. 甲车含车头的理想无质量弹簧，乙车带配重。图中数字是各自总质量。初接触前两车相向运动，先投票。追问学生用的是质量、速度还是相互作用来推断。
2. 取向右为正。慢放或拖动接触进度，比较同一竖线上两点的纵坐标。弹簧最短时两车瞬时都静止，弹力却最大。可追问此刻哪辆车的加速度更大。
3. 下标按施力者到受力者排列。牛顿力学中这一对弹力同时出现和消失、性质相同、等大反向且共线。动画按模型算出，用于解释预测，不能作为独立实验验证。
4. 分别圈定受力物体。对甲车，两弹力不能相抵，重力和支持力平衡。若取两车整体，这对内力的矢量和为零。接触中力非零时，甲的加速度大小是乙的两倍。

模型为光滑水平轨道上的一维正碰。质量 1、2 kg，初速度 +2、−1 m/s，质心静止。弹簧劲度系数 24 N/m，约化质量 2/3 kg，相对运动角频率 6 rad/s。接触时长 T = π/6 s。压缩量为 0.5 sin(πt/T) m，两车位移为压缩量的 2/3 和 −1/3，按每米 300 像素绘图。力峰值为 12 N。首步箭头表示初速度，其余步骤箭头表示弹力。一次慢放历时 5 秒。

参考 [PASCO 双车测力演示](https://www.youtube.com/watch?v=9YQJYU7luOA)、[第三定律演示](https://www.youtube.com/watch?v=1-Es7v8J06o) 的同步对照与 [PhET 碰撞实验室](https://phet.colorado.edu/en/simulations/collision-lab) 的时间控制。借鉴 [MoMA 的 Calder 动态雕塑赏析](https://www.moma.org/momaorg/shared/pdfs/docs/learn/ArtCard_MOVEMENT_CALDER.pdf) 中左右悬置形体的视觉关系，用镜像曲线和不等位移表现同一对力。全部图形和动画由本节代码绘制，无外部运行依赖新增。

### P08 电梯里的小球

据吴百诗《大学物理》上册第 28 页“想想看 2.2”改编，衔接原课件的平衡力与作用力、反作用力辨析。为便于口算，补设球质量 2 kg，取 g = 10 m/s²。桌面水平，球始终与桌面相对静止，忽略空气作用和高度变化对重力的影响。

1. 匀速上升时先投票。若选重力，请学生逐一指出两个力的受力物体。
2. 以地面为近似惯性系，单独研究小球。两力平衡，不能仅凭大小和方向判定相互作用力。
3. 交换施力者和受力者，分别找出接触力和引力的另一方。球也吸引地球。让学生预测加速上升时哪一对力增大。
4. 向上为正，支持力大小 N = m(g+a)。滑块每档 0.5 m/s²，复位到匀速。支持力和压力从 20 N 同步增至 30 N，引力大小仍为 20 N。受力图按质点模型从球心绘制，每牛顿对应 10 个画布像素，窗景不表示运动速度。

参考 [OpenStax 电梯受力分析](https://openstax.org/books/college-physics-2e/pages/4-7-further-applications-of-newtons-laws-of-motion)、[电梯测力视频](https://www.youtube.com/watch?v=-s6s5SaArLE) 与 [Elevator Mini Lab](https://www.physicsphunhouse.com/physics/ElevatorMiniLabhonors.pdf) 的预测和读数比较，将秤的读数转成可调的力箭头。构图参考[广重版画](https://www.metmuseum.org/art/collection/search/56411)的远近层次与[美国国会图书馆摩天楼影像](https://www.loc.gov/item/today-in-history/may-01/)的竖向节奏。窗景、轿厢、球和交互均由本节代码绘制，无外部资源依赖。

下一页建议用教材例 2.1 相邻两物块衔接整体与隔离法，交代选轴和投影，继续补足第二定律的应用。

### P09 两物块之间的推力有多大？

吴百诗《大学物理》上册第 28 页例 2.1 与想想看 2.3。假定地面为惯性系，两物块按质点平动处理，保持接触。图中只画水平力，每牛顿 24 个逻辑像素。橙色表示 A 施加的接触力，蓝色表示 B 施加的接触力。

1. 先预测 10 N 会不会全部传给 B。若学生认为会，追问 A 的合力是多少。
2. 向右为正。两物块有共同加速度，取整体列式，内力相消，得到 1 m/s²，方向向右。
3. 图上断开地面，分列两个受力图，实际物块仍接触。单独看 B 得到 A 对 B 的推力为 4 N。交换施力和受力物体，回到 A 检查合力。
4. 先预测再切换施力侧。向左推 B 时加速度为 −1 m/s²，靠接触力加速的是 6 kg 的 A，接触力为 6 N。两次比较保持总质量和推力大小不变。可追问为什么两个物块的接触力方向都没有改变。

参考 [Forces Between 2 Blocks](https://www.youtube.com/watch?v=hFkcCUzau38) 的两物块问题、[PhET 力与运动基础](https://phet.colorado.edu/en/simulations/forces-and-motion-basics) 的可控施力思路，以及 [MoMA 馆藏 Josef Albers《Joy》](https://www.moma.org/collection/works/90996) 的嵌套色面。图形和交互为本页原创，无需联网。

后续核对第 29 页过渡内容、原课件与学校习题，检查 §2.1 余下知识点再开新节。

### P10 合力指向哪里？

教材第 29 页复习思考题 2.1，衔接原课件第 21–22 页的瞬时性、矢量性。四幅图是独立情形，观察时刻速度都向右、大小 4 m/s，质点质量 1 kg。先遮住下一步的结论，让学生分别判断速率和方向怎样改变。

1. 匀速直线时合力为零，零矢量没有确定方向。继续追问运动方向能否决定合力方向。
2. 取匀减速为例，向右为正，加速度 −3 m/s²，合力向左。过去一秒的位置点越走越密。
3. 匀速圆周运动中，速率不变，速度方向在变。半径 4 m，此刻法向合力为 4 N。向心力是合力的向心分量，不能再额外添加一种力。
4. 切向加速度初值为 3 m/s²。沿切线向右 3 N，沿半径向下 4 N，合力为 5 N。先预测，再调到 0 和 −3，比较方向。虚线矩形表示正交分解，合力大小为两分量平方和的平方根。改变滑块比较不同运动，观察时刻的速度与曲率相同。

轨迹按每米 271/4 像素绘制。取观察时刻为零，过去一秒切向加速度恒定，弧长坐标 s = 4t + aτ t²/2，沿圆周按 s/R 定位。空心点间隔 0.2 秒，实心点表示现在。为便于读图平移速度箭头及直线运动的合力箭头。每牛顿 46 像素，每米每秒 50 像素，不跨物理量比较长度。

教学参考 [OpenStax 4.4](https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-and-nonuniform-circular-motion)、[GeoGebra 恒角加速度模型](https://www.geogebra.org/m/U7UC6UaR)、[Physics Classroom 互动探究](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Vertical-Circle-Simulation/Exercise2/VerticalCircleActivity.pdf) 和[匀速圆周运动问题视频](https://www.youtube.com/watch?v=CKevYAlxpMg)。弧形色面参考 [Guggenheim 对德劳内《圆形》的介绍](https://www.guggenheim.org/audio/track/description-of-circular-forms-formes-circulaires-1930)。图形及交互原创，离线可用。

下一页建议用撤力实验讨论速度的连续性和加速度的瞬时变化，区分某一瞬间合力为零与一段时间内合力始终为零。学校习题第 1 题待弹力和简谐运动条件明确后使用。

### P11 关机的一刻，什么会突变？

接原课件第 20–22 页关于第二定律瞬时性的讨论。P01 从点距判断惯性，P11 用同一时刻的加速度、速度和位置说明斜率变化。取惯性系，假想双向推力探测器，短时间内忽略质量变化和引力。画面中的天体为远景，机身及喷流不按比例。

1. 关机前一刻定格，投票。问学生发动机控制的是速度本身还是速度的变化率。
2. 理想化阶跃关机，有限推力在 2 s 时撤去，没有额外冲量。加速度从 1 m/s² 跳至 0。空心点表示左右极限，此刻速度没有双侧导数。实际关机有短暂过渡。
3. 速度图在同一时刻有折角。关机前后速度趋向同一数值 4 m/s。用 SI 单位，前两秒 x = 2t + t²/2，此后 x = 6 + 4(t−2)。回看末两秒等时间隔内的点距。
4. 换为连续变推力，a = 2−t，v = 2+2t−t²/2，x = 2t+t²−t³/6。两种运动在 2 s 的速度相同。比较两条速度图的右半段。此例中仅在 2 s 时合力为零，速度达到极大值，探测器仍向右运动。不能只凭某一瞬间合力为零推出以后匀速。

时轴 0 至 4 s。位置每米 86 逻辑像素，金点每半秒记录一次。图线由解析式绘制，滑块以 0.01 s 为间隔。重演支持暂停、继续，切页停止。

参考 [Physics Classroom Rocket Sledder](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Newtons-Laws/Rocket-Sledder/RocketSledder.pdf) 的推力控制、[风扇小车演示](https://www.youtube.com/watch?v=JjDJbY7r47A) 的惯性问题、[JPL 太空海报](https://www.jpl.nasa.gov/galleries/visions-of-the-future/) 的地平线构图与 [NASA Dawn 概念图](https://science.nasa.gov/photojournal/dawns-blue-glow-artist-concept/) 的冷色尾焰。插画、交互与图像均由本页代码生成，未嵌入外部文件。

下一页建议核对原课件关于叠加原理的内容，并用教材第 29 页复习思考题 2.4 练习合力的矢量合成。

### P12 哪些力能平衡？

改编吴百诗《大学物理》上册第 29 页复习思考题 2.4，衔接原课件第 22 页矢量性与叠加原理。取地面为近似惯性系，质点质量恒定，竖直方向支持力和重力平衡。图为俯视图，图中向上指水平面内的正 y 方向，四组中各力大小均须为正。

1. 多选并口述理由。追问若初速度不为零，能使速度保持不变的组合是否改变。首两步箭头等长只为标方向。
2. 由合力为各力的矢量和，逐轴判断。Ⅰ、Ⅲ 的 y 分量之和恒正。Ⅱ 取等大即可。Ⅳ 先请学生预测两个补偿分量。
3. 为便于心算，把斜力具体化为 (−3, 4) N。每格 1 N，箭头按每牛顿 62 像素首尾相接，仅平移矢量作图。向右与向下的力各可取 1 至 6 N，合力分量为 (F₂−3, 4−F₃)，各量用牛顿计。白箭头表示合力，遇到重叠时加虚线平移显示。让学生先消去一个分量，再调另一个。
4. 翻页给出闭合解，确认Ⅱ、Ⅳ均可。平衡时初速度决定物体静止还是匀速直线运动。可拓展到任意斜向左上的非零力，其两个分量都能由这两支正交力抵消。

参考 [PhET 矢量加法](https://phet.colorado.edu/en/simulations/vector-addition-equations) 的分量与图形对照、[力桌实验](https://www.youtube.com/watch?v=S_Hg6L_tT0U) 的平衡判据、[Physics Classroom 二维力教学资料](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Forces-in-2-Dimensions/Forces-in-2-Dimensions-PDF-Version/Forces2Dim.pdf) 与 [MoMA 馆藏 Lissitzky 石版画](https://www.moma.org/collection/works/86779) 的斜线与几何构成。刻度盘和闭合图均为本页原创，无外部运行依赖。

下一页建议用复习思考题 2.5 的斜拉与水平反向拉力，区分保持匀速需要的水平平衡和竖直支持力变化。

### P13 小象要更用力吗？

据吴百诗《大学物理》上册第 29 页复习思考题 2.5 改编。P12 讨论矢量闭合，本页固定斜拉力的大小，改变方向。地面为近似惯性系，木箱按质点处理，水平地面光滑，箱子始终与地面接触。动物只表示施力者，情境插画不按比例，受力图每牛顿对应 2.5 像素。

1. 请学生投票并解释直觉。追问大象的拉力大小不变，向右的分量是否不变。
2. 只分析木箱，取向右、向上为正。匀速直线运动要求 F₂ = F₁ cos θ。在锐角范围内，角度减小时，小象应增大拉力。
3. 为便于比较，补设 F₁ = 100 N，mg = 120 N。滑杆表示不同角度下各自的平衡状态。由 60° 到 30°，水平拉力从 50 N 增至约 86.6 N。沿圆弧看斜拉力的端点，再看两个投影。
4. 竖直平衡要求 N = mg − F₁ sin θ。绳向上提的分量减小，支持力从约 33.4 N 增至 70 N。整个区间支持力为正。可追问若小象暂时保持原来的力，箱子的加速度指向哪里。

参考 [PhET 矢量加法](https://phet.colorado.edu/en/simulations/vector-addition)、[斜拉木箱视频](https://www.youtube.com/watch?v=ZZP9mTgcM8s) 与 [Physics Classroom 受力图](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Newtons-Laws/Force-Diagrams/Lecture-Notes/ForceDsLessonNotes.pdf) 的分量和隔离思路。象毯纹样和队列构图参考[大都会艺术博物馆藏印度细密画](https://www.metmuseum.org/art/collection/search/457983)。插画、四力图和投票均为本页原创，不依赖联网。

下一步核对 §2.1 覆盖后转入 §2.2 力学中常见的几种力，优先衔接万有引力，不必逐题穷举。

## §2.2 力学中常见的几种力

### P01 万有引力

对应吴百诗《大学物理》上册第 29 页图 2.5、式（2.9a）、（2.9b）与原课件“万有引力”“万有引力的表示”。延续上一节对相互作用力的讨论。两个天体质量分布各自球对称且互不重叠。图为理想化示意，纹理不表示实际质量分布。各步比较静态构型，不模拟轨道演化。

1. 左侧天体质量更大。先投票，再区分力与加速度。只考虑彼此引力时，质量较小的天体加速度更大。
2. 牛顿万有引力定律适用于两个质点。对图示球体可用球心距代替质点距离。两力作用于不同物体。G 取教材三位有效数字，单位 N·m²/kg²。
3. 固定质量，在初始球心距的一至两倍之间调节。初始球心距为 560 逻辑像素，两支箭头各长 225 像素，随距离倍率的平方成反比。先复位，再缓慢拉开，比较 1、1.5、2 倍距离的引力。图示用来检验从公式得出的预测，不是独立测量。
4. 本页按教材下标顺序，第一位是受力者，第二位是施力者。青色单位矢量只标示方向，金色表示力。力与单位矢量标度不同。让学生指出负号与吸引方向的关系。

参考 [PhET 引力实验室](https://phet.colorado.edu/sims/html/gravity-force-lab/2.2.22/gravity-force-lab_all.html)、[Physics Classroom 引力探究](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Gravitational-Fields/Gravitational-Fields-Exercise/Gravitation.pdf) 与[万有引力课堂演示](https://www.youtube.com/watch?v=xNT-mtkBMDs)。冷暖对照参考 [NASA 卡西尼号《Fire and Ice》](https://science.nasa.gov/photojournal/fire-and-ice/)，云带参考[科学博物馆木星彩色石版画](https://collection.sciencemuseumgroup.org.uk/objects/co8014363/colour-lithograph-of-jupiter-print)。星空与天体纹理由本页代码生成，未嵌入外部素材。

下一页可将单位矢量写成位置矢量除以距离，再衔接重力和高度变化，避免重复机械计算。

### P02 分母为何变成 r³？

承接教材第 29 页式（2.9b），对应原课件第 31、32 页。令 M = m₁、m = m₂，图中 F 是 M 对 m 的引力，即上页的 F₂₁。取 M 所在点为原点，讨论同一时刻的相对位置，不要求 M 固定不动。两质点不重合。

1. 位置矢量从 M 指向 m。先问用什么量除，能把它的长度变成 1，同时保留方向。
2. 将单位矢量换成位置矢量除以距离。取模时位置矢量贡献一个 r，所得仍为平方反比。图上位置与力采用不同标度。
3. 逐轴投影。一般式含三个分量，图示取 z = 0。青色和珊瑚色箭头表示金色引力的两个分量，不额外计入受力。
4. 初始展示第二象限，请学生先判断从第一象限移到第二象限，哪个分量改变符号，再逐个切换检验。位置方向取 (±4/5, ±3/5)，归一化引力分量恰好相反。四次为等距取样，不表示运动轨道。可追问在坐标轴上一个分量为零是否表示合力为零。

教学参考 [MIT 引力讲义](https://ocw.mit.edu/courses/18-02-multivariable-calculus-fall-2007/759e65e66759922ddcb596c3c9e392e1_gravitnl_attracn.pdf)、[矢量形式讲解](https://www.youtube.com/watch?v=e9i07ExRUf0) 与 [PhET 分量实验](https://phet.colorado.edu/en/simulations/vector-addition)。刻度盘与深色图版参考[大都会艺术博物馆星盘](https://www.metmuseum.org/audio-guide/6694)和[美国国会图书馆星图](https://www.loc.gov/resource/g3190.ct003802/)。图形为原创 SVG，星点仅作背景，无外部运行依赖。

后续回到地球附近，讨论重力与高度变化，并区分引力质量、惯性质量的物理含义。

### P03 失重时，引力去哪儿了？

对应教材第 30 页图 2.6、式（2.10）至（2.12）和原课件第 33 页。用空间站里漂浮的现象提出一个估算问题。地球质量分布取球对称，忽略地球自转、其他天体及空气阻力。插画以教学示意为目的，空间站构型、云纹和地貌均非实测。

1. 请学生先投票，说明自己是在判断引力还是支持力。400 km 是设定的近地轨道高度。
2. 地心距为 R+h。牛顿第二定律中惯性质量衡量加速的难易，万有引力公式中引力质量表征引力相互作用的强弱。实验支持二者成正比，在采用同一质量单位时取相等，故可约去 m。由 P=mg 得 g(h)=GM/(R+h)²。考虑自转时，地表有效重力还需计入自转效应。
3. R 取 6370 km，g₀ 取 9.80 m/s²。横轴 h/R，纵轴 g(h)/g₀。0 至 6370 km 每 10 km 一档。先看 400 km，再对照 h=R 时地心距加倍，引力加速度为地表的四分之一。图上点表示不同高度的取样，不是运动轨迹。
4. 返回空间站。航天员与舱体在地心惯性系中都在近似自由落体。相邻位置处引力加速度几乎相同，人在舱中自由漂浮时受到的支持力近于零。可追问假如站在同高度悬停的平台上，秤会怎样读数。

教学参考 [NASA 微重力教师指南](https://www.nasa.gov/pdf/62474main_Microgravity_Teachers_Guide.pdf)、[ESA 失重视频](https://www.esa.int/esatv/Videos/2003/07/How_to_Switch_off_Gravity2) 与 [PhET 引力与轨道活动](https://phet.colorado.edu/files/guides/Activities/GravityAndOrbits-AnnotatedActivity.pdf)。构图参考 [NASA 轨道日出摄影](https://www.nasa.gov/image-article/soaring-into-an-orbital-sunrise/) 和 [JPL 地球旅行海报](https://www.jpl.nasa.gov/images/earth-jpl-travel-poster/)。地球、日出、空间站和曲线由本页代码绘制，无外部运行依赖。

下一页衔接 §2.2.2 弹性力，借助接触形变解释支持力，随后区分绳的张力与弹簧的弹力。

### §2.2 P04　薄板为何能托住球？

对应吴百诗《大学物理》上册 §2.2.2 图 2.7、原课件第 35 页。承接上页自由漂浮时支持力近于零的讨论。

1. 先按跨度与下沉量的实际比例投票。看不出板弯曲，能否断言板没有形变？
2. 只放大竖直位移 250 倍，移走球再放回，用虚线对照恢复情况。取跨度 1 m，忽略板重，视为两端简支的窄梁，在小挠度线弹性范围内，假设跨中集中载荷 10 N 使中央下沉 0.50 mm。此为教学设定，非实测。左半段以 t = 2x/L 计，相对挠度为 (3t − t³)/2，右半段镜像。
3. 接触点只画相互作用的一对法向力。追问两支箭头能否在球的受力方程中抵消，请学生分别指出受力物体。
4. 缓慢提球，逐个比较静止状态。细线竖直，接触面无黏附。拉力每增加 0.5 N，支持力减小 0.5 N，中央回升 0.025 mm。拉力达到球重时恰好不再挤压，接触力消失。下一页转入绳的张力。

参考 [爱荷华大学光杠杆演示](https://instructional-resources.physics.uiowa.edu/1r2015-youngs-modulus)、[桌面微小形变视频](https://www.bilibili.com/video/BV1fA411L7Ua/)、[简支梁互动演示](https://bidsimp.com/simply-supported-beam-simulator) 和 [伊利诺伊大学梁挠度表](https://courses.grainger.illinois.edu/tam251/fa2016/BeamDeflectionTables.pdf)。支架之间的线束借鉴 [MoMA 加博作品图录](https://www.moma.org/documents/moma_catalogue_3228_300062058.pdf#page=50) 的透明构成，仅为装饰。图与交互均为本页原创，无外链依赖。

### §2.2 P05　一盏灯，两根绳

对应原课件第 36 页绳的拉力。承接上页细线提球，先让学生预测分开等高吊点的后果。讨论柔绳拉伸产生的弹力时，强调绳只能拉、不能推。计算时忽略绳重与微小伸长，保持绳长不变。将整盏灯视作位于悬点的质点，比较对称悬挂的静止状态，不模拟移动过程中的振动。

1. 先投票，再解释为什么灯重不变时每根绳的张力仍会改变。
2. 两个拉力均沿绳离开灯，重力向下。对称悬挂时由水平平衡得两张力等大，不可推广到任意两根绳。
3. 角度从竖直线量起。两箭头尖端的水平虚线标出相同的竖直投影，每根绳承担 5 N 的竖直分力。按 15 px/N 作图。
4. 在 20° 至 75° 间调节，找出 T = mg 的状态。60° 时每根绳的张力都是 10 N。再拉至 75°，张力达到约 19.32 N。有限张力的水平绳无法支承这盏灯。

借鉴 [Wesleyan 双绳实验](https://physicsdemos.site.wesleyan.edu/home/mechanics/1j/1j30-20-tension-in-a-string/)、[GeoGebra 悬灯交互](https://www.geogebra.org/m/D2mb65JN)、[MIT 8.01x 张力视频](https://www.youtube.com/watch?v=F6t_fckEpbc) 与 [Physics Classroom 平衡教学图解](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Forces-in-Two-Dimensions/Equilibrium/Lecture-Notes/LessonNotes.pdf)。纸灯的透光感和骨架节奏参考 [野口勇美术馆 Akari](https://shop.noguchi.org/products/akari-1a)。灯体、山景及受力图用本页 SVG 与程序原创绘制，无外链依赖。下一页接弹簧弹力与胡克定律。

### §2.2 P06　弹簧的弹力

衔接原课件第 36 页。与上一页柔绳对照，水平轻弹簧左端固定，右端连接滑块，既可拉也可推。仅研究线性弹性区内的理想模型，忽略弹簧自重、初张力和迟滞。拖动指定位置，箭头只表示弹簧对滑块的力，松手时保留选定位置供讨论。

1. 以原长时右端位置为零点，以向右为正。先问压缩时弹力指向哪里。红色指针标记连接点。
2. 对照压缩与伸长各 3 cm。弹力沿轴线指向原长位置，比较的是力与位移的方向，切勿把负号解读为阻碍运动。
3. 拖动时尺上每厘米占 100 px，力箭头每牛顿占 40 px。Fₓ = −kx，横轴以 cm 标度，计算时除以 100 换算成 m。图线斜率 −1 N/cm 对应 −100 N/m。
4. 固定伸长 3 cm，更换同原长的弹簧。k 从 100 N/m 增至 200 N/m 时，力的分量由 −3 N 变为 −6 N，大小加倍。下一页衔接摩擦力。

教学参考 [PhET 胡克定律活动](https://phet.colorado.edu/en/activities/6022)、[实验视频](https://www.youtube.com/watch?v=QQCJeAqBumE) 和 [OpenStax 常见力](https://openstax.org/books/university-physics-volume-1/pages/5-6-common-forces)。刻度、仪器配色与留白参考 [科学博物馆弹簧秤](https://collection.sciencemuseumgroup.org.uk/objects/co57442/small-spring-pocket-balance-with-hook-balance) 和 [MoMA 馆藏 T3 收音机](https://www.moma.org/collection/works/4134)。螺旋线按前后半圈分层投影，仪器和图线均为原创 SVG，无外部素材依赖。

### §2.2 P07　木块刚要滑动时

原课件第 37 页，吴百诗《大学物理》上册第 31–32 页。固定的粗糙水平面与木块相互挤压。先只研究台面对木块的摩擦力，方向沿接触面，阻碍接触处的相对滑动或相对滑动趋势。木块对台面的摩擦力方向相反。图中 F、f 均取大小。

1. 3 N 水平拉力下木块静止，投票判断摩擦力。未揭示答案时有意隐去摩擦箭头。
2. 调节拉力，静摩擦力随之改变。调到零，检查能否仅凭接触和挤压判断一定有摩擦力。
3. 法向支持力 10 N，本例静摩擦系数 0.60。静摩擦力只有达到上限时才等于 6 N，此时仍可静止。
4. 重播一次递增加载，暂停比较 6 N 与 6.1 N。理想干摩擦模型取动摩擦系数 0.40，滑动后摩擦力约为 4 N。图中空心点与实心点区分两支。回拖是查看历史帧，不是卸载。取 g = 10 m/s²、质量 1 kg，F 从零起每秒增加 2 N。滑动后经过 τ 秒，位移为 (τ² + τ³/3) m。位移按 108 px/m 示意，力箭头按 60 px/N 绘制。系数随材料、表面状态而变，不将小于 1 当作普遍限制。

参考 [PhET 力和运动](https://phet.colorado.edu/en/simulations/forces-and-motion-basics?locale=en)、[木块测力实验视频](https://www.youtube.com/watch?v=zWaPU0V4OfY)、[Georgia Tech 摩擦仿真](https://www.physicsbook.gatech.edu/Friction)、[Vernier 实验木块](https://www.vernier.com/product/friction-block/) 与 [MoMA 图录](https://assets.moma.org/documents/moma_catalogue_2772_300198566.pdf#page=93)。借鉴实验木块的拉环和几何海报的色块对照，木纹、器材、箭头及图线由本页程序原创绘制。下页可用传送带辨析相对滑动与对地运动方向。

### §2.2 P08　摩擦力也能向前吗？

对应吴百诗《大学物理》上册第 32 页图 2.13。把叠放的两个物体换成无轮行李箱和水平传送带。只讨论平动，带面向右匀速，忽略空气阻力。速度箭头按每 1 m/s 对应 80 px 绘制，金黄色箭头只表示带面对箱子的摩擦力。

1. 箱子对地向右 1 m/s，带面对地向右 3 m/s。投票后请学生说明依据，尤其要说清“谁相对谁”。
2. 切换地面与带面视角。箱子相对带面向左滑，带面对箱子的滑动摩擦力向右。反过来，箱子对带面的摩擦力向左。
3. 四分之一速回放。滑动时取 μₖ = 0.20、g = 10 m/s²。前 1 s 内箱子的位移为 (t + t²) m，此后为 (3t − 1) m。黄色三角跟踪带面上最初与箱子中心对齐的一点。同速后两者间距保持 1 m。此时无其他水平力，维持匀速无需摩擦。可追问带面若加速，能否在不打滑的情况下有静摩擦力。
4. 同一条带上，分别选取 1、3、5 m/s 的独立瞬时状态，比较向右、零、向左三种结果。下一页可接原课件第 39 页斜拉物体的例题。

参考 [SMU 传送带受力问题](https://www.physics.smu.edu/sdalley/1303_M17/Exemplary%20Solutions.pdf#page=6)、[传送带摩擦方向教学视频](https://www.youtube.com/watch?v=uJiN7wuOswM)、[GeoGebra 摩擦力交互](https://www.geogebra.org/m/ynATf9QU) 与 [Physics Classroom 相对速度图解](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Vectors-and-Projectiles/Relative-Velocity/Lecture-Notes/LessonNotes.pdf)。构图参考 [MoMA 馆藏 Kauffer 交通海报](https://www.moma.org/collection/works/6554)。箱体、滚轮、山景及运动均由本页 SVG 和程序原创绘制，无外部运行依赖。

### §2.2 P09　怎样拉，加速度最大？

吴百诗《大学物理》上册第 32 页例 2，原课件第 39–40 页。全页只讨论一个问题。雪橇向右滑动，给定拉力大小，取水平向右为正，比较不同拉力方向下的瞬时加速度。用质点模型，忽略转动、空气阻力和绳重。取 m = 10 kg，g = 10 m/s²，F = 80 N，μₖ = 0.50，均为教学设定。0° 至 90° 内支持力最小为 20 N，始终接触。

1. 先试水平拉和斜拉，寻找峰值。拉力越接近竖直，加速度可以变负，表示此刻向右运动的雪橇正在减速。
2. 在雪橇图上辨认四个力，箭头按 2.5 px/N 表示大小，虚线作投影。支持力与摩擦力都会减小。同时，拉力的水平分量也会减小。
3. 消去支持力，得到 a(θ)。求导时角度按弧度计算，图上用度标记。由导数为零得到 tan θ = μₖ。
4. 在开区间内 cos θ 为正，tan θ 严格增加，故导数由正变负。最佳角度约 26.6°，加速度从水平拉的 3.00 m/s² 提高到约 3.94 m/s²。可追问若 μₖ = 0，最佳角度在哪里。

参考 [Westminster 斜拉雪橇题](https://cs.westminstercollege.edu/~ccline/courses/phys311/homework/hw2-311-f20.pdf)、[GeoGebra 摩擦实验](https://www.geogebra.org/m/jZeNyTTj)、[力的分解练习](https://www.physicsclassroom.com/getattachment/curriculum/force2D/ForcesIn2DPacket/ForcesIn2DPacket.pdf) 和 [斜拉物块视频](https://www.youtube.com/watch?v=Pq7y14aWc38)。造型参考 [澳大利亚南极计划运输雪橇](https://www.antarctica.gov.au/antarctic-operations/travel-and-logistics/ground-transport/field-support-vehicles/sleds/)，山体和冷暖色面参考 [科学博物馆瑞士铁路海报](https://collection.sciencemuseumgroup.org.uk/objects/co228393/swiss-poster-loetschberg-railway-lake-oeschinen-near-kanderstag)。画面与交互为本页原创，无外部运行依赖。

### §2.2 P10　流体阻力

原课件第 41–42 页，吴百诗《大学物理》上册第 32–33 页。延续传送带一页的“相对谁运动”。本页只判断阻力方向、比较速率依赖和模型的适用范围，运动方程留到下一节。

1. 固定球体，反转远处来流。球相对未扰动流体的速度与来流反向，球受阻力与来流同向。青色速度箭头与金色力箭头分别标度，不可相加。流线按不可压缩牛顿流体绕无滑移球面的稳态斯托克斯解计算。用流函数反求子午面流线，沿线按局部轴向速度推进示踪点。反转表示切换两个稳态，不模拟启动瞬态。
2. 取球半径 0.10 mm，动力黏度 1 Pa·s，流速从 0 至 3 mm/s。若密度为 1000 kg/m³，以直径为特征长度，雷诺数不超过 0.0006。1 mm/s 时阻力约 1.88 μN。忽略容器壁和邻近小球的影响。
3. 设定相同的速率比，比较各自的阻力比。速率变成 3 倍，线性、平方模型分别给出 3 倍、9 倍。两条曲线是归一化的模型对照，不能把交点当成真实流态转换点。
4. 声源相对静止空气向右运动，取以声源为原点的坐标系，等时间隔发出的球面波在截面上呈圆形。改变马赫数即切换不同匀速运动情形。这是扰动传播的几何示意，不能用来计算激波强度或阻力。跨声速时阻力系数随马赫数变化，原课件的三次方关系不作普遍定律。

教学参考 [佛罗里达大学斯托克斯阻力推导](https://web.mae.ufl.edu/uhk/STOKESDRAG.pdf)、[Taylor 低雷诺数实验影片](https://www.youtube.com/watch?v=rA6T83FKuE8)、[NASA 球体阻力](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-of-a-sphere/)、[NASA 声波交互](https://www.grc.nasa.gov/www/k-12/airplane/sndwave.html) 和 [NASA 相似参数](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/similarity-parameters-2/)。图像构思参考 [Abbott 的水波摄影](https://www.moma.org/collection/works/45285) 和 [APS 流体运动展](https://www.aps.org/apsnews/2024/12/gallery-fluid-motion-davinci)。全部图形和动画由本页代码绘制，无外部运行依赖。

### §2.2 P11　太阳为什么能持续发光？

对应原课件第 43–45 页。以太阳串联四种基本相互作用。各步是同一现象的不同物理侧面，强作用与弱作用两幅图不代表先后独立发生的反应。图形用于辨认对象，不按比例描绘量子态。

1. 引力使气体聚集、收缩升温。切入太阳内部，比较同一个小体积元所受的引力与压强差合力。当前太阳近似流体静力平衡。中心发光区域及剖面色带均为示意。
2. 正电荷之间有电斥力。以参考间距 r₀ 为单位，按库仑反平方关系调节两箭头。只显示电斥力，不计等离子体屏蔽。量子隧穿使质子有机会接近到核力作用范围。
3. 区分色相互作用与核子间的剩余强作用。核力在适当距离能束缚质子和中子，极近距离有强排斥。按钮展示质子 uud、中子 udd 的价夸克组成，不表示内部只有三个粒子。
4. 质子–质子链首步生成氘核、正电子和电子中微子。弱作用使一个上夸克变成下夸克。这是结合与转化共同发生的过程，不能拆成自由质子先独自衰变。首步概率很低，限制太阳消耗氢的速率。相较之下，自由中子 β⁻ 衰变产生质子、电子和电子反中微子。
5. 用一轮口头配对收束本节。弹性力、摩擦力和黏滞阻力均涉及原子分子间的电磁作用与量子效应。比较作用范围时区分长程、核力的飞米量级与弱作用的约 10⁻¹⁸ m。原讲义未指定粒子状态和测量尺度，不把四种作用的强度写成四个固定的牛顿数。

资料参考 [美国能源部强相互作用](https://www.energy.gov/science/doe-explainsthe-strong-force)、[弱相互作用](https://www.energy.gov/science/doe-explainsthe-weak-force)、[核子间作用](https://websites.umich.edu/~ners311/CourseLibrary/Lecture10.pdf)、[OpenStax 力程比较](https://openstax.org/books/physics/pages/23-1-the-four-fundamental-forces)、[质子链动画](https://astro.unl.edu/classaction/animations/sunsolarenergy/fusion01.html)、[隧穿与太阳聚变](https://web2.ph.utexas.edu/~vadim/Classes/2021f/WKB.pdf) 和 [Particle Adventure](https://particleadventure.org/color.html)。太阳的纹理和层次借鉴 [NASA 日冕环影像](https://science.nasa.gov/photojournal/stretched-loops/) 与 [Sonia Delaunay 的 Solar Prism](https://www.nga.gov/artworks/93265-solar-prism)。全部图像由本页程序绘制，无外部素材依赖。下一页转入 §2.3 牛顿运动定律的应用。

## §2.3 P01　电梯里的滑轮

- 依据原课件第 46–50 页和吴百诗上册 §2.3。只用一道题，先预测，隔离两物块，再从匀速特例过渡到一般绳长约束。地面近似惯性系，向上为正，绳绷紧，滑轮质量和轴摩擦忽略。图中为某一瞬时构型，受力与加速度分步显示。
- 末步拖动电梯加速度。取 g = 10 m/s²，B 的对地加速度为 0.8a_E − 2，和相对电梯的 −0.2a_E − 2 区分开来（均用 SI 数值）。可停在 2.5 追问“此时 B 是否静止？”加速度为零不能确定速度。极小非零矢量保留方向箭头，数值以读数为准。
- [爱荷华州立大学演示](https://learning.physics.iastate.edu/atwoods-machine)与[加速电梯例题](https://dabersela.com/mechanics/en/ch14/)用于对照模型。[oPhysics](https://www.ophysics.com/f.html)及[滑轮小游戏](https://actowise.itch.io/pulley)启发单参数挑战。装饰艺术门框参考 [The Architectural Forum 1929 年 5 月建筑图版](https://www.usmodernist.org/AF/AF-1929-05-1.pdf#page=123)。图形、交互均为本节原创，无外部运行时请求。

## §2.3 P02　双滑轮的平衡之谜

- 原课件第 52–55 页。沿用 P01 向上为正和动滑轮约束。保留一般质量的张力方程，取 3、1、3 kg 形成可检验的反例。投票后追问“为什么不能把下绳两端当作一个 4 kg 的砝码？”两物块间距变化，不能假定它们与轮心有相同的加速度。
- 两绳绷紧，忽略绳与轮的质量和轴摩擦，轮与绳无相对滑动。匀加速运动从静止开始。上绳张力 30 N，下绳张力 15 N。右侧物块合力的竖直分量为 −10 N。B 的加速度为零结合初速度为零，才能断定 B 静止。
- 第五步慢放 0.60 s 或拖动时间轴。两端各走 0.90 m，图中位移按 100 px/m 绘制，物块尺寸为示意。换页自动复位。
- 对照 [双滑轮演示视频](https://www.youtube.com/watch?v=19VP8WS_fjM)、[GeoGebra 滑轮实验](https://www.geogebra.org/m/bKk9x6WF) 和 [Pulley Picnic](https://www.gamepix.com/play/pulley-picnic) 的观察与预测方式。参考 [MoMA 的 Calder 活动雕塑教学卡](https://www.moma.org/momaorg/shared/pdfs/docs/learn/ArtCard_MOVEMENT_CALDER.pdf) 与 [Norton Simon Museum 藏 Proun](https://www.nortonsimon.org/art/detail/P.1953.284) 的悬挂构成与几何平面。本站使用原创矢量装置和运动计算，无网络依赖。

## §2.3 P03　水中的极限速度

- 原课件第 56–59 页。用一次沉降实验串起等时位置、受力、极限速度、分离变量和速度曲线。取下沉为正，小球从静止释放，完全浸没，mg > B。使用低雷诺数下的准稳态线性阻力模型，忽略边界、附加质量与流体历史效应。
- 首屏为 5τ 时的记录，点重放或拖动时间轴。每 τ 记录一个球心，图中 B = 0.4mg，力箭头共用比例尺。动画按 y − y₀ = v_T τ (u − 1 + exp(−u)) 绘制，u = t/τ，球体大小为示意。末步停在 τ，追问“此刻还剩多少初始加速度？”在 5τ 时速度约为极限的 99.33%，仍有正加速度。
- [哈佛黏性流体课堂演示](https://sciencedemonstrations.fas.harvard.edu/presentations/viscous-fluid)、[Physics Lens 运动图像模拟](https://physicslens.com/simulation-for-dropping-with-air-resistance/) 和 [Terminal Velocity 预测游戏](https://crazysciencegames.com/games/terminal-velocity/) 用于设计观察、同步读图与预测环节，阻力模型按本课题设。水下光影与明暗层次参考 [Monterey Bay Aquarium](https://www.montereybayaquarium.org/visit/schedule/mysteries-of-the-deep) 与 [Anna Atkins 蓝晒作品](https://www.moma.org/collection/works/109081)。全部画面由本节代码生成。

## §2.3 P04　雨落有多快？

- 原课件第 60–63 页。先预测由静止下落 500 m 的 2 mm 雨滴的落地速率，再比较只受重力的 99 m/s 与静止空气中的极限速度 6.49 m/s。假定近地面空气性质近似不变，不计蒸发、碰并和破碎。落地速率取极限速度近似，不能把它理解为精确积分结果。上页线性阻力模型不直接外推到毫米级雨滴。
- 图中取 [Gunn & Kinzer 1949 实测表的 27 个采样值](https://asr.science.energy.gov/meetings/stm/presentations/2013/MC3E-DONG-UND-ASR201303.pdf#page=31)，直径指等体积球直径。末步空心圈固定在 2 mm，红点随滑杆移动。4 mm 时为 8.83 m/s，增幅约 36%。提问“速度为什么没有翻倍？”引导学生注意阻力还与迎风面积和形状有关。大滴受气流作用底部变平，更大的雨滴可能破碎。放大轮廓为定性示意，非等比例摄影。
- 参考 [NASA 雨滴形态视频](https://gpm.nasa.gov/education/videos/anatomy-raindrop)、[NASA 速度说明](https://gpm.nasa.gov/resources/faq/how-fast-do-raindrops-fall)、[阿尔伯塔大学交互模拟](https://sites.ualberta.ca/~dnobes/Teaching_Section/NOBES_SIM_TermVel.html) 和 [Drop Zone](https://www.brainylemons.com/free-resources/physics-4ph1/drop-zone/) 的预测与受力观察。画面借鉴[广重的雨线](https://www.clevelandart.org/art/1985.318)与[夏圭山水的留白](https://www.dili360.com/ch/article/p6302fe035c2fe44.htm)，桥面、雨景和水滴以 Canvas 和 SVG 原创绘制。背景斜雨为画意，静止空气的计算只讨论竖直下落。

## §2.3 P05　细棒入水

- 原课件第 65–66 页。由随速度变化的阻力转向随位置变化的浮力。均匀等截面细棒从静止释放，保持竖直，液面高度不变。沿用教材的理想模型，只计重力和静水浮力，不计表面张力、入水冲击、附加质量或阻力。图上两力平移至棒侧作比较，虚线指向重心与排水体积的几何中心。
- 令 r = ρ/ρ′，z = x/ℓ。下沉阶段用链式法则，得 v²/(gℓ) = 2z − z²/r。除起点外的零点为 z = 2r，仅当 2r ≤ 1 才在本段模型内。合力在 z = r 处为零，此时速率最大（所选三组均有 r < 1）。可在此暂停追问“浮力已经等于重力，为什么棒还在下沉？”
- 时间轴按解析解 z = r[1 − cos(t√(g/(rℓ)))] 驱动。0.35 组示范回升至初始位置，0.50 与 0.75 组在首次完全没入处定格，前者速度为零并将回升，后者仍向下运动。不能把部分浸入的变浮力公式延伸到完全没入之后。棒的颜色为示意。
- [PhET 浮力模拟](https://phet.colorado.edu/en/simulations/buoyancy)与 [PASCO 浮力实验视频](https://www.youtube.com/watch?v=ViIuaGq66BM)启发密度切换与排水体积读图。海平线构图参考 [MoMA 海景摄影赏析](https://www.moma.org/slideshows/364/4134)，刻度与暖金属质感参考[大都会艺术博物馆藏气压计](https://www.metmuseum.org/art/collection/search/629573)。本节图形、运动与交互均为原创，无远程运行依赖。

## §2.3 P06　山地列车上的摆锤

- 原课件第 67–70 页合为一次比较。先预测匀速上坡时的悬线方向，再从水平匀加速推广到沿直坡匀加速。全程在近似惯性系的地面系中列式，θ 从竖直向下量起，α 是轨道与水平的夹角。张力与重力按同一比例绘制，车外加速度箭头另用加速度标度。
- 只讨论摆锤相对车厢静止的构型。突然改变加速度时摆锤通常会摆动，滑杆切换的是不同稳态，不能把它当作启动过程。轻绳长度仅影响图中位置，不进入稳态结果。按斜轨分解也可得 T sin(α+θ) = m(a+g sin α)，T cos(α+θ) = mg cos α。
- 先将加速度调零，改变坡角，观察车厢转动而线仍竖直。再固定非零加速度，观察竖直分量增大、水平分量减小，解释张力增大而偏角减小。读数按 g = 9.8 m/s²，张力以 mg 为单位。
- 对照[摆锤与小车模拟](https://physlab.net/pendulum_cart.html)、[加速小车平衡演示](https://www.youtube.com/watch?v=YoPMPY1gYVw)与 [PhET 力和运动](https://www.compadre.org/portal/items/detail.cfm?ID=11483)，用候选方向和参数联动区分平衡与摆动。雪峰和红色车厢参考[瑞士山地铁路海报](https://plakatarchiv.com/kantone/Waadt_weitere_Bahnen/documents/doc1/pdf/full.pdf#page=95)及[苏黎世设计博物馆铁路导视展](https://museum-gestaltung.ch/en/exhibition/sbb-pictograms-125-years-orientation)。采用本节原创矢量图，无远程运行依赖。

## §2.3 P07　会后退的斜面

- 吴百诗上册例 2.4，原课件第 71–72 页。斜楔只平动，滑块保持接触，两接触面均光滑。切换观察者时保留同一物理时刻。随楔系只用来观察相对运动，动力学方程均在地面系中建立。青色点按等时间间隔标出整段轨迹，白虚线为末态斜楔轮廓。
- 先用加速度合成，再把滑块的对地加速度投影到沿坡向下方向。法向可核对 N = m(g cos θ − a_e sin θ)。整体水平方向无外力，消元后得到两加速度。提问“为什么相对斜楔的下滑加速度会大于固定斜面上的值？”再用大质量比检验。
- 坡角 35°，初始 M/m = 1。相对路程 3.9 m，演示为四倍慢放，结束时滑块仍受支持。质量滑杆比较各次实验相同的归一化时间，调节时暂停。以出发点为基准，斜楔位移为相对路程乘 cos θ 再除以 (1 + M/m)。
- [香港中文大学移动斜面解题材料](https://www.phy.cuhk.edu.hk/elearning/physproblems/Newtons_laws/Block_Sliding_on_a_Movable_Wedge_Analysed_by_Newtons_Laws/Solution.pdf)、[移动斜面视频](https://www.youtube.com/watch?v=-NtG9cY5YHg)、[GeoGebra 斜面模型](https://www.geogebra.org/m/rzgf9p53) 和 [PhET 力与运动](https://www.compadre.org/portal/items/detail.cfm?ID=11483) 用于比较受力图、运动与观察方式。参考[莫霍利-纳吉几何构成](https://www.nga.gov/artworks/152795-construction-ix)与 [MoMA 版画图录](https://www.moma.org/documents/moma_catalogue_1713_300296464.pdf#page=56)。几何图形、矢量和交互由本节原创实现。

## §2.3 P08　滑出桌边的链条

- 原课件第 74–75 页。比较同一条均匀柔链由静止释放的三种初始垂长。理想光滑导向槽约束路径，忽略转弯段长度、重力和耗散。转弯处导向力改变速度方向，不能把下垂段重力直接说成整条链的矢量合力。对各微元沿切向列式再分段求和，转弯两侧张力大小相等，合并得到 a = gx/L。
- 取 L = 1 m，g = 9.8 m/s²。按 x = L₀ cosh(t√(g/L)) 六倍慢放，表盘与数字读数给出物理速率。末步选择初始垂长后先显示对应的终态，重放可观察积分面积从零增长。可追问“如果 L₀ 恰为零会怎样？”理想静止解始终不动，不能把正垂长趋于零的末速极限当作该初值的实际离桌速率。
- 对照[滑链讲解视频](https://www.youtube.com/watch?v=d5NJUhPoWOg)、[桌边滑链的数值模拟](https://content.wolfram.com/sites/19/2011/02/Vrbik_Chain.pdf)和[休斯敦大学机械课](https://engines.egr.uh.edu/episode/332)，将理想导向条件写入题面。链环与金属色参考[大都会艺术博物馆藏项链](https://www.metmuseum.org/art/collection/search/156243)，悬挂构图参考 [MoMA 动态雕塑观察卡](https://www.moma.org/momaorg/shared/pdfs/docs/learn/ArtCard_MOVEMENT_CALDER.pdf)。链环为连续柔链的示意纹理，图形与动画均由本节独立绘制。

## §2.3 P09　圆锥摆

- 原课件第 78–79 页。先看轻绳扫出的锥面，追问“谁在改变速度方向？”切到过悬点、圆心与小球的竖直截面。金色和珊瑚色分别表示拉力、重力，青色为合力，不能再加一个向心力。正视图按同一比例绘出力的大小。
- 由水平方向的牛顿第二定律消去非零的 sin θ，再用竖直平衡求 h。可先请学生猜换成更重的球会怎样。保持绳长与转速，拉力随质量成比例变化，夹角不变。
- 末步可对照 0.71 和 0.70 转每秒。稳态解要求 h < l，等号对应零半径的极限。滑杆比较独立稳态，低于临界值只画静止参照，不模拟减速过渡。斜视图用正交投影，转动用四倍慢放，扇形细线表示绳在等相位间隔的位置。
- 参考 [Tom Walsh 的 GeoGebra 圆锥摆](https://www.geogebra.org/m/CaWHRz98) 的视角切换和[课堂演示视频](https://www.youtube.com/watch?v=NfhGH68AVMs)的问题情境。黄铜摆球与锥面线束分别取意于[史密森尼圆锥摆钟](https://www.si.edu/object/clock-conical-pendulum%3Anmah_852096)和[加博的空间构成](https://chazen.wisc.edu/collection/21692/linear-construction-in-space-number-2/)。图形和交互均由本节原创，离线可用。

## §2.3 P10　绞盘上的缆绳

- 原课件第 80–81 页。绳轻而柔软，圆柱固定，各圈彼此不压叠，忽略螺距。图示半圈，包角从握持端 B 向负载端 A 以弧度累计，故与反向取角的原讲义相比微分式符号相反。箭头标示方向，绳元张角放大，力的长度不按比例。
- 将向 A 滑动时，各处摩擦达到极限。径向合力平衡给出 dN = (2T + dT) sin(dθ/2)，切向为 df = dT cos(dθ/2)，取一阶项。一般静止且 A 端较紧时，1 ≤ T_A/T_B ≤ exp(μ_s θ₀)，不能一律取等号。
- 先问多绕一圈是否会把最小握力减半。末步固定负载 200 N，最大可用握力 40 N，μ_s = 0.20。连续临界圈数 ln(5)/(0.4π) ≈ 1.281，四个选项中最少 1.5 圈。图上红虚线与曲线交点为连续临界值。本模型用于课堂推理。
- 对照 [MIT 8.01 例 8.11](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter8.pdf#page=46)、[带传动临界滑动模拟](https://www.videophysics.com/belt-drive-tension)与[绳轮摩擦视频](https://www.youtube.com/watch?v=xj1Nj6_KrGk)，把临界条件改为可选择圈数的挑战。参考[海事博物馆绞盘模型](https://commons.wikimedia.org/wiki/File:CapstanCrewModel.jpg)及[航海绳结图版](https://www.mylasertools.com/art-library/nautical/knotted-rope-bend-01-knots-splices-and-rope-work-1912-acavx5)的绳股排线，仪器、受力图与曲线均原创绘制，无外部运行依赖。

## §2.3 P11　从地上提起一条链

- 原课件第 82–84 页。和 P08 比较，滑链各段等速率，此处只有离地段在动。选整条链，按竖直方向写动量定理。理想柔链无缠结，起链区域忽略长度，静止堆链的支持力等于其重量，无额外上冲作用。真实链环的刚度、弹跳与地面反冲可能改变测力结果。
- 由 p_y = λxv 得 F = λxg + λxa + λv²。最后一项是单位时间新提起的质量 λv 乘以速度变化 v。只有从 x = 0 静止开始且加速度恒定时，才可代入 v² = 2ax 得 λx(g + 3a)。
- 前四步可拖动、暂停和重放。以 4 m/s² 匀加速，六倍慢放至 0.90 m，链环为连续柔链示意，箭头 F 标方向。末步固定 x = 0.50 m、v = 2 m/s，切换两次独立实验，力箭头和各分项条长分别按比例绘制。匀速实验需有此前的启动阶段，不能把 a = 0 代入静止起步的特解。切换前先请学生预测哪个条形会消失。
- 参考[剑桥工程力学提链例题](https://www3.eng.cam.ac.uk/~hemh1/teaching/Part_IA_Mechanics_4_Dynamics_FILLED_IN.pdf#page=32)、[链条喷泉实验视频](https://www.youtube.com/watch?v=S5a8wUu1YjQ)和[落链测力交互实验](https://sandboxphysics.com/labs/falling-chain-scale/)，将力的分项比较用于本页。金属质感与悬链构图参考[大都会博物馆藏金链](https://www.metmuseum.org/art/collection/search/453186)和[Ruth Asawa的悬挂雕塑](https://www.moma.org/collection/works/216304)。图形、动画与交互均由本节原创实现。

## §2.3 P12　落在秤上的链条

- 对应原课件第 85–88 页，与 P11 的起链对照。选整条均匀柔链，取向下为正；空中段自由落体，落盘即停，无反弹，忽略堆积高度和秤的响应时间。地面对链的支持力与链对盘的压力大小相同。演示为理想模型，不是实测曲线。
- 先预测压力是否超过整链重力。落盘期间 ℓ = gt²/2 − h，N/(mg) = (3ℓ+2h)/L。若 h > 0，初次接触时就有速度，读数由零跃至 2h/L。全部落完前的左极限为 3 + 2h/L，落完后为 1，虚线表示切换，不能把过程公式外推到完全静止的状态。
- 播放按 8 倍慢放，L = 1 m，g = 9.8 m/s²，横轴为真实时间。滑杆可停在最后一环到达前后，末步可比较三种高度。链环只表示连续链的分段，曲线和数字均由连续模型算出。追问“高度加倍，峰值也加倍吗？”引导区分初始高度与链本身的长度。
- 对照[落链视频](https://www.youtube.com/watch?v=OufI0NBIx4w)和[交互实验](https://sandboxphysics.com/labs/falling-chain-scale/)，将预测、放慢和切换高度结合。参阅[真实链条的落秤实验研究](https://arxiv.org/abs/1005.2887)，真实链条的弯曲与张力可能使自由落体假设失效。参考[科学博物馆的黄铜秤盘](https://collection.sciencemuseumgroup.org.uk/objects/co8633724/weighing-scales-in-box-scales-weighing-device)与[阿博特的运动摄影](https://www.moma.org/momaorg/shared/pdfs/docs/press_archives/3241/releases/MOMA_1964_0028_1964-05-25.pdf)，图形和动画由本节原创绘制。

## §2.4 P01　地面是惯性系吗？

- 吴百诗上册第 38 页 §2.4.1，原课件第 89–91 页。回扣 §2.1 中常用的地面惯性系近似。从北极上方俯视，初始摆向与地面零刻度对齐。先请学生预测，再依次固定远星、固定地面。在两个讲解步骤间切换保留时刻，首尾两步也可以自由选择参照系。金色扇形表示相对偏角，摆动方向为无向直线，本页演示限制在四分之一转。
- 忽略公转等影响，以相对远星不转的地心系为近似惯性系。理想小角度摆动，悬点无扭矩干扰，初速度在初始竖直摆面内。地球逆时针自转，摆面相对北极地面顺时针偏转。一个恒星日约 86164 s，六个恒星小时对应 90°。10 s 的方位变化约 0.0418°。此为北极特例，不能直接用于其他纬度。摆球相位只作示意，星点不对应真实天区。
- 追问“若实验允许 0.1° 的方向误差，10 s 与 3 个恒星小时能做相同近似吗？”地面是否可视作惯性系要结合具体运动、时空尺度和测量精度。接下来用平动加速系中的物体进一步辨析合力与加速度。
- [亚利桑那州立大学演示](https://pirt.asu.edu/demos/1E20.10)、[达姆施塔特工业大学的傅科摆](https://www.physik.tu-darmstadt.de/der_fachbereich/ueber_den_fachbereich_physik/kunst_am_fachbereich_physik/foucoultpendel/index.en.jsp)、[交互视角演示](https://clickdeeper.com/concept/foucault-pendulum)用于核对运动和观察方式。参考[巴黎先贤祠教学图册](https://www.paris-pantheon.fr/enseignants/ressources-pedagogiques/documents/dossier-thematique-les-scientifiques-au-pantheon#page=13)及 [MoMA 藏 1906 年星图](https://www.moma.org/collection/works/51636)。星空、刻度、摆球与动画均由本节原创绘制。

## §2.4 P02　木箱明明没动，合力为零吗？

- 教材第 38 页 §2.4.1 加速车厢，原课件第 92–93 页。先问“没动是相对谁？”地面近似惯性系，车厢只作水平平动，地板足够粗糙，木箱相对地板始终静止。静摩擦阻止相对滑动趋势，制动时箱子有相对车厢向前滑的趋势。图中只画水平力，假设木箱为质点，箭头画在箱心。
- 加速实验中在地面系和车厢系之间切换，保持同一时刻。箱子相对车厢静止不意味着真实合力为零。在不旋转的车厢系引入惯性力 −ma₀，虚线表示它无相应的施力物体。该式不直接适用于上一页的旋转参考系。
- 末步比较三次独立实验，统一从向右 3 m/s 开始，a₀ 分别为 +1、0、−1 m/s²。按 x = 3t + a₀t²/2 三倍慢放前 2 s，制动结束时仍向右。木箱 5 kg，需 μ_s g ≥ 1 m/s²。实线 f_s 与虚线 F_i 等长反向，匀速时均为零。上方 v、a₀ 始终指列车对地速度和加速度，各类量使用独立比例尺。
- 参考[东北伊利诺伊大学加速小车问题](https://physics.neiu.edu/~anderson/courses/311/lectures/05_non_inertial_frames.pdf#page=7)、[Science Sims 参考系互动](https://sciencesims.com/simdocs/reference-frame-linear-V)和[加速系演示视频](https://www.youtube.com/watch?v=ASSOOyFUH2Q)。山岳与轨道构图参考[科学博物馆铁路海报](https://collection.sciencemuseumgroup.org.uk/objects/co228056/arlberg-orient-express-reproduction-poster)及 [MoMA 海报图录中的 Nord Express](https://www.moma.org/documents/moma_catalogue_2753_300299007.pdf#page=85)。图形与动画为本节原创，无在线依赖。

## §2.4 P03　谁在把球往外拉？

- 原课件第 94–95 页，接续平动加速系。地面近似为惯性系，盘绕固定竖直轴匀速转动。球视作质点，初速度已与盘匹配，拉紧的轻绳系在轴心，忽略空气阻力。光滑盘面不提供水平力。俯视图中红三角固定于地面，金菱形固定于盘，速度和力各用独立比例尺。
- 地面系的向心力由拉力提供。盘系中，球相对盘静止，只有惯性离心力需要加入水平平衡式。第四步拆开接触处，分别画绳对球、球对绳的作用，避免把同一球上的两个等大反向项当成作用与反作用。
- 可先在第四步问“剪绳后沿半径走还是沿切线走？”再进末步。以剪断时的半径向右为起点，地面系位置为 (R, Rq)，q = ωt，纵轴向上；转盘系将该向量旋转 −q。白点每隔 Δq = 0.2 取样。演示至 q = 1.6，球未离盘，两段演示的播放倍率不同。剪绳后球相对盘运动，转盘系除离心力外还有科里奥利力，末步只示轨迹。拖动进度或切换视角可比较同一时刻。
- 参考[斯沃斯莫尔学院转盘演示](https://demos.swarthmore.edu/physics/2015/06/centrifugal-turntable/)、[转盘模拟器](https://www.st-andrews.ac.uk/~bds2/ltsn/Edinburgh/turntable/documentation.html)和[犹他州立大学旋转平台视频](https://www.youtube.com/watch?v=PFWdZHAhaho)。盘面参考[科学博物馆的中心力仪器](https://collection.sciencemuseumgroup.org.uk/objects/co1827/king-george-iiis-central-forces-machine)与 [MoMA 旋转光学作品](https://www.moma.org/collection/works/81432)的材质与运动节奏。图形、轨迹和交互均由本节原创，运行时不访问外部资源。

## §2.4 P04　加速度计

- 取原课件第 96–97 页的机械表。俯视水平面，表壳沿图中上下方向做不转动的平动，忽略轻杆、指针及弹簧的质量。两弹簧端部有横向无摩擦导向，合力始终沿测量轴。给定恒定加速度，待阻尼消除摆动再读数。图示不模拟瞬态，也不讨论倾斜时重力的分量。
- 先投票再翻步。质量块和红色连接点分居支点两侧，臂长同为 L，两个平行力的力臂均为 L cos θ。惯性力和弹簧合力同向，力矩相反。取连接点上偏为正，平衡时 ma = kx，x = L sin θ。图示 L = 175/12 mm，m/k = 0.002 s²，刻度按反正弦定位。第四步可比较 ±3 m/s² 时的 ±6 mm。末步用匀速直线行驶检验对零读数的理解。
- 参考 [Accelerometer Spring Toy 交互模型](https://iwant2study.moe.edu.sg/lookangejss/02_newtonianmechanics_8oscillations/ejss_model_SHOHorizontalWithAccelerometerwee/)、[弹簧振子测量视频](https://www.youtube.com/watch?v=ifFEnnKD1wc)和 [phyphox 实验](https://phyphox.org/experiment/?hardware=accelerometer)。表壳与刻度参考[科学博物馆藏记录式加速度计](https://collection.sciencemuseumgroup.org.uk/objects/co58319/cambridge-instrument-co-recording-accelerometer-1959-with-1-10-sec-1962-and-1-sec-1927-time-markers)及 [Braun BC22](https://store.moma.org/products/braun-bc22-alarm-clock)。仪表和交互均为原创，无外链依赖。

## §2.4 P05　安全带为何会锁住？

- 将原课件第 98–102 页的惯性触发应用改为车感式安全带卷收器。只讨论水平直线运动时的平动惯性，不展开原例的旋转保险结构。先投票，再从地面解释相对前移，换到车厢系解释起摆的力矩，最后拖动时间并对比初速度相同的匀速与制动。图始终随车观察，第二步的箭头表示相对运动，第三步只标示车的加速度和惯性力。
- 轻杆、轻爪刚接，质量集中在摆锤，转轴无摩擦。由竖直向前取正角 θ，减速度大小 b，Lθ″ = b cos θ − g sin θ。地面系下，起摆瞬间摆锤水平合力为零，只适用于这个瞬间。演示选 L = 12 mm，b = 6 或 0 m/s²，g = 9.8 m/s²，演示前 55 ms。25° 为示意接触角，接触后定格。假设卷轴初始静止，仅显示锁爪接触，不模拟碰撞、织带拉出及乘员动力学。模型参数不代表实车规格，也不涵盖织带感应等其他锁止方式。
- 参考[车感式卷收器实物演示](https://www.youtube.com/watch?v=cyYRd8oQMxI)、[摆锤结构专利图](https://patents.google.com/patent/US4343444)、[三维动画](https://www.youtube.com/watch?v=QvhfotG6jGI)及[牛顿定律交互实验](https://digisimlab.com/newtons-laws-of-motion-lab/)。色块与倾斜构图参考 [MoMA 交通海报资料](https://press.moma.org/wp-content/uploads/2021/06/2-MoMA_Automania_Checklist_FINAL.pdf#page=18)。剖面图、织带纹理和交互均为本节原创，无在线资源依赖。

## §2.4 P06　上楼时，人一定超重吗？

- 对应原课件第 103–104 页。保留 60 kg、上行加速度 0.5 m/s²、g = 9.8 m/s² 和电梯系解法。承接 §2.1 P08，这次取乘客为研究对象，在只做平动的电梯系中列平衡式。N 表示支持力大小，测力秤读出人对秤的压力大小，单位牛顿。实线示重力与支持力，虚线惯性力仅示方向，箭头平移到乘客两侧便于比较。
- 第四步先定格在第 5 秒，请学生区分速度和加速度。首次播放从起点开始，可暂停、拖动和复位。理想测力秤响应无延迟。电梯从静止出发，0–2、2–4、4–6 秒的加速度分别为 +0.5、0、−0.5 m/s²。峰值速度 1 m/s，总上升 4 m，窗景下移量与位移成正比。分界处采用下一段的示数，阶跃为理想化处理。到站后读数恢复为 588 N。末步是独立的自由落体思想实验，忽略空气阻力，乘客与秤初速度相同。
- 参考 [TED-Ed 电梯动画](https://www.youtube.com/watch?v=2k-2IlJcaHg)、[电梯例题视频](https://www.youtube.com/watch?v=IEoFgpWZnZA)、[Build Physics 电梯互动实验](https://buildphysics.com/?experiment=elevator&source=experiment-library)及 [NASA 自由落体说明](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/free-fall-without-air-resistance/)。从 [Martin Lewis《城市之光》](https://www.moma.org/collection/works/71790)借鉴人物剪影与远处窗灯的明暗关系，从 [Hugh Ferriss 建筑立面图](https://www.metmuseum.org/art/collection/search/380577)借鉴对称竖向构图。夜景、人物、测力秤与曲线均为原创矢量绘制，离线运行。

## §2.4 P07　牛顿的世界，有多大？

- 章末回到吴百诗上册第 38 页 §2.4.2。首尾复用本章目录的轨道图，金线为圆轨道，虚线为撤去引力后的切线。近地圆轨道速率取约 8 km/s，图中距离不按比例。地心近似惯性系、弱引力、宏观卫星、普通精度下可用牛顿力学。精密计时等任务须另行评估误差。
- 以同一有静质量的粒子为例，比较动量大小。横轴 β = v/c，纵轴 p/(mc)，牛顿值为 β，相对论值为 β/√(1−β²)。显示的相对差以相对论值为分母。将滑块从 0.80 拉到 0.10，相对差从 40% 降到约 0.501%。没有适用于所有问题的固定速率分界线。
- 即使速率远小于光速，也可能观察到量子干涉。模拟相干等宽双缝、无路径信息、远场小角近似。探测屏内的横坐标 x 以半径为单位，按 sinc²(1.1πx) cos²(5πx) 在圆内拒绝采样，sinc(u) = sin(u)/u。亮点是模拟探测事件，不表示飞行轨迹或实验原始数据。固定随机种子便于前后对照。先展示 32 个点，再展示同一序列的前一万个点。可重演、暂停、继续或手动累加至 15000 个。微观粒子也可能有经典近似，关键在于所研究的效应和要求的精度。
- [OpenStax 相对论动量](https://openstax.org/books/university-physics-volume-3/pages/5-summary)和 [MIT 光速游戏](https://gamelab.mit.edu/games/a-slower-speed-of-light/)用于设计速度比较。[Bach 等人双缝实验](https://iopscience.iop.org/article/10.1088/1367-2630/15/3/033018)、[电子干涉累积视频](https://www.youtube.com/watch?v=PanqoHa_B6c)与 [PhET 量子干涉活动](https://quantum.vssec.vic.edu.au/download/PhET-ACTIVITY-QUANTUM-WAVE-INTERFERENCE.pdf)启发从单次事件转向统计分布。视觉参考 [Powers of Ten](https://eames.com/en/powers-of-ten) 的尺度往返和[康定斯基的圆形构图](https://www.guggenheim.org/artwork/1992)。本页绘图、交互均在本地运行。
