# 第六章　机械振动基础

§6.1 P01–P25、§6.2 P01–P10、§6.3 P01–P13 已制作，共 48 页、191 个放映状态。

## 对照资料

吴百诗《大学物理》上册目录（PDF 第 12 页），全章从印刷第 109 页开始。§6.1 简谐振动从第 110 页开始，§6.2 谐振动的合成从第 120 页开始，选学 §6.3 阻尼振动和受迫振动简介从第 124 页开始，习题从第 127 页开始。对应原课件 PDF 第 4、41、59 页。学校习题册第六章第 1 题的初态已用于 §6.1 P01，未照搬原题。

## 绘图仪

参考 [Exploratorium 的 Harmonograms](https://www.exploratorium.edu/exhibits/harmonograms) 和 [Science Museum Group 馆藏绘图仪](https://collection.sciencemuseumgroup.org.uk/objects/co60159/harmonograph-by-newton-1909-harmonograph)，用笔迹保存两个独立方向的运动。参考 [Len Lye 的 Figures of Motion](https://www.lenlyefoundation.com/page/figures-of-motion/4/91/) 对运动与形态的处理。图形、封面和交互均为原创，未复制第三方图像、视频或代码。

以横向振动周期为时间单位，横纵坐标分别为 A exp(−dt) sin(2πt)、B exp(−dt) sin(2πrt+φ)。同频模式 r=1、φ=π/3，倍频模式 r=2、φ=0，均无阻尼。衰减模式 r=1.018、φ=0.28 rad、d=0.028，展示 42 个横向周期。进度条为相对绘制进度，重放速度依模式调整。颜色只区分空间位置。封面取衰减模式完整模拟轨迹的横幅裁切。

## §6.1 P01　回到原处，就算振动了一次吗？

教材印刷第 110–111 页，图 6.2 和思考 6.1，参考课件第 2–6 页。取学校习题第六章第 1 题的初始位置及速度方向，演示周期另设为 4 s，不代入原题。无摩擦、弹簧质量忽略、在线性弹性范围内。位移 x = −A sin(πt/2)，t 以秒计，速度与位移使用同一时钟。

- 0 s 向左出发，2 s 向右穿过平衡位置，4 s 首次恢复初态。播放分两段停顿，前进或后退可直接到三个关键状态。
- 自审时拖动至 1 s、3 s，检查 ±A、速度归零和图线极值。检查暂停、复位、放映末步和反向切换。
- [oPhysics 弹簧振子](https://www.ophysics.com/w1.html) 启发交互观察。[PhET 弹簧模拟](https://phet.colorado.edu/en/simulations/masses-and-springs) 启发平衡位置与参照标记。[MIT 气垫导轨演示](https://www.youtube.com/watch?v=amfw2nABke4) 用于观察装置结构，课堂模型简化为一个滑块。
- [LACMA 所藏 Berenice Abbott《Bouncing Ball》](https://collections.lacma.org/object/144658) 启发暗底上的等时采样。这里把等时点标在位移图上。装置、图形与动画均为原创，未嵌入外部图片和视频。

## §6.1 P02　有周期，就一定是简谐振动吗？

教材印刷第 110 页 §6.1.1 定义及图 6.1，参考课件第 4 页。学校习题 1、4 后续分别用于初相、相位差。本页为原创判别题，起始相位与 P01 不同。

两种振动的振幅为 4 cm，周期为 6 s。令 c=cos(2πt/T)，甲为 Ac，乙为 A(c+2c³)/3。乙对 c 严格递增，端点与零点时刻均与甲一致。由 cos 的三倍角公式，乙含三次谐波。第 1 秒甲为 2 cm，乙为 1 cm。先投票，再应用定义，最后用必要条件排除乙。一个采样点吻合不足以证明甲是简谐振动。

- [PhET 波形游戏](https://phet.colorado.edu/sims/html/fourier-making-waves/1.0.2/fourier-making-waves_en.html) 启发先判断再比对的互动。[Exploratorium 沙摆](https://www.exploratorium.edu/exhibits/sand-graph) 启发用移动游标读取同一时刻的位移。
- [MIT 简谐运动习题视频](https://learn.mit.edu/video/10977/simple-harmonic-motion-and-introduction-to-problem-solving?playlist=10976) 供备课参考。[Josef Albers 的版画 Prefatio](https://www.moma.org/collection/works/65883) 启发以细线呈现曲线间的间距。图形及代码均为原创，无外部媒体依赖。
- 回归时检查投票不翻页，游标 0、1、3、6 s，反向返回 P01 末步和离页暂停。

## §6.1 P03　弹簧振子为何做简谐振动？

教材印刷第 110–111 页图 6.2、式（6.1）至（6.4），参考课件第 5–7 页。为学校习题第 3 题的整体受力分析铺垫，尚未进入该题的摩擦条件。

水平理想轻弹簧，k = 10 N/m，m = 0.40 kg，振幅 0.20 m。先比较同一位置的两个通过方向，再由胡克定律和牛顿第二定律得到运动方程，最后代入通解验证。两箭头各自按比例绘制，图像与滑块共用位移坐标。播放速度为实际的四分之一。反向经过切换到另一个时刻，不模拟外力冲击。

- [PhET 胡克定律](https://phet.colorado.edu/en/simulations/hookes-law) 启发图线与力箭头同步。[Physics Classroom 教师资料](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Vibrational-Motion/Vibrational-Motion-PDF-Version/VibrationalMotion.pdf) 用于设计方向预测题。
- [哈佛演示视频与装置](https://sciencedemonstrations.fas.harvard.edu/presentations/circular-motion-and-simple-harmonic-motion) 启发对齐参照位置。[MIT 简谐振动解题视频](https://ocw.mit.edu/courses/res-8-005-vibrations-and-waves-problem-solving-fall-2012/pages/problem-solving-videos/simple-harmonic-motion-and-introduction-to-problem-solving-1/) 供备课参考。
- [MoMA 馆藏 Dieter Rams HW1](https://www.moma.org/collection/works/3850) 启发仪表刻度和读数分层。装置、箭头、图线均为原创 SVG，不依赖外部媒体。
- 在本节目录运行 node --test force.test.mjs，检查 361 个相位的方向对照、牛顿第二定律、能量及边界。浏览器补查上一页往返、复位、暂停、端点与平衡位置。

## P04　位移、速度与加速度

教材图 6.3、思考 6.1，原课件第 7–8 页。沿用 P03 的振子，取正端点为计时起点。先在负端点看位移图的水平切线，选甲或乙，再对照四分之一周期处的负斜率和半周期处速度图的正斜率。最后在另一次过零时比较速度方向。各图共享时间轴，独立定标，不能按曲线高度比较不同物理量。播放用 8 秒演示一周期，端点和平衡位置按钮可分别切换两个时刻。

[交互图像](https://ophysics.com/w4.html)、[配图游戏](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Match-That-Graph/Video/VideoNotes.pdf?lang=en-US)和[教学视频](https://www.youtube.com/watch?v=6TQXZygxsTc)启发先判断再用游标检验的顺序。参考[双束示波器](https://collection.sciencemuseumgroup.org.uk/objects/co8413355/model-545b-dual-beam-oscilloscope)的分色轨迹与[图形谱](https://www.moma.org/collection/terms/score)的纵向对位。所有图线由本节模型计算，无外部素材请求。

在本节目录运行 node --test *.test.mjs 校验模型、导数与切线。复审时检查正负端点、两次过零、选择、播放、回退与窄屏。

## §6.1 P05　振幅、周期与频率

教材印刷第 112 页式（6.8）–（6.9），原课件第 9–10 页。新例取 k/m₀ = π² s⁻²，从正端点静止释放。四秒同尺度对照，先读 A 和 2A，改变释放位置验证等时性，再数完整周期，最后将质量变为四倍。原振动、振幅减半、质量四倍分别为 (4 cm, 2 s)、(2 cm, 2 s)、(4 cm, 4 s)。频率与角频率换算后可口算 ν = √(k/m)/(2π)。式（6.10）留到相位页。

借鉴 [PhET 实验活动](https://www.crashwhite.com/apphysics/materials/assignments/lab/activity-simple_harmonic_motion-phet.pdf) 的控制变量、[Khan Academy 教学视频](https://www.youtube.com/watch?v=tLOWcfeJ-74) 的读图方法与前页配图游戏的预测环节。版式参考[包豪斯档案馆海报](https://www.bauhaus.de/en/discover/article/our-history-part-4-a-statement-with-a-message-the-poster-collection/)，朱红标尺与墨绿曲线均由本地 SVG 绘制，无外部媒体依赖。

node --test *.test.mjs 检查模型、周期性与坐标。WebKit 实拍四步、对照切换、播放暂停及 4:3 回退。

## §6.1 P06　相位与初相

教材印刷第 112 页，原课件第 10–11 页。逆时针量角，用圆周运动的水平投影判别两次过零。最后把向右过零重新设为计时起点。相位盘显示模 2π 的方向，读数显示连续累积相位。速度箭头示意方向，接近端点时隐藏过短箭头。界面按周期归一化，慢放一周八秒。

[Math Insight 相位交互](https://www.mathinsight.org/applet/oscillator_phase)、[圆周运动投影视频](https://www.youtube.com/watch?v=9r0HexjGRE4)启发先猜方向再看箭头的演示。[德劳内的圆形构图](https://www.centrepompidou.fr/en/ressources/oeuvre/uxnaOhy)与[莫霍利-纳吉的透明材料实验](https://www.guggenheim.org/artwork/2987)启发色盘和透明扇形。全部几何由本节自行绘制，无外部媒体请求。

node --test phase.test.mjs 验证特殊相位、速度导数、重新计时和整周等价。WebKit 实拍检查四步、播放暂停、四分之一周期、复位与回退。

## §6.1 P07　两个同频振动的相位差

教材印刷第 112–113 页图 6.4、6.5，原课件第 12–13 页。保留图 6.4 的起始相位，把两条曲线叠在共同时间轴上，故意设置不同振幅。先定位最近的对应峰，量出时间差，再看同相与反相。滑杆每格 π/4。反相时两个最近峰等距，±π 等价。

参考 [oPhysics 相移模拟](https://ophysics.com/w4a.html)、[Desmos 参数作图](https://www.desmos.com/calculator/dbjvd5imrg) 和[读图视频](https://www.youtube.com/watch?v=BT6TuQxy0BI)。借鉴 [Bridget Riley 的版画](https://www.clevelandart.org/art/1982.174)与[麦克拉伦的双人舞](https://collection.nfb.ca/film/pas_de_deux_en)的并置与错位，使用不同线型保留交叉处的辨识度。图形由本节函数计算，无外部媒体依赖。

node --test duet.test.mjs 检查九档相差的峰时刻、周期等价与同反相。放映检查提问、超前、同相、反相、落后、复位、回退。

## §6.1 P08　想想看 6.5

吴百诗上册印刷第 113 页。设 u=2πt/T，按原图顺序重绘 (a) Ⅰ sin u、Ⅱ cos u，(b) Ⅰ −cos u、Ⅱ −sin u。以相邻峰时刻求 Δφ₂₁=ω(t₁−t₂)，取主值依次为 +π/2、−π/2。分图选方向、依次揭示、平移验证。淡线和峰标保留原图位置。

参考[图像匹配演示](https://www.youtube.com/watch?v=NRbtR1OcHwg)、[相位差读图](https://www.youtube.com/watch?v=v_oujF9RHK8)与[正弦信号相移](https://www.youtube.com/watch?v=n1oxwZEbxxM)的观察与检验方法。借鉴[瑞士海报](https://eshop.museum-gestaltung.ch/grqirjifcoiirq.html?id=9284&op=product)的网格和[阿尔伯斯色彩实验](https://www.library.unsw.edu.au/about-unsw-library/exhibitions-program/experiential-learning-program/interaction-of-color)的并列对照。图形自绘，无外部素材请求。

node --test readout.test.mjs 核验峰位、相位符号、平移中点与终点。浏览器检查分步、选择、平移、回退。

## §6.1 P09　位移、速度与加速度的相位关系

教材图 6.3，原课件第 14 页。对照第 4 页有量纲的曲线，改用三个等长相位指针。三条水平投影分别除以 A、Aω、Aω²。固定 ω>0，连续求导两次，按正振幅余弦形式比较相位。最后从 θ=π 起按两次前进 T/4，依次核对加速度、速度、位移的正峰值。

参考 [SHM 模拟](https://www.drhanburyphysics.com/labs/shm-resonance.html)、[UPV 教学视频](https://www.youtube.com/watch?v=gKw5FJqeD_M)、[Sahyun 相位挑战](https://sahyun.net/physics/html5/sinsinadd.htm) 的预测与检验方法。视觉参考 [Calder 动态雕塑](https://collections.lacma.org/object/131262) 与[康定斯基圆形构图](https://commons.wikimedia.org/wiki/File:Wassily_Kandinsky_Circles_in_a_Circle.jpg)。本页图形自行计算绘制，无外部媒体请求。

node --test trio.test.mjs 检查 361 个角度的归一化读数、导数及峰值顺序。浏览器复核四步、两次步进、播放暂停、复位、4:3 回退。

## §6.1 P10　两根弹簧的固有频率

原课件第 15–17 页。将静伸长与平衡位置附近的增量区分开，串联用等拉力、并联用等伸长。两个装置用相同质量，假设轻弹簧、无阻尼、无转动。最后一步采用等劲度弹簧，比较一个串联周期内各自完成的全振动次数。两装置均向下拉开同样距离，图中单根原长 120，mg/k 为 70，振幅 31，串联接点随物块移动一半。一般频率比不小于 2，等号仅在两劲度相等时成立。

参考 [MIT 弹簧演示](https://www.youtube.com/watch?v=ekd2MeDBV8s)、[PhET 胡克定律](https://demo-clix.tiss.ac.in/softwares/DOER/PhET/en/simulation/hookes-law.html) 和[宾州州立大学振动动画](https://www.acs.psu.edu/drussell/Demos/2-dof-coupled/2-dof.html)。借鉴 [Cooper Hewitt 的工业设计展](https://www.cooperhewitt.org/wp-content/uploads/2026/02/Large-Print-Labels-_-Art-of-Noise-_-Cooper-Hewitt-Smithsonian-Design-Museum.pdf#page=95) 的仪器面板布局。全部装置以 SVG 自绘，无外部媒体依赖。

node --test springs.test.mjs 验证一般公式及等劲度演示的运动。浏览器检查串并联推导、释放暂停、半周期与整周期、揭示答案、4:3 回退。

## §6.1 P11　振幅和初相的确定

教材印刷第 113 页式（6.11a、b），原课件第 18 页。自拟 3、4、5 三角形例，ω=2 rad/s，x₀=3 cm，v₀=−8 cm/s。横纵坐标均用长度，纵坐标取 −v₀/ω。半径给出振幅，方向角给出初相。末步用同时反号说明正切值的歧义。计算取 atan2 的主值，负横轴取 π。向左过零时初相为 π/2。两初值都为零时不赋予初相。

参考[初始条件模拟](https://shmbyas.netlify.app/simulator)、[初相视频](https://www.youtube.com/watch?v=WWbtn1o2RII)和[单位圆练习](https://www.evergreen.edu/sites/default/files/2023-05/unitcircle.pdf)。借鉴[利西茨基的 Proun](https://www.moma.org/collection/works/65155)及[康定斯基的点线面](https://shop.bauhaus-movement.com/bauhaus-book-9/)的几何构成，用实线、虚线和色面区分半径、分量和角度。全部图形本地绘制，无外部媒体依赖。

node --test initial.test.mjs 检查三组角频率下 189 组初始条件的反算与边界。浏览器检查四步、反号、向左过零、零振幅和 4:3 回退。

## §6.1 P12　想想看 6.6

教材印刷第 113 页。按原图初值和斜率重绘两条曲线，各显示 4/3 周期。Ⅰ 从 −A/2 向上走，Ⅱ 从 A/2 向下走。先试画初相互为相反数的候选曲线，再用 v₀=−Aω sin φ 排除一个解。主值分别为 −2π/3、π/3。末步仅在等振幅、同周期的演示下同步验证位移互为相反数。

借鉴 [TI 函数配图练习](https://education.ti.com/-/media/9250171FE98948348C52CBDC48544B60)、[Desmos 振动模拟](https://www.desmos.com/calculator/l2drxpbzqi)和[初相教学视频](https://www.youtube.com/watch?v=5G7SVg3-_Ng)设计试画与检验。参考 [Munari 正负构成](https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/1201351831)与[Abbott 摆动摄影](https://www.americanhistory.si.edu/collections/object/nmah_1321952)的对照和轨迹表达。原生 SVG，无外部媒体请求。

node --test guess.test.mjs 验证初位移、候选曲线导数与 401 对采样点。浏览器核验分步、改选、同步播放暂停与回退。

## §6.1 P13　教材例 6.1

印刷第 113–114 页。以 x₀=6 cm、向右运动选取 −π/3（与教材 5π/3 等价）。保留原题三问，第二问给出精确值，近似值在讲者备注中。第三问在同一图上增加 τ=t−5/6 的时间尺，负数表示新计时起点之前。慢放一周期用八秒，轨道箭头标示运动方向。

参考 [TI 配图活动](https://education.ti.com/-/media/9250171FE98948348C52CBDC48544B60)、[初相视频](https://www.youtube.com/watch?v=_WTvmO6mX6I)、[简谐运动讲义](https://sibor.physics.tamu.edu/wp-content/uploads/sites/15/2022/03/chapter11HASversion42.pdf)，结合[时刻表图形设计](https://informationandvisualization.de/blog/travel-information-visualization)和[高速摄影](https://smarthistory.org/edgerton-milk/)的时刻对照方法。SVG 本地绘制，无外部媒体依赖。

node --test example.test.mjs 检查两初相、半秒时刻、过零时刻及 481 个采样点的新旧时间表达与导数。浏览器实拍候选曲线、三问、播放暂停、拖动与 4:3 回退。

## P14　振幅从哪里量起？

吴百诗上册第 113 页「想想看 6.7」。先让学生选 ac、ab 或 cb，辨认伸长量与振幅的起点。用静平衡消去重力项，再从 c 静止释放，拖到半个周期处比较两端点。最后在运动中切换正方向，观察同一位置的读数反号，余弦初相相差 π。

量尺和预测交互参考 [PhET 教师指南](https://stemonline.cachefly.net/wp-content/uploads/2021/03/masses-and-springs-basics-html-guide_en.pdf)、[Mount Royal 弹簧模拟](https://modularphysics.mtroyal.ca/map/Classes/info/shm/spring/info.html)与[竖直振子视频](https://www.youtube.com/watch?v=97IRsLPd-ac)。造型参考[昆士兰大学弹簧秤](https://physicsmuseum.uq.edu.au/spring-balance)与[考尔德《Four Directions》](https://www.metmuseum.org/art/collection/search/490231)的悬挂与留白。图形、动画和交互均在本节实现，无外部媒体依赖。

## P15　振子停下的一瞬，能量在哪里？

吴百诗上册第 116 页式 6.17、6.18。先以位移为横轴，沿同一条竖线读出动能和势能。让学生预测半振幅处的占比，再把球拖到另一侧验证对称性。下一页改用时间轴，区分势能抛物线和势能随时间的曲线。

参考 [OpenStax](https://openstax.org/books/college-physics-2e/pages/16-5-energy-and-the-simple-harmonic-oscillator)、[oPhysics](https://ophysics.com/w1.html) 和 [Energy Skate Park 演示](https://www.youtube.com/watch?v=0N134Nria3Q)，把读能量条的操作移入势能图。借鉴 [Kelly《Green Curves》](https://www.moma.org/collection/works/109764) 的曲线分色和 [Albers 的色彩研究](https://www.sfmoma.org/artwork/79.122/)，用两种深色衬托亮色读数。全部以本地 SVG 与解析式实现。

## P16　振子往返一次，势能起伏几次？

吴百诗上册第 116 页图 6.6、式 6.17。沿用 P15 的理想弹簧振子与能量函数，将位移图与能量图按时间对齐。先预测半程变化，再逐条揭示势能与动能。用双游标检验任意相隔半周期的状态，最后以降幂公式说明最小正周期。一般初相只使曲线平移。

参考 [The Physics Classroom 弹簧实验](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Waves-and-Sound/Mass-on-a-Spring/Exercise-2/MassOnaSpring2.pdf?lang=en-US)、[Mount Royal 能量演示](https://modularphysics.mtroyal.ca/map/Classes/info/shm/springEnergy/showme.html) 和 [Khan Academy 图像教学](https://www.youtube.com/watch?v=zJtCmpH--70)，将预测与检验放在同一页。借鉴 [Bridget Riley《Current》](https://www.moma.org/collection/works/79998) 的线条节奏和 [Anni Albers《Tapestry》](https://www.moma.org/collection/works/2613) 的经纬组织，以纵向游标贯穿曲线。图形和交互均为本地实现。

## P17　动能和势能，平均各占多少？

吴百诗上册第 117 页。先区分四个交点和整周期平均，再从等面积矩形引入积分。拖动水平线比较盈亏，改变初相检验结论。纵轴以平衡位置为势能零点，面积的量纲为能量乘以时间。

借鉴 [GeoGebra 平均值实验](https://www.geogebra.org/m/m7GGErDY) 的等面积构造、[PhET 能量滑板](https://psrc.aapt.org/items/detail.cfm?ID=4494) 的预测与反馈及[简谐振动图像视频](https://www.youtube.com/watch?v=swhnbdsj4rA) 的读图方法。参考 [Agnes Martin 的水平线](https://fisher.access.sfmoma.org/429/) 与[葛饰北斋《Wave》](https://www.metmuseum.org/art/collection/search/56186)，用橙色实面和蓝绿条纹区分水平线上下的面积。图形和交互均为本地实现。

## P18　单摆总是做简谐振动吗？

吴百诗上册第 115–116 页例 6.4、式 6.14–6.16。右偏为正。第一步在释放瞬间对悬点取矩，第二步按弧度展开。第三、四步叠放非线性数值解和线性近似，保留相同的时间读数切换 5° 与 60°。最后一幕停在 2.25 个小角度周期，虚环恰在中线，金球仍偏右。用算术几何平均求周期比，同时用数值积分、能量守恒和首次过零时间检验。

参考 [myPhysicsLab 单摆](https://myphysicslab.com/pendulum/pendulum-en.html)、[PhET 摆实验室](https://clixplatform.tiss.ac.in/phet/en/simulation/legacy/pendulum-lab.html) 和[大小角度对照动画](https://www.youtube.com/watch?v=1TR856BWAX0)。借鉴[史密森尼馆藏摆的照片](https://siarchives.si.edu/collections/siris_arc_398143)中的金属质感与[莫霍利–纳吉的空间构成](https://www.guggenheim.org/artwork/2987)中的虚实对照。傅科摆仅作外形参考，演示模型限定在竖直平面内。图形、动画、刻度均在本节本地生成。

## P19　圆盘和细环，谁先完成一次往返？

原课件第 37 页复摆。控制质量、半径、初始摆角和悬挂方式，只改变质量分布。先预测，再用转动定律、平行轴定理求出周期比。动画按小角度模型演示，在圆盘第一次回到起点时自动停下，可拖动到三个圆盘周期。注意相同摆角下比较重力矩，不能把同一时刻当作同一摆角。

参考 [UFC 复摆虚拟实验](https://www.laboratoriovirtual.fisica.ufc.br/pendulo-fisico?lang=en)、[PASCO 复摆实验手册](https://cdn.pasco.com/product_document/Physical-Pendulum-Set-Manual-ME-9833.pdf)、[中央大学环摆演示](https://www.youtube.com/watch?v=OyUZVa66JKM) 与 [ComPADRE 复摆模拟](https://www.compadre.org/introphys/items/detail.cfm?ID=7244)。借鉴莫霍利–纳吉[《Circle Segments》](https://www.museothyssen.org/en/collection/artists/moholy-nagy-laszlo/circle-segments)中圆形与留白的关系，把质量分布的差异直接画成实面和空环。全部图形与联动均在本节实现。

## P20　给摆加上两根弹簧

教材第 117 页例 6.5。用最低点与端点两幅图确定能量，强调两根弹簧一伸一压都储能，按二次近似得到弹性势能 ka²θ²。撤去弹簧作用的极限回到单摆。末步将连接点从 0.2ℓ 下移至 0.8ℓ，分别从 5° 释放，比较频率和能量占比。移动连接点会重置时间，避免把改变约束的过程误读为自由振动。

参考 [PhET 摆实验室](https://www.compadre.org/portal/items/detail.cfm?ID=8229)、[弹簧实验](https://www.compadre.org/portal/items/detail.cfm?ID=14757) 与[弹簧摆实验视频](https://www.youtube.com/watch?v=M1_56LgqcQc) 的参数控制与观察方式，运动方程按本题独立建立。参考[史密森尼伽利略摆钟模型](https://americanhistory.si.edu/collections/object/nmah_856876)与[宝玑座钟](https://www.rct.uk/collection/2767/floor-standing-clock)的支承结构和材质对比。装置与能量条均在本节本地绘制。

## P21　匀速转动，投影也匀速吗？

教材第 118 页图 6.7(a)，原课件第 25–26 页。把初始方向、当前方向及投影分步呈现。水平投影和曲线纵坐标等比例，末步切换初相 ±60°，先隐藏曲线再播放，区分同一位置的两种运动方向。

参考[哈佛圆周运动投影实验](https://sciencedemonstrations.fas.harvard.edu/presentations/circular-motion-and-simple-harmonic-motion)、[演示视频](https://www.youtube.com/watch?v=J2gpEgjy1qg)、[交互单位圆](https://www.analyzemath.com/unitcircle/unit_circle_applet.html)与 [Physics High](https://www.physicshigh.com/shminteractive) 的运动和图像对照。借鉴[古根海姆康定斯基展览](https://www.guggenheim.org/wp-content/uploads/2021/10/guggenheim-press-kit-vasily-kandinsky-around-the-circle-20211005.pdf)的圆形构图与色块关系，金色标示辅助旋转，青色标示位移。图形和交互均在本节本地实现。

## P22　速度为什么比位移超前四分之一周？

教材第 118 页图 6.7(b)，想想看 6.14 第二问。P09 从求导引出相位差，本页从端点的切向速度和向心加速度出发。切换箭尾位置时三条独立标尺上的水平分量不变。最后由速度符号在两个候选点中选出初相，按逆时针方向读图。

参考 [GeoGebra 单位圆互动图](https://www.geogebra.org/m/QeWCAmWD)、[UPV 运动学演示](https://www.youtube.com/watch?v=jqpSkWQAzq8) 和 [Phase Match](https://ludo.prismtic.com/sim/phase-match/) 的预测与验证方式。借鉴[包豪斯档案馆海报](https://www.bauhaus.de/en/discover/article/our-history-part-4-a-statement-with-a-message-the-poster-collection/)和[阿尔伯斯色彩研究](https://www.nga.gov/artworks/55903-interaction-color)，用暖白底和三色箭头区分物理量。所有几何与交互在本节独立实现。

## P23　从音叉尖端的运动读出初相

教材第 118–119 页例 6.6。先指明右叉齿尖端、正方向和零点，再分别讨论正向过零、负端点、正半振幅向左三个初态。末步先只显示两个候选位置，再用速度判别。振幅统一以毫米表示。慢放中叉齿反向弯曲为示意，位移、速度、相位、模拟时间共用题给的运动方程。

参考[宾州州立大学振型动画](https://www.acs.psu.edu/drussell/Demos/TuningFork/fork-modes.html)、[音叉慢动作](https://www.youtube.com/watch?v=1SLMovzIw6E)、[GeoGebra 振子](https://www.geogebra.org/m/Hr33B5Bt)及[爱荷华大学课堂演示](https://instructional-resources.physics.uiowa.edu/3d4630-tuning-fork-motion)。取材于[剑桥惠普尔博物馆](https://www.whipplemuseum.cam.ac.uk/explore-whipple-collections/acoustics/lissajous-tuning-forks-standardisation-musical-sound)及[科学博物馆馆藏音叉与底座](https://collection.sciencemuseumgroup.org.uk/objects/co5935)的金属光泽和支架比例。图形与交互均为独立实现，无外部媒体依赖。

## P24　相位超前，就一定先过零吗？

教材第 119 页例 6.7。由两初态画矢量，再量出相位差。先看 0.625 s 和 1.25 s 的反向过零，再比较 1.25 s 和 3.125 s 的同向过零。两条轨道自上而下对应①、②，箭头只表示方向。播放在三个事件和周期末暂停，允许拖动复查。

参考 [Physics Lens 相位差模拟](https://www.physicslens.com/phase-difference-simulation/)、[相位匹配挑战](https://www.sahyun.net/physics/html5/sincosplot.htm)与[相位差教学视频](https://www.youtube.com/watch?v=v_oujF9RHK8)，把匹配曲线改为匹配同向过零。借鉴 [MACBA 藏杜尚旋转圆片](https://www.macba.cat/en/obra/r3392-rotoreliefs/)和[阿尔伯斯的色彩构成](https://www.themodern.org/collection/2066)，以双色矢量和随动斜纹扇形表现相位差不变。图形及交互均独立实现。

## §6.1 P25　没有弹簧，船为什么会上下振动？

全章复核补入原课件第 38–39 页。把斜舷示意明确改为直壁等截面平底船，先找静平衡位置，再量排水体积的变化，比较回复力与弹簧弹力。金色实底和空底斜线分别表示排水量增加和减少。模型忽略水的附加质量和阻尼，周期公式只用于给定假设。保留原有页码，以船上一个点的运动过渡到正交振动合成。

参考 [MIT 船舶水动力学习题](https://ocw.mit.edu/courses/2-016-hydrodynamics-13-012-fall-2005/89168cae5eaf0838f535637fc561a79b_hw7_sol.pdf)、[浮块交互演示视频](https://www.youtube.com/watch?v=7qQimrfB5Fk)、[PhET 浮力课堂活动](https://virtualscienceteachers.org/activities/phet/buoyancy-basics/07-forces-when-floating.html) 和 [吉田博帆船版画](https://moku-hanga.org/hiroshi-yoshida/artwork/sailing-boats-forenoon)。取层叠远山和水面横纹作为船体运动的静止参照。原创 SVG，无外部媒体依赖。

## §6.2 P01　两列声波相遇，空气质点能静止吗？

教材印刷第 120 页、图 6.8，原课件第 41 页。聚焦一个质点的小振幅同向、同频运动，先取等振幅。第一步预测，第二步按同一时刻相加，第三步比较瞬间过零与持续静止，第四步在 0° 至 180° 内寻找合振幅等于分振幅的相位差。调相改变整个稳态解，不模拟调节时的瞬态。后续从一般振幅、初相推导到相位差特例，再转入拍与正交振动。

教学参考 [双扬声器干涉演示](https://www.youtube.com/watch?v=b87QZtYKmqo)、[oPhysics](https://ophysics.com/waves4.html) 和 [Physics Classroom 逐点叠加练习](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Waves-and-Sound/Wave-Addition/Wave-Addition-Exercise/WaveAddition.pdf?lang=en-US)。借鉴 [Ben Laposky 的电子图像](https://digitalartmuseum.org/laposky/index.html)与 [Lines Vertical](https://www.nfb.ca/film/lines_vertical/) 的线条节奏。共用时间游标和等比例纵轴，轨迹、目标线和相位挑战均由本节代码绘制，不加载外部媒体。课堂可拖到 T/4，先问零位移能否说明质点静止。

## §6.2 P02　两根矢量一起转，合振动为何同频？

教材印刷第 120 页式 6.19、6.20，原课件第 41–42 页。先从两根矢量的共同转动理解频率不变，再由点积与初始分量求振幅和初相。投影采用有向线段，分行显示以免正负抵消时相互遮挡。等幅 120° 接续 P01 挑战；等幅 180° 时不为零矢量指定初相。采用 atan2(S,C) 处理象限及 C=0 的情形。

教学参考 [UNSW Physclips 矢量合成动画](https://animations.physics.unsw.edu.au/jw/phasor-addition.html)、[同频正弦量合成视频](https://www.youtube.com/watch?v=NguxRMsawJU) 和 [PhET 矢量相加互动实验](https://clixplatform.tiss.ac.in/phet/en/simulation/legacy/vector-addition.html)。参考古根海姆馆藏 [加博的线构成](https://www.guggenheim.org/artwork/1383) 与 [康定斯基《构成第八号》](https://www.guggenheim.org/artwork/1924)。细线连接平行四边形两组邻边，转动时帮助观察形状不变；读分量时减弱细线。图形及交互均独立实现。

## §6.2 P03　反相时，为什么还在振动？

教材第 120–121 页图 6.8、例 6.8，课件第 44 页。以两分振幅 4 cm 和 2 cm 为例。横轴分别为相位差和时间，前者比较不同的稳态，后者只画所选的一种。上图细线以色彩和长度表示合振幅，下图标出初始位置及振幅界线。极值邻近若按两位小数会误读为端点，则用严格不等号。末步交换分振幅，对照初相 0 与 π。此变式只改变一个条件，不另加习题。

参考 [Khan Academy 干涉演示](https://www.khanacademy.org/science/physics/waves-and-optics/interference-of-waves/a/constructive-and-destructive-interference)、[波形实验](https://www.popfun.org/learn/waveform/) 与 [交互模拟](https://tootangy.com/tools/wave-interference/)，将调参设计成寻找最小值的挑战。借鉴 [Bridget Riley 的 Elapse](https://www.clevelandart.org/art/1982.174) 与 [Müller-Brockmann 的 Musica Viva](https://www.moma.org/collection/works/4885) 的线条节律和版面秩序。图表和交互独立实现，无外部媒体依赖。

## §6.2 P04　两个稳定的纯音，为何忽强忽弱？

教材第 121–122 页图 6.10–6.12、式 6.21，原课件第 45–47 页。先试听两秒，数强到强的间隔。再停在 0.25 s 观察相消，比较 0.50 s 恢复同相，得到拍频。最后保持 440 Hz，从三种较高频率中选出两秒六拍的组合。初相均取零，两个余弦同幅。主图只画正负包络，避免在投影上混叠。声音用 Web Audio 合成，点击才发声，首尾 8 ms 渐变，切步、离页或隐藏时停止。

参考 [双音模拟](https://www.physicsoftheuniverse.com/sim/sound-beats.html)、[音叉演示视频](https://www.youtube.com/watch?v=yia8spG8OmA)、[圣母大学实验](https://sites.google.com/nd.edu/ndphysicsdemos/oscillations-waves/wave-motion/tuning-fork-beats) 及 [NEXUS 练习](https://compadre.org/nexusph/course/Workout_Beats)。借鉴[计算机历史博物馆电子图像](https://www.computerhistory.org/revolution/artifact/208/563)和[加博的动态构成](https://www.guggenheim.org/artwork/1383)对线与面的处理。图像、听辨题、双音均自行实现，不嵌入外部媒体。

## §6.2 P05　慢变因子是 1 Hz，为什么每秒有两拍？

教材第 122 页图 6.12 与式 6.21、原课件第 45–47 页。用上一页的 440 Hz 和 442 Hz 推导和差化积。上图一秒，下图只看选定时刻起的十毫秒，避免整段快速振动挤成色块。先看两分振动，再与快速余弦参考线比较。0.50 s 的负号使快速振动反相。翻转负半波时保持实际位移不变，从绝对值的周期直接读出拍频。

参考 [伊利诺伊大学讲义](https://courses.physics.illinois.edu/phys406/sp2017/Lecture_Notes/P406POM_Lecture_Notes/Beats_Phenomenon.pdf)、[GeoGebra 拍演示](https://www.geogebra.org/m/aWFtx69x)、[Khan Academy 推导](https://www.youtube.com/watch?v=BZDVrfAFs64) 与 [Exploratorium 的 Oscylinderscope](https://annex.exploratorium.edu/xref/exhibits/oscylinderscope.html)。借鉴 [Getty 的包豪斯纸构成练习](https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/img/albers_3D_exercise_freeform_pattern.pdf) 设计负半波的折叠对照。曲线和交互独立实现，无外部媒体依赖。

## §6.2 P06　每秒四拍，琴弦偏高还是偏低？

教材第 122 页想想看 6.17。暂隐“过紧”，先问四拍能否定方向。436 Hz 和 444 Hz 与 440 Hz 产生相同拍频；弦长、线密度固定时，张力增大使基频升高，故原题取 444 Hz。末步用 434–446 Hz 的模拟调音器检验。每步改变 1 Hz，试听一秒。两纯音同初相、等幅，包络按最大值归一化。图中青线标明 A 弦，琴身局部为示意，不表示实际调音位置。

教学参考 [悉尼大学音叉与拍实验](https://www.physics.usyd.edu.au/super/physics_tut/activities/Waves_and_Optics/Tuning_Forks_and_Beats.pdf)、[蒙大拿州立大学演示视频](https://physics.montana.edu/demonstrations/video/3_oscillationsandwaves/demos/tuningforkbeats.html)、[双音模拟](https://taroimolab.com/en/sims/beats/) 和 [BYU 琴弦演示](https://stokes.byu.edu/teaching_resources/violinstanding.html)。琴身轮廓和木色参考[巴黎音乐博物馆制琴图纸](https://deneb.philharmoniedeparis.fr/uploads/documents/6364e99224da6_sarasate_plan_bd.pdf)与[阿什莫林博物馆馆藏小提琴](https://www.ashmolean.org/node/179001)。独立绘制 SVG，复用本节双音模型，无外部媒体依赖。

## §6.2 P07　一支笔，两个方向，会画出什么？

教材第 122–123 页式 6.22 与图 6.13、6.14，原课件第 48 页。沿用教材正弦约定，φ 为横向初相减纵向初相。取 A:B=10:7。先读两个同步滑块，再绘一周，归一化后消去时间，最后比较 ±π/3 在同一椭圆上的相反旋向。默认完整轨迹用于静态展示，重绘用时 6 秒。箭头由切向速度决定；绘制过程中只显示已经经过的箭头。

参考 [广东工业大学课件](https://dxwl.gdut.edu.cn/di6zhangzhendongxuejichu.pdf)、[GeoGebra 绘图仪](https://www.geogebra.org/m/e2fGNwJz)和[格拉斯哥科学中心演示](https://www.youtube.com/watch?v=n0D8O9wtYcg)。从[科学博物馆绘图仪](https://collection.sciencemuseumgroup.org.uk/objects/co60268/donkins-harmonograph-drawing-machines-harmonograph)的机械结构与[莫尔纳线条作品](https://www.themorgan.org/drawings/item/405692)的网格秩序中提取导轨、笔迹与纸面元素。图形及交互独立实现，模型不计阻尼，无外部媒体依赖。

## §6.2 P08　怎样把一条线段变成圆？

教材第 122–123 页图 6.13、6.14，原课件第 49–51 页。沿用教材的 φ=φx−φy，与原课件相反。先切换同相与反相，沿线测量有符号位移。再固定四分之一周期的相位差，调大纵向振幅直到轨迹成为圆。通过起点和初速度判断旋向，最后从九幅等幅示波图中寻找轨迹重合而旋向相反的配对。可暂停或逐时刻拖动。

教学参考 [兰州大学示波器实验](https://phylab.lzu.edu.cn/pdf/sscl.pdf)、[GeoGebra](https://www.geogebra.org/m/vRA9prdc)、[蒙大拿州立大学示波演示](https://physics.montana.edu/demonstrations/video/3_oscillationsandwaves/demos/lissajousfiguresscope.html) 和 [圣安德鲁斯大学曲线交互](https://mathshistory.st-andrews.ac.uk/Curves/Lissajous/curvesapplet/)。参考[蓬皮杜中心馆藏示波图](https://www.centrepompidou.fr/en/ressources/oeuvre/cqELk7o) 与 [Buffalo AKG 馆藏电子图形](https://buffaloakg.org/artworks/p20244-oscillogram%C2%A0analog-grafik-d3-dance-electrons) 的光迹层次。所有轨迹由方程直接生成，无外链媒体依赖。

## §6.2 P09　回到原点，就是一个周期吗？

吴百诗上册第 123 页图 6.15、参考课件第 54 页。先沿频率比 2∶1 的上半环追问速度方向，再让学生比较两次过原点的状态。改用 3∶2，固定纵向初相，切换三个横向初相，区分轨迹形状和最小公共周期。以 √2∶1 收束，有限时长的描迹用于观察，非周期性由反证法给出。

教学参考 [蒙大拿州立大学示波器视频](https://physics.montana.edu/demonstrations/video/3_oscillationsandwaves/demos/lissajousfiguresscope.html)、[MacTutor 交互曲线](https://mathshistory.st-andrews.ac.uk/Curves/Lissajous/curvesapplet/) 和 [Lissajous Explorer](https://c00lnerd.com/simulations/lissajous-explorer)。从[蓬皮杜中心 Oscillogrammes](https://www.centrepompidou.fr/en/ressources/oeuvre/ceE7Goz) 和 [Oscillion #18](https://www.ragnardigital.art/collection/oscillion-18) 借鉴暗场曝光与光线叠加。颜色按横坐标分布，速度方向由解析导数计算。全部为本地 SVG，无外部媒体依赖。

## §6.2 P10　怎样让光迹稳定下来？

吴百诗上册第 123 页图 6.15 及测频应用，原课件第 54–58 页。按横向相位减纵向相位约定，先看 100.25 Hz 和 100 Hz 的短时轨迹，再切换频差。每帧采样从读数时刻开始的一个纵向周期，未强行闭合。第三步每次改频都从给定初相重新计时。第四步沿用 P09 的 3∶2 与 π/8，取一个完整公共周期，用解析极值标记切点。避免把一切稳定图形都误判为同频。

参考 [爱荷华大学演示](https://instructional-resources.physics.uiowa.edu/3a8020-lissajous-figures-oscilloscope)、[X–Y 模式视频](https://www.youtube.com/watch?v=0kCrpeyBw-U)、[交互示波器](https://electricalnotebook.com/lissajous-pattern-simulator/) 和 [《大学物理》测频文章](https://dxwl.bnu.edu.cn/CN/abstract/abstract2627.shtml)。从 [Tekscope 1969](https://w140.com/tekwiki/images/7/76/Tekscope_1969_V1_N1_Feb_1969.pdf) 与[计算机历史博物馆 Oscillon 4](https://www.computerhistory.org/revolution/artifact/208/563) 提炼刻线、余辉与实验手册的纸色。使用本地原创 SVG 与交互，无外部媒体依赖。

## §6.3 P01　振幅变小，机械能去了哪里？

吴百诗上册第 124 页图 6.16、6.17，原课件第 59–61 页。先比较同一振子从静止释放后的两条轨迹，再比较相隔两个周期的上方转折点，最后从阻力功率解释机械能的去向。位移以静平衡位置为原点，球心、图上亮点、余能百分比由同一解析解给出。初始位移 10 cm，阻尼角频率 π rad/s，衰减系数 ln(2)/4 每秒，比较时保持 k/m 不变。

参考 [PhET 弹簧实验](https://phet.colorado.edu/en/simulation/masses-and-springs)、[UPV 阻尼振动视频](https://www.youtube.com/watch?v=dzBcG9Jq-48) 与 [MIT 单自由度振子课程](https://live.ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/resources/lecture-20-linear-system-modeling-a-single-degree-of-freedom-oscillator-1/)。借鉴 [Berenice Abbott 的物理摄影](https://arts.mit.edu/wp-content/uploads/2014/07/ABBOTT-PRESS-RELEASE-MIT1.pdf) 和 [Marey 的连续摄影](https://www.metmuseum.org/art/collection/search/265094)，用深底高亮点与连续曝光式轨迹连接装置和时间图。模拟为原创 SVG，不依赖外部媒体。

本节后续覆盖：黏滞阻尼运动方程，弱阻尼的解、包络与周期，临界与过阻尼，周期驱动、瞬态和稳态、振幅与相位响应、共振及其应用。按教材逐页核对。

## §6.3 P02　弹力和阻力，总是同向吗？

教材第 124 页图 6.16、式（6.23），参考课件第 60–61 页。用四组独立的瞬时状态对照同位反速、过原点和折返。取静止介质，水平轨道光滑，弹力、黏滞阻力与合力共用 160 px/N 的比例尺。正文沿用教材 μ、n、ω，分别对应参考课件 γ、β、ω₀。读出第一个负号来自位移，第二个来自相对介质的速度，再由牛顿第二定律归一化。

借鉴 [myPhysicsLab 弹簧实验](https://www.compadre.org/Portal/items/detail.cfm?ID=3511)、[PhET 胡克定律](https://phet.colorado.edu/en/simulations/hookes-law) 的状态操控与力矢量、[质量弹簧阻尼模型视频](https://www.youtube.com/watch?v=PwlntnWtqJc) 的建模次序。参考 [Vitra 设计博物馆包豪斯展](https://www.design-museum.de/fileadmin/user_upload/Bilder/Ausstellungen/A65_Bauhaus/Press_Images_Bauhaus_DE_EN.pdf) 的几何分区与色彩组织，在深色工程图上以青、橙、金区分三种读数。全部 SVG 和状态计算为本节原创，无外链媒体。

## §6.3 P03　振幅在减小，周期怎么量？

教材第 124 页图 6.17 和式（6.24）、（6.25），原课件第 62 页。令 x=e^(−nt)u，得到简谐方程。选 φ=−π/2，让质点沿正方向经过平衡位置。先分辨位移与指数包络，再比较 1 s 和 2 s 的过零方向及速率，最后固定固有角频率，调节 n/ω，对照无阻尼轨迹。前三步取 n=0.25 s⁻¹、ω′=π rad/s，第四步保持 A 和 φ 不变，初速度随阻尼改变。衰减周期指同向过零间隔，不代表状态严格重复。

参考 [MIT 振动与波讲义](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/910ef4a939ed4daa2eafd1f5b06f24fa_MIT8_03SCF16_Lec2.pdf)、[阻尼振子演示视频](https://www.youtube.com/watch?v=IokpYk5mTas)、[GeoGebra 交互实验](https://www.geogebra.org/m/cvveycvd)。从 [Exploratorium 绘图仪](https://www.exploratorium.edu/exhibits/harmonograms) 和 [Vera Molnár 的 Variations](https://beallcenter.uci.edu/exhibitions/vera-molnar-variations) 借鉴连续线迹与单参数变化的对照方法。曲线由本节原创解析模型绘制，无外链媒体依赖。

## §6.3 P04　阻尼越大，指针回零越快吗？

教材第 124–125 页，原课件第 63 页。将三种解映射到三只同步指针，取相同的初始正偏角，初速度为零，固有角频率为 1 rad/s。曲线、角度和读数用同一个解析解。用特征根区分是否振荡，以初始偏角的 5% 为示例阈值，再按教材区分仪表快速读数与弹簧门缓慢关闭。非振荡解在其他初速度下也可能越过零点。此页只比较给定初态。

参考 [GeoGebra 阻尼实验](https://www.geogebra.org/m/cvveycvd)、[自由振动阻尼教学视频](https://www.youtube.com/watch?v=Tfl05iLlwYc)、[交互曲线实验](https://adnanmohamedk.github.io/damped-shm/)。观察 [Science Museum Group 动圈检流计](https://collection.sciencemuseumgroup.org.uk/objects/co156496/moving-coil-galvanometer) 与 [Cooper Hewitt 工业设计馆藏文章](https://www.cooperhewitt.org/2018/02/28/pleasing-the-eye-and-the-ear/) 后，采用浅色弧形刻度盘、红色指针和共用时钟。三只表盘均为程序绘制的理想模型，无外部媒体依赖。

## §6.3 P05　撤去驱动力，振动会立刻停止吗？

教材第 125 页图 6.18、式（6.26），课件第 64 页。相同初始位移和速度下比较无驱动、持续驱动、6 秒撤力。红色记录外加力，青色记录位移。接通时刻为 t=0，撤力后用撤力瞬间的位移和速度作齐次解初态。强调角频率记号的改变：本页 ω 表示驱动，ω₀ 表示系统固有角频率。运动方程、受迫振动定义和撤力后的运动构成本页重点。

参考 [MIT 受迫振动课程](https://www.ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/part-i-mechanical-vibrations-and-waves/lecture-3/)、[教学视频](https://www.youtube.com/watch?v=j1ADxLi1wYg)、[PhET 共振实验](https://phet.colorado.edu/en/simulations/resonance) 和 [四川师范大学共振演示](https://phy.sicnu.edu.cn/p/9/?StId=st_app_news_i_x638451824710345381)。借鉴英国科学博物馆馆藏[记纹鼓](https://collection.sciencemuseumgroup.org.uk/objects/co114439/kymograph-mounted-on-a-trolley-and-powered-by-mains-electricity-kymograph)及[机械地震仪](https://collection.sciencemuseumgroup.org.uk/objects/co54021/five-photographs-of-cambridge-mechanical-seismograph)的纸带记录方式，以同一时标读出因果变化。自绘 SVG 和解析模型，无外部媒体依赖。

## §6.3 P06　起点不同，最后谁决定振动的节奏？

教材第 125 页式（6.27）、（6.28），参考课件第 65 页。甲组复现上页持续驱动，乙组改在 −8 cm 静止释放。分解出衰减的齐次解与周期特解，再用两式相减说明初态影响为什么消失。初始条件不改变稳态振幅或相位滞后。最后固定系统参数，单独比较驱动周期为 2 s 与 3 s 时的归一化稳态响应，金色窄带表示峰值滞后。受迫振动刚开始时，稳态项已经存在于解的分解中。

参考[弗吉尼亚大学不同初态实验](https://galileo.phys.virginia.edu/classes/109N/more_stuff/Applets/DampedDrivenOsc/dampdriv__2.html)、[MIT 瞬态演示](https://www.youtube.com/watch?v=FCFpaKcpuXQ)、[交互振子实验](https://scitura.de/en/physics/oscillations-and-waves/driven-oscillation-resonance/) 和 [Exploratorium 绘图仪](https://www.exploratorium.edu/exhibits/harmonograms)。借鉴同步描迹和差值跟踪方法，以蓝、绿、金三轨展示分解。曲线与读数由解析解生成，无外部媒体依赖。

## §6.3 P07　从矢量三角形读出振幅与相位差

教材第 125 页图 6.19、式（6.29），衔接原课件第 65–66 页。以位移相位为基准，对比三项相对方向，合并反向项，用正交分量求模与辐角。前三步沿用 P06 的两秒周期。末步扫过 2–6 rad/s，先预测横分量的符号，再辨认锐角、直角与钝角。自然频率处直接读图，避开正切的奇点。下一页讨论位移共振。

参考 [ComPADRE 受迫振子相量模型](https://www.compadre.org/portal/items/detail.cfm?ID=8290)、[MIT 受迫振动视频](https://www.youtube.com/watch?v=xJz3NZap1lw)、[PhET 矢量相加](https://clixplatform.tiss.ac.in/phet/en/simulation/legacy/vector-addition.html) 和 [Moholy-Nagy 光空间调制器](https://vanabbemuseum.nl/en/collection-research/collection/licht-raum-modulator)。借鉴同心构图与矢量首尾相接的操作方式，使用自绘 SVG 和本地解析模型，无外链资源依赖。

## §6.3 P08　振幅最大时，驱动角频率恰好等于固有角频率吗？

原课件第 67 页。先让学生从 P07 相位滞后 90° 的状态向左试调，再放大峰顶，辨认 3.937 rad/s 与 4 rad/s 的差别。将振幅分母的平方配方，检查最小值是否落在正频率范围。四档阻尼在同一比例下对照，n=3 s⁻¹ 时仍是欠阻尼，却已没有非零频率的位移共振峰。下一页比较速度共振。

参考 [MIT 受迫振动课](https://www.youtube.com/watch?v=Ahv7Akj2xs4)、[机械振子演示](https://www.youtube.com/watch?v=lS3IKMUf9pU)、[PhET 共振](https://phet.colorado.edu/en/simulations/resonance)、[Driven Oscillator MicroSim](https://dmccreary.github.io/intro-to-physics-course/sims/driven-oscillator/) 的调频与对照实验，借鉴 [MoMA 馆藏 Müller-Brockmann 音乐会海报](https://www.moma.org/collection/works/7233/) 的重复几何与节奏。自绘 SVG，曲线、探针、峰值共用解析模型，不依赖在线素材。

## §6.3 P09　位移与速度，何时各达峰值？

吴百诗上册第 126 页图 6.21 下方的功和能讨论，原课件第 66、69 页。两条幅频曲线共用横坐标，以 n=2 s⁻¹ 拉开峰距。从速度振幅分母的非负平方项推出速度峰位，再切换阻尼，检查弱阻尼和位移峰消失两种极限情形。最后以一个周期的三条同步记录比较同相和错相时的正负功。所有曲线由解析式计算，功率按 F₀vₘ 归一化；各档图形只比较符号与相位。下一页衔接共振的应用与防止。

参考 [MIT 共振演示](https://www.youtube.com/watch?v=Ahv7Akj2xs4)、[PhET 共振实验](https://phet.colorado.edu/en/simulations/resonance) 和 [受迫振子交互图](https://yushengsluo.github.io/IntroDynamics/apps/forced-oscillator/index.html)。从 [Tektronix 双束示波器](https://vintagetek.org/dual-beam-oscilloscopes/) 借鉴共用时基的描迹方式，参考 [Vera Molnár 的线条作品](https://www.nga.gov/artworks/216160-interruptions) 中重复与间断的节奏，用珊瑚色标出短暂的负功区间。自绘 SVG，无在线媒体依赖。

## §6.3 P10　同一个共振峰，为什么一边要靠近，一边要避开？

原课件第 70 页，教材第 126 页。用筛机与人行桥对照利用共振和抑制共振。固定力幅，先调频率比，再改变阻尼比，最后让学生预测两个同频、等幅的简谐载荷分量能否抵消。单模态图示仅为教学模型，半周期反相不代表便步会完全消除激励。后续辨析风致颤振与受迫共振。

参考 [Binder+Co 共振筛产品图](https://www.binder-co.com/fileadmin-binder/user_upload/Downloads/Sieben/Binder_Co_Vibratory_screens.pdf#page=8)、[PhET 共振实验](https://phet.colorado.edu/en/simulations/resonance)、[音叉共鸣演示视频](https://www.youtube.com/watch?v=722ev4GqArY)、[剑桥大学人行桥振动研究](https://www.repository.cam.ac.uk/items/b7f5e976-5e85-4fe1-8536-1656e9318175) 和 [WSDOT 塔科马大桥史](https://apps.wsdot.wa.gov/TNBhistory/bridges-failure.htm)。取意于[英国科学博物馆的悬索桥钢版画](https://collection.sciencemuseumgroup.org.uk/objects/co66517/steel-engraving-suspension-bridge-print)和[美国国会图书馆桥梁立面图](https://www.loc.gov/item/95860260/)，用密集吊索、网面与水纹组织画面。插图和响应曲线均为自绘 SVG，离线可用。

## §6.3 P11　风速即使稳定，桥面为何仍会越扭越厉害？

对照原课件第 71、75、76 页与教材第 126 页的能量观点。1940 年 7 月 1 日通车，11 月 7 日倒塌。先辨竖弯和扭转，再拖动相位观察反对称扭转的跨中节点。以受迫响应和失稳初期的不同时间历程引入等效阻尼。切换每周期风输入与结构耗散的关系，三档同初始条件、同纵轴。模型不拟合实桥，不能据此倒推临界风速。最终扭转破坏不宜用周期外力共振或卡门涡街直接解释。

参阅 [WSDOT 桥史](https://apps.wsdot.wa.gov/TNBhistory/bridges-failure.htm)、[Billah 与 Scanlan 的物理教学分析](https://ketchum.org/billah/Billah-Scanlan.pdf)、[UW 影像档案介绍](https://www.washington.edu/news/2013/03/04/lost-and-found-films-the-tacoma-narrows-bridge-and-more-1940/)、[历史录像入口](https://www.compadre.org/Precollege/items/detail.cfm?ID=8760)、[探索馆颤振实验](https://annex.exploratorium.edu/texnet/exhibits/motion/fluttering_bridge/) 和 [桥梁重建立面图](https://cdm16977.contentdm.oclc.org/digital/api/collection/p16977coll6/id/5688/download)。借鉴档案长镜头与工程立面的固定视点，以双色边线、横截面和静止标记引导观察。原创 SVG，不嵌入外部影片。

## §6.3 P12　稳定的来流，怎样产生周期性的力？

对照原课件第 76 页。先观察上下两列涡，再推进半周期辨认横向力反向。同侧两次脱涡给出主周期。用直径 0.20 m 的固定圆柱估算频率，最后以固有频率 5 Hz 的弹性支承为例比较频差。只作初筛，不由频差判定锁定区间或振幅。塔科马大桥的最终扭转颤振另见 P11。

参考 [MIT 水动力学第 16 讲](https://ocw.mit.edu/courses/2-20-marine-hydrodynamics-13-021-spring-2005/a3e133727b50505f1c1403f1929ca5db_lecture16.pdf)、[NASA 岛屿背风侧云涡](https://science.nasa.gov/earth/earth-observatory/von-karman-vortices-2613/)、[圆柱尾流视频](https://www.youtube.com/watch?v=QouhxL-qfo0)、[FLUIDITY 交互实验](https://oddurs.github.io/fluidity/)、[亚洲艺术博物馆藏《鸣门涡潮》](https://searchcollection.asianart.org/objects/21985/awa-province-whirlpool-at-naruto)。取卫星俯视构图与木版画层叠线纹，原创 SVG 用反旋双色线束和时间推进表现交替性。没有复制外部素材。示意图不求解流场，不读出流线或力与涡的相位关系。

## §6.3 P13　章末实验 · 重绘振动绘图仪

原课件结束于第 76 页。自编一道综合观察题回扣章首页，串联相位、正交振动合成与阻尼。先让学生从完整笔迹提出猜想，再保留共同衰减、消除频差，观察同相位采样点。接着只保留频差，算每个横向周期的相位差增量。最后独立切换两个参数，在同一时刻比较四种轨迹。频率比指实际频率之比。模型参数与章节 plot.js 的衰减模式一致。

参考 [Andy Giger 交互绘图仪](https://andygiger.com/science/harmonograph/index.html)、[ScienceWorks 双摆作画视频](https://www.youtube.com/watch?v=pjj-MdNGN2s)、[SFMOMA 馆藏 Abbott 摆球多重曝光](https://www.sfmoma.org/artwork/97.530/) 和 [Ben Laposky 的电子抽象图像](https://digitalartmuseum.org/laposky/index.html)。从定时曝光和示波器光迹吸收采样与连续描线的对比方法。使用本章解析模型实时绘制，无外部媒体或代码依赖。

## 第六章复核记录

以吴百诗上册印刷第 109–127 页与原课件 76 页为参照。§6.1 通过弹簧、摆与浮船比较线性回复条件，§6.2 区分同向叠加、拍与正交轨迹，§6.3 区分自由衰减、受迫稳态、共振与颤振。保留章末绘图仪，不重复增设章末练习。原课件中的选例与图片按教学需要取舍，超声、次声等跨章素材不作本章结论。

修正单摆刻度两端的位置与按钮字号，收窄 §6.3 P10–12 的右栏至容器内，P13 说明纵向领先及与 §6.2 横减纵约定的对应。全章检查静态分步，重点交互复核新增浮船模型。未逐一穷举全部参数组合，教室投影仍需现场检验。

### 2026-12-29　全章排版与字体复查

在 1600 × 900 画布上逐步检查 48 页、191 个放映状态，并在 1024 × 768 窗口复查。动态检查包含滑杆两端、中间位置和选择题反馈。小节正文、操作按钮与图中辅助刻度按不同阅读距离处理。用本地 KaTeX Main 的 0–9 统一正文、刻度和读数的数字基线，保留数学公式本身的排版。

- §6.1 统一前段偏小的正文和按钮，调整相位差页脚、初始条件行、双钟负时间与竖直弹簧读数的空间。修正能量图的下沿读数、半周期括号及复摆选项反馈断行。
- §6.2 调整叠加图刻度、合矢量投影三行的标注与箭头，以及半秒标尺的上边距。
- §6.3 将速度共振图的分数刻度改为普通数字和斜线，避免单字符分数字形偏小。

复查范围为云端 Chromium，未验证实体投影设备和 Safari。未改动公共播放器、编辑器或教师保存的布局。
