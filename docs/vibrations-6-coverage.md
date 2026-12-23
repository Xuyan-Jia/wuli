# 第六章 机械振动基础 · 知识覆盖与教学次序

以吴百诗《大学物理（上册）》2019 年彩色修订版第六章印刷页 110–129、参考课件《第六章 机械振动基础》与学校《习题-上册》第六章为准。私有原件不进入仓库。逐页完成并验收；下列后续教学内容是覆盖目标，不是已完成课件或固定页数。

## §6.1 简谐振动

### P01 到了平衡位置，会停下吗？

- 教材印刷页 110、图 6.2（专用教材 PDF 第2页），参考课件第4–6页。先引出稳定平衡位置附近的往复运动、机械振动；以轻弹簧与滑块系统作为自由振动模型。
- 第一拍预测，再按释放，观察理想无阻尼水平弹簧振子的一周期（慢放，6 s 播放时间不代表实验物理时间）。第二拍止于 T/4，合力为零、速度向左；第三拍止于 3T/8，弹簧受压、回复力与速度反向，拖动到 T/2 检查反向的起点。第四拍给出完整位移周期，概括回复力、惯性、机械振动及简谐振动的定义。下一页定量推出动力学条件和方程。
- 模型 x/A = cos(2πt/T), v/(Aω) = −sin(2πt/T), F/(kA) = −cos(2πt/T)。弹簧两端位置、滑块、两个矢量、等时采样及 x(t) 记录共用状态。力与速度箭头有各自归一化尺度，不可跨量比较；等时露点不是实摄。T、A 的定义在后续页展开。教师可以播放暂停、拖时刻、复位和前后揭示。
- 教学素材研究和应用：[OpenStax §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 五个关键位置用于状态分析；[MIT 8.03 空气轨道演示](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/resources/lecture-1-video-pop1/index.html) 用水平轨道隔离重力方向；[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) 的矢量显示和可操控实验用于轨迹/力/速度联动；[The Physics Classroom 振动质量实验](https://www.physicsclassroom.com/getContentAsset/6b636f34-9dd7-4091-89d6-ffdfa9f4dd5f/a7b0f33b-0cd6-405f-bda0-c4264cc9ff84/massonaspring2.pdf?disposition=inline&language=en) 的时间扫描与读图转换为教师拖动控制。以预测按钮作为游戏化验证，不为了复杂性加入评分。
- 艺术研究：[Berenice Abbott《Pendulum (Small Arc)》](https://www.americanhistory.si.edu/collections/object/nmah_1321952) 的频闪摄影以时间序列描绘运动；[Science Museum Group 黄铜绘图仪](https://collection.sciencemuseumgroup.org.uk/objects/co60159/harmonograph-by-newton-1909) 的精密机械材料及原始记录图版构成灵感。实际采用石墨黑、黄铜金、青色矢量、细仪器刻线与等时记录。课件图形和动画全为原创代码，无外部在线依赖。

### P02 回复力的负号

- 教材印刷页111 式(6.1)–(6.4)（专用教材 PDF 第3页）、参考课件第6–7页。四拍从准静态位移探针、线性力—位移图（斜率−k）、牛顿第二定律及简谐微分方程到通解并回代验证。固定坐标原点于平衡位置，k>0、m>0，线性弹性范围、无阻尼无驱动。以 k、m 参数选择比较角频率；时间图特例 x(0)=0.20m、v(0)=0，固定时间窗口0–4s并允许探针查值，滑块、矢量与读数严格联动。位移探针为准静态设定位置，不混同于时间运动。后续 P03 处理 x/v/a 和思考6.1，正弦等价式和思考6.2–6.3 依教学节奏安排。
- 教学研究：[OpenStax §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 的力学模型和初始条件；[MIT 8.03 Chapter 1](https://live.ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/d0253416dabaf95ea866e046e63a8e74_MIT8_03SCF16_Text_Ch1.pdf) 的力律→微分方程→独立积分常数逻辑；[PhET Hooke’s Law](https://phet.colorado.edu/en/simulations/hookes-law) 的力、位移、斜率图与参数操控；[MIT 弹簧振子课堂演示](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/resources/lecture-1-video-pop2/) 连接实物和典型轨迹。应用到可拖动探针和参数图，非简单嵌入外部模拟。
- 艺术研究：[MoMA Bauhaus《Punkt und Linie zu Fläche》](https://www.moma.org/collection/works/7355) 的点、线与平面视觉关系及现代主义书籍构图，[MoMA Color Chart](https://www.moma.org/interactives/exhibitions/2008/livingcolor/index.html) 的色彩系统与图形编码。以象牙纸色、铜褐回复力、青色时间轨迹构成连续的实验图版；数学图形为程序实时生成，未复制馆藏作品。

### P03 运动的三种读法

- 教材印刷页111 式(6.5)–(6.6)、图6.3、想6.1，参考课件第7–8页。一拍观察位移时间图和切线，二拍由位移一阶导数得到速度，三拍由速度导数获得加速度与 a=−ω²x，四拍以想6.1 的速度图 A、B 两点作课堂诊断：判断位置、速度符号、速率变化、运动方向。两点 t/T=3/8、5/8 处于同一位置，速度方向相反、加速度相同。可联系第一章§1.3 P12 的质点 a=−2x，不重复椭圆积分。
- 明确 v_m=Aω、a_m=Aω²，为学校第六章习题1的最大值与初值问题铺垫。三条曲线分别以 A、ωA、ω²A 归一化、共享 t/T；固定 φ=0、T=2π/ω。实际曲线、高亮圆点、共享探针和切线由同一个理想模型计算；切线采用归一化坐标的精确导数。可播放/暂停、拖动、复位、跳转 A/B 和揭晓判断；慢放不是实际物理秒数。
- 教学研究：[Doughty 2013 博士论文，Chapter 6](https://doras.dcu.ie/19394/1/Final_Version_Leanne_Doughty.pdf#page=199) 以曲线切线与斜率的探究方法连接 x/v/a；[OpenStax College Physics §16.3](https://openstax.org/books/college-physics-2e/pages/16-3-simple-harmonic-motion-a-special-periodic-motion) 三个分立时间图；[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs/about) 的速度和加速度比较；[MIT 振动讲授及演示视频](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/part-i-mechanical-vibrations-and-waves/lecture-1/) 观察典型运动。落实为同步图、斜率探针与预测/核对，不外链依赖。
- 艺术研究：[Josef Albers, Graphic Tectonic](https://www.moma.org/docs/press_archives/4387/releases/MOMA_1969_July-December_0080_154.pdf#page=1) 的重复精确几何与图版结构；[Bartosz Ciechanowski 的 Mechanical Watch](https://ciechanow.ski/mechanical-watch/) 的可操作精密机械表达，以及[Science Museum Group 示波记录仪](https://collection.sciencemuseumgroup.org.uk/objects/co535182/oscillograph-used-for-electroencephalography)的轨迹记录语言。墨灰仪器面板、三条同轴时间带、黄白/青/铜色变量编码和克制的刻度，让抽象导数关系成为视觉中心；原创数学图形。

### P04 负号还不够

- 教材印刷页111 想6.2、6.3，回顾式(6.1)–(6.6)。第一拍保持教材八个关系式及编号（SI），判断哪些是简谐振动的动力学特征；第二拍揭晓①、⑦，负线性回复才符合条件，平方项非线性，正线性力指离平衡位置。质量恒定，小图分别以系数绝对值归一化显示函数形状，不将不同物理量的比例混为一谈。
- 第三拍重新绘制想6.3 的两个关系图，在下降直线 I、上升直线 II、椭圆 III 中各选一种。第四拍揭示 a–x 的 I 与 v–x 的 III，由 x/A=cosθ、v/(Aω)=−sinθ 消去时间，获得椭圆方程；边看图边移动共用时刻探针，比较同一 x 的两次经过。图按各自单位归一化，纵横屏幕标度不同；在等比例归一化坐标里是单位圆，在真实变量里一般是椭圆。可播放、暂停、复位，离页停止。选项多选、两图独立单选，按放映步骤揭晓，不作成绩登记。
- 教学研究：[Eric Mazur 的 Peer Instruction](https://mazur.harvard.edu/presentations/peer-instruction-getting-students-think-class-0) 先独立思考、同伴讨论、再揭示理由；[PhET 胡克定律交互](https://phet.colorado.edu/sims/html/hookes-law/1.2.0/hookes-law_zh_CN.html) 比较力与位移；[MIT 线性回复力](https://www.ocw.mit.edu/ans7870/18/18.013a/textbook/HTML/chapter16/section02.html) 的动力学特征；[MIT 相平面动画讲授](https://ocw.mit.edu/courses/res-18-009-learn-differential-equations-up-close-with-gilbert-strang-and-cleve-moler-fall-2015/resources/phase-plane-pictures-spirals-and-centers/) 的位置、速度闭合轨迹。应用为可选命题图版、图形预测和联动探针。
- 艺术研究：[Sol LeWitt《Serial Project, I (ABCD)》](https://www.moma.org/momaorg/shared/flattened_pages/moma_learning/sol-lewitt-serial-project-i-abcd-1966/) 的系统排列、相同网格突出变量差异；[Science Museum Group Donkin 谐振绘图仪](https://collection.sciencemuseumgroup.org.uk/objects/co60268/donkins-harmonograph) 的精密曲线记录。实际采用浅色系列比较图版与深色两联关系图，原创计算图形，不照搬馆藏。

### P05 振动的尺度与节奏

- 教材印刷页111–112 振幅、周期、频率、角频率，式(6.8)–(6.10)，参考课件9–10页。四拍：振幅 A 为最大离开平衡位置距离而非两端间距 2A、完整运动状态最短正重复间隔 T 与 ωT=2π、ν=1/T 及 ω=2πν 和两种等价频率写法、弹簧振子 T=2π√(m/k) 与 ν=(1/2π)√(k/m)。区分振幅由初始条件决定、理想线性弹簧振子固有周期和频率只由 m、k 决定。想6.4 延至初相/初始位置推理页。
- 两不耦合理想振子同从右端静止释放（φ=0）；基准 A=.20m、k=20N/m、m=1kg，实验 A=.10/.20/.30m，k=10/20/40N/m、m=1/2/4kg（k、m 到末拍解锁）。共享物理秒与米坐标，统一 0–6s 和 −.30 至 +.30m 图；振幅标尺、两曲线同步游标、T 的两个相同状态、1秒视窗及数值读数由同一精确模型获得。播放为教学慢放，可拖时刻、暂停复位。档位极值均在固定图窗内，基准始终不变。
- 教学研究：[OpenStax §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 的周期与振幅独立性，[PhET Masses and Springs: Basics](https://phet.colorado.edu/en/simulations/masses-and-springs-basics) 的周期影响因素实验，[MIT 两个不同振幅单摆的演示](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/resources/lecture-1-video-pop3/index.html) 启发同步对比（单摆小角度近似，不混作弹簧精确模型），[OpenStax College Physics §16.3](https://openstax.org/books/college-physics-2e/pages/16-3-simple-harmonic-motion-a-special-periodic-motion) 的双尺同时拨动比较。转化为共享时轴的可操控对比实验，不用外部在线依赖。
- 艺术研究：[Science Museum Group Metronome](https://collection.sciencemuseumgroup.org.uk/objects/co114787/metronome) 的精准节奏标尺，[Marey《Bird in Flight》](https://www.metmuseum.org/art/collection/search/286544) 的连续时刻合成可视化，[MoMA Advent of Cinema](https://www.moma.org/collection/terms/film/advent-of-cinema) 的连续影像时间观。以暗色计时仪器、共享刻度与铜色度量构建图版；轨迹和运动位置完全用数学模型生成。

### P06 从哪里开始计时？

- 教材印刷页111式(6.7)、112页相位、初相和想6.4，参考课件第11页。第一拍由 θ=ωt+φ 决定给定 A、ω 的 x、v、a，θ=π/2 与 3π/2 均 x=0，但 v=−Aω 与 +Aω。第二拍初相 φ 为 t=0 的相位，选 τ 为原来右端释放后的时钟，把当前物理瞬间设为新零点 τ₀；t=τ−τ₀、φ=ωτ₀，x、v、a 与物理波形完全不跳动，只有时钟标记与初相变化，φ 由计时起点状态决定。
- 第三拍 cos(ωt+φ)=sin(ωt+φ′)，φ′=φ+π/2，分别从向左、向右经过 O 开始计时得到 −A sin(ωt)、+A sin(ωt)，不是不同物理定律。第四拍想6.4，初态 x=−A（v=0），x=−A cos(ωt)，按题目 2T、3.5T、5.25T 各判断 −A、+A、O，点时刻验证。用相位盘标示模2π角度（非物体圆周轨迹）、水平运动标尺和各自归一化速度/加速度箭头、固定物理波形与可重标的 t/T 轴；保留未约化的 θ 和 φ 数值。提供慢放、暂停、原始时刻扫描、选择过零状态、设置/还原计时原点及题目核对。
- 教学研究：[MIT The Physics of Waves Chapter 1](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/ef731c1b91d77a6db003f6c27e300d25_MIT8_03SCF16_Textbook.pdf#page=23) 的重设时钟与时间平移，[OpenStax §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 的初始状态和正弦余弦等价形式，[PhET Trig Tour](https://phet.colorado.edu/en/simulations/trig-tour) 的角度与曲线联动，[MIT Harmonic Oscillation Lecture 1](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/pages/part-i-mechanical-vibrations-and-waves/lecture-1/) 的典型实物振动和数学描述。落实为非重复之前的时钟重标实验和单振子概念题。
- 艺术研究：[Science Museum Group Brass Dial](https://collection.sciencemuseumgroup.org.uk/objects/co1284/brass-dial) 的精雕角度与时间刻度，[Met 星盘科学艺术](https://www.metmuseum.org/ko/learn/educators/lesson-plans/science-and-the-art-of-the-islamic-world) 的可转动圆盘与精密同心纹样。暗色仪器、铜色初相/零点、青色当前相位/物体位置，严格区分数学相位盘与直线物理运动；图形全部原创。

### P07 振动的步调

- 教材印刷页112–113 图6.4、6.5、想6.5；参考课件12–13页。四拍：两个同频运动 x₁=A₁cos(ωt+φ₁)、x₂=A₂cos(ωt+φ₂) 的相位差为 Δφ₂₁=φ₂−φ₁，任意时刻恒定；同相 Δφ₂₁=2nπ 与反相 Δφ₂₁=(2n+1)π 的对应状态；对代表区间 −π<Δφ₂₁<π 的超前、滞后，用同一个正峰的时间差 Δt=t₂−t₁=−Δφ₂₁/ω 判读（正相位差先到，反之亦然）；最后按教材想6.5 重绘两图并分别判断，(a) Δφ₂₁=+π/2、(b) Δφ₂₁=−π/2，按模2π等价。
- 同步示波实验中两个独立理想振子的 A₁=.20m，A₂=.30m，φ₁=0，φ₂可切换同相/反相或在±3π/4之间以π/4调节。共有 t/T=0–2、纵轴±.30m，固定角频率。采样、游标、相位数值、正峰及其时间差由同一精确模型计算。δ为0时无方向箭头，±π反相不强行分类为单一超前方向。教材题两图各以共同振幅归一化，独立选择、揭晓和复位，显示同一正峰间距 T/4；未进行振动合成。
- 教学研究：[MIT Signals and Systems Lecture 2](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/resources/lecture-2-signals-and-systems-part-i/) 的正弦信号时间平移与相位，[Exploratorium Magnetic Pendulums](https://annex.exploratorium.edu/xref/exhibits/magnetic_pendulums.html) 同相反相运动观测，[PhET Trig Tour](https://phet.colorado.edu/en/simulations/trig-tour) 的角度和曲线关系，[OpenStax 波叠加](https://openstax.org/books/college-physics-2e/pages/16-10-superposition-and-interference) 同相/反相两图（合成留待后续）。落实为双通道图与同一相位时间差探针、图形预测选择。
- 艺术研究：[MoMA 的 John Cage 比例记谱](https://www.moma.org/collection/works/163616?art_term_slug=score&sov_referrer=art_term) 和 [Toshi Ichiyanagi 的 Music for Electric Metronome](https://www.moma.org/collection/works/127398) 的节奏与纸面长度的关联，[Science Museum Group dual-beam oscilloscope](https://collection.sciencemuseumgroup.org.uk/objects/co7632/dual-beam-oscilloscope-type-565-serial-no-000665) 的双通道时间比较。以双条谱线、共同时间尺、峰值联线作为图版美学，曲线全部原创计算。

### P08 初值决定轨迹

- 参考课件14、18页；教材印刷页113 §6.1.3 式(6.11a,b)、想6.6。第一拍用三道角度指针和独立归一化标尺表示 x=Acosθ、v=Aωcos(θ+π/2)、a=Aω²cos(θ+π)，v 超前 x π/2，a 与 x 反相。给定ω，第二拍从 x₀=Acosφ、−v₀/ω=Asinφ 建立固定初值几何坐标，改变两个独立初值生成不同精确运动。第三拍由勾股 A=√(x₀²+(v₀/ω)²) 和 tanφ=−v₀/(ωx₀)；必须同时查看正余弦符号定象限，x₀=0 不适用正切，A=0 时物体不振动且初相未定义。初值点的角度使用 atan2 并取 (−π,π] 的等价代表，静态初值几何不是物体旋转轨迹。
- 几何与曲线共享输入 x₀、q=v₀/ω（cm）；几何竖坐标为 −q，三量的相位幅值各自归一化。初值可从 −6到+6 cm 独立调节，右图 x(t)=x₀cos(ωt)+q sin(ωt) 与 A cos(ωt+φ) 严格等价；初始切线按横轴 t/T 精确计算，选择初值是选择另一个运动，而非P06重标同一运动时钟。第四拍想6.6 图I x₀/A=−1/2、v₀&gt;0，φ=−2π/3；图II x₀/A=+1/2、v₀&lt;0，φ=π/3。切换两张对应曲线、选择角度，再揭晓标准答案和象限几何，单位切换为归一化。
- 教学研究：[MIT RES.8-009 Oscillations Lectures 2–3](https://ocw.mit.edu/courses/res-8-009-introduction-to-oscillations-and-waves-summer-2017/mitres_8_009su17_lec2_3.pdf#page=8) 从给定初值直接重构余弦正弦系数，[MIT 8.01 Chapter 23](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter23.pdf#page=9) 由系数确定振幅初相，[PhET Trig Tour](https://phet.colorado.edu/en/simulations/trig-tour) 的单位圆符号与读图，[3Blue1Brown 三角函数导数动画与几何](https://www.3blue1brown.com/lessons/derivatives-trig-functions/) 连接相位与导数。落实为相位盘、可调初值几何、切线及题目核对。
- 艺术研究：[Smithsonian Byrne 的《几何原本》](https://library.si.edu/finding-aid/fun-euclid) 的色彩直接标识几何边、角、证明关系，以及 [Nicholas Rougeux 的交互式重绘](https://www.c82.net/euclid/about/) 对原图精确几何及交互式阅读的尊重。以青色和铜色表示两直角边，淡金色斜边和角弧表示振幅初相，原创图形与程序计算证明关系。

### P09 一段运动的方程

- 教材印刷页113–114 例6.1 三问全部完成。第一拍给出 A=12 cm、T=2 s、x₀=6 cm、v₀>0，预测同初位移、反初速的候选曲线。第二拍 ω=π rad/s、cosφ=1/2、sinφ<0，取 φ=−π/3（与教材5π/3等价），x=12cos(πt−π/3) cm。第三拍 t=.5 s 时 θ=π/6，x=6√3 cm≈10.4 cm、v=−6π cm/s≈−18.8 cm/s、a=−6√3π² cm/s²≈−103 cm/s²，用精确轨迹和当前 x/v/a 读数验证；最后另选首次负向经过 O 的时刻 t*=5/6 s，t′=t−5/6、φ′=π/2，x=12cos(πt′+π/2)=−12sin(πt′) cm。以后每隔整周期的同向过零亦可作为新计时原点；同一轨迹上双时间尺显示物理状态不变。
- 原创计算时间示踪图：图中每 0.25 s 采样一点，横轴秒、纵轴厘米；实际物体始终沿 x 轴，v、a 箭长各以其独立最大幅值归一化，绝不比较不同量纲。选择候选曲线、分步核对、时间拖动、播放暂停重置与离页停止。学校习题1 保留下一页完整迁移练习，避免把第三问挤入小字。
- 教学研究：[OpenStax University Physics §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 的非端点初态及位置、速度、加速度对应，[MIT 8.01SC Chapter 23 Example 23.1](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter23.pdf#page=8) 的相位与振幅实例，[Physlets Oscillations Illustrations](https://phys.libretexts.org/Under_Construction/Physlets_-_Interactive_Illustrations_Explorations_and_Problems_for_Introductory_Physics_%28Christian_and_Belloni%29/03%3A_Waves/3.01%3A_New_Page/3.1.1%3A_Illustrations) 的运动与函数图像同步。将运动预测、等时采样、反向初斜率比较和运动游标实作于本页。
- 艺术研究：[MoMA, Marey & Demenÿ, Untitled (Sprinter)](https://www.moma.org/collection/works/50087) 的单底片多次曝光将时间序列凝结成运动轨迹，[MoMA摄影档案](https://www.moma.org/documents/moma_catalogue_2200_300062735.pdf#page=125) 中 Marey 与 Muybridge 对时间间隔与运动分析的不同图像方法。落实为金色等时示踪点、青色连续规律与铜色新钟零点的科学底片，所有点、曲线和箭头皆程序原创生成，并非真实照片。

### P10 振动的四拍

- 学校《中国矿业大学（北京）大学物理》习题第六章第1题三问完整覆盖（用户上传原 DOCX，渲染页12/当前分页页码28，实际题号为准）。已知 v_m=0.03 m/s、A=2 cm，t=0 从平衡位置向 x 轴负向运动。第一问 A=.02 m，ω=v_m/A=1.5 rad/s，T=4π/3 s≈4.19 s。第二问 a_m=Aω²=.045 m/s²；加速度大小最大在两端，并非 t=0；首次负端 T/4 处 a=+a_m，先判断再核对。第三问 cosφ=0、sinφ>0，φ=π/2，x=.02cos(1.5t+π/2)=−.02sin(1.5t) m。
- 时间四拍谱以 0、T/4、T/2、3T/4 等间隔对照 x(cm)、v(m/s)、a(m/s²) 的精确带符号数值及一致比例的小轨道。实际四拍为 (0,−.03,0)、(−.02,0,+.045)、(0,+.03,0)、(+.02,0,−.045)（位移 m）；T 返回首态。按照问题顺序逐次揭露各项，第三拍负端加速度交互判断，核对后展示全表。可选择精确四拍时刻或移动连续探针、播放、暂停、复位；位移轨道为厘米，速度与加速度箭长分别按各自最大幅值归一化，不比较不同量纲。
- 教学研究：[MIT 8.01L Lecture 21](https://ocw.mit.edu/courses/8-01l-physics-i-classical-mechanics-fall-2005/d53ce3624f3079d55394446e0b704eab_lec21.pdf) 的最大速度与初相，[UC Davis Classical Mechanics §8.1](https://phys.libretexts.org/Courses/University_of_California_Davis/UCD%3A_Classical_Mechanics/8%3A_Small_Oscillations/8.1%3A_Simple_Harmonic_Motion) 对平衡点最大速度的解释，[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) 的速度、加速度矢量关系，[MIT RES.8-005 Problems](https://www.ocw.mit.edu/courses/res-8-005-vibrations-and-waves-problem-solving-fall-2012/pages/problem-solving-videos/simple-harmonic-motion-and-introduction-to-problem-solving-1/problems/) 将周期换算到未直接给出的加速度。实际落地数字迁移、状态对比和正负选择。
- 艺术研究：[MoMA Josef Müller-Brockmann, Musica Viva](https://www.moma.org/collection/works/4885/) 的音乐节奏与几何组织，[The Architectonic in Graphic Design](https://www.moma.org/collection/works/6704) 的图文结构，[Bartosz Ciechanowski Mechanical Watch](https://ciechanow.ski/mechanical-watch/) 的摆轮节拍、颜色编码与时间拖动。将物理周期组织为四个严格对齐的状态谱，细线、金色位置点与绿铜两色量值、连续探针联动；全部原创计算图形。

### P11 重力搬动了原点

- 教材印刷页114–115 例6.2及式(6.12)(6.13)，参考课件第5、10页弹簧振子、角频率和周期；第15–17页串并联作为后续。第一拍静伸长 δ_st=mg/k，以静平衡 O 为原点、向下为 x 正向。第二拍物体所受 P=mg、f=−k(δ_st+x)，F_R=P+f=−kx，注意回复力指向静平衡而非原长处。第三拍 m ẍ=−kx，ω²=k/m=g/δ_st，ẍ+ω²x=0；下拉 A 无初速释放，x=Acos(ωt)。第四拍 T=2π√(δ_st/g)，ν=(1/2π)√(g/δ_st)，静伸长可通过实验测得从而求固有频率。恒定力改变平衡位置但不改变同一 k,m 的固有频率；适用于理想胡克弹簧，忽略弹簧质量、阻尼。
- 原创精密弹簧秤示意和连续力探针：同一绘图长度比例显示原长、静平衡、当前状态；P、f、F_R 的箭头按同一 55px/N 力尺度，平移标示，不把净力箭头任意放大。演示 m=.20 kg、k=10 N/m、A=.025 m（仅演示参数，非教材给定数值）；地球 g=9.8 m/s²、月球 g=1.6 m/s²，δ_st 分别19.6cm、3.2cm，T=.889s、ν≈1.125Hz 均不变；以各自静平衡为原点，整周弹簧保持拉伸。先手动改 x 比较力，再静止释放与拖动相位，切换地球/月球而保持坐标相位；并非正在运动中瞬间搬运物体的实验。
- 教学研究：[OpenStax University Physics §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 说明竖直弹簧的重力改变平衡位置，[OpenStax Calculus Volume 3 §7.3](https://openstax.org/books/calculus-volume-3/pages/7-3-applications) 的向下坐标及平衡伸长抵消常力，[MIT 5.61 Lecture 7](https://www.ocw.mit.edu/courses/5-61-physical-chemistry-fall-2017/422437d3f17dea14587e4a8c6ba9a89a_MIT5_61F17_lec7.pdf#page=4) 的平衡参考点，[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) 可变重力和矢量观测；落实为三位置同尺、力的有符号读数以及地球月球对比。
- 艺术研究：[Science Museum Group Salter spring balance](https://collection.sciencemuseumgroup.org.uk/objects/co8407331/spring-balance)、[Hughes spring balance](https://collection.sciencemuseumgroup.org.uk/objects/co8407285/spring-balance-spring-balance) 的精密测量器具比例与刻度造型，[Siemens electro-dynamometer](https://collection.sciencemuseumgroup.org.uk/objects/co36581/siemens-electro-dynamometer-ammeter-no-1214-188-ammeter) 的铜、钢、搪瓷仪器语汇。以铜质质点、同尺度细线、原长和平衡基准线重新构造科学仪器图版；全为程序原创，不复制藏品图像。想6.7 留下一页专门构造无形变/静平衡/抬起三位置的振幅与初相。

### P12 振幅从哪里量？

- 教材印刷页113 想6.7 原题完整覆盖：弹簧无形变时质点位于 a，静平衡 b，ab=Δl；上托至 c（ca=Δl₁）无初速释放。第一拍比较 ab、ca、cb 预测；第二拍以 b 为原点、向下正，x₀=Δl₁−Δl、v₀=0，图示 0&lt;Δl₁&lt;Δl 下 A=|x₀|=Δl−Δl₁=cb，ca 是剩余弹簧伸长而非振幅。第三拍 A>0 时 cosφ=−1、sinφ=0，余弦式取 φ=π（−π等价），先选择后核对；第四拍 x=Acos(ωt+π)=−(Δl−Δl₁)cosωt，其中 ω=√(k/m)。反取向上正则初相0，物理运动不变。
- 原创三位置尺寸图，Δl 取示意16cm、Δl₁ 初始6cm，允许在[0,16]cm调节；实际物体释放后运动围绕 b，弹簧全周非负伸长。总长度分解采用同一比例的铜色 ca 和青色 cb，不任意拉伸；实际竖直位置和标准位移-时间曲线严格共用模型。选择 c=a 时振幅16cm，c=b 时 A=0 静止，初相未定义、播放禁用；拖动释放位置重新设置初态，时间探针与运动同步，支持复位、倒序与离页停止。
- 教学研究：[UMD Phys260 Vertical Oscillations](https://physics.umd.edu/courses/Phys260/agashe/S09/notes/lecture2.pdf#page=2) 的原长和平衡伸长参照，[OpenStax University Physics §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 的从负端或正端释放与初态，[UMD SHM demo](https://lecdem.physics.umd.edu/demo-highlight-shm.html) 的实物与图像同步，[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) 的参照线与振子演示，实际形成尺寸分解预测、可调释放点及运动图像。
- 艺术研究：[美国国会图书馆 Tar mechanical drawing](https://www.loc.gov/resource/afc1940001.afc1940001_d27701/) 的尺寸引线、正投影与工程标尺，[Mechanical drawing self-taught](https://www.loc.gov/item/06037457/) 由几何约束表达机械结构，以及 [MoMA Josef Albers: Homage to the Square](https://www.moma.org/collection/works/79438/) 的相邻色彩关系。以精确引线与两色相邻长度块强调部分、整体及差值，并在最终拍由色块几何转换至时间曲线；原创科学图形，未复制作品。

### P13 连接改变刚度

- 教材印刷页115 例6.3、参考课件15–17页。重 P=mg 的物体由两根竖直轻弹簧悬挂，求两种情况下固有频率。串联 k₁,k₂ 的张力相同 P，δ_s=P/k₁+P/k₂，k_s=k₁k₂/(k₁+k₂)，ν_s=(1/2π)√[gk₁k₂/(P(k₁+k₂))]。教材图(b) 两相同 k 并联，δ_p=P/(2k)、k_p=2k，ν_p=(1/2π)√(2kg/P)。参考课件推广并联至 k₁,k₂，刚性横梁只竖直平动时两弹簧伸长相等、力相加而非一定相等，k_p=k₁+k₂，ν_p=(1/2π)√[g(k₁+k₂)/P]。用第11页求固有频率关系，连接方式改变等效刚度。
- 原创悬挂构型图：为比较伸长，将两构型无载下端对齐（上固定点高度示意平移），自然长度与全部形变同一长度比例900px/m，箭长同一力比例45px/N。示意 m=.2kg、g=9.8m/s²、P=1.96N，k₁,k₂ 可15–40 N/m分别调节；串联两段伸长和相同张力，平动并联则同伸长、分担力；在相同初始振幅 A=.02m、同质量、同一时间下对比周期。理想轻弹簧、串联无质量中接、刚性横梁无摩擦导向，给定范围内全程拉伸；两个振子的时钟以统一 t 秒计量，不给各自的 t/T 误导速度。
- 教学研究：[MIT RES.8-009 Starter Problems](https://live.ocw.mit.edu/courses/res-8-009-introduction-to-oscillations-and-waves-summer-2017/mitres_8_009su17_starter.pdf#page=2)、[MIT 8.01L Hooke's Law](https://ocw.mit.edu/courses/8-01l-physics-i-classical-mechanics-fall-2005/7ab5ad88c5f1229757ecc4b79358c715_lec11.pdf#page=1) 的等效刚度模型，[UMD Tension in Parallel Springs](https://lecdem.physics.umd.edu/question-of-the-week-archive/127-qotw-009-with-answer.html) 的张力预测与构型比较，[UMD Hooke's Law and SHM](https://lecdem.physics.umd.edu/tools-and-resources/lecdem-blog/624-demo-highlight-hookes-law-and-shm-blog.html) 静伸长与振动周期两种测法；落地为预测、两路弹簧颜色、力几何及同一时钟比较。
- 艺术研究：[MoMA Alexander Calder Lobster Trap and Fish Tail](https://www.moma.org/collection/works/81621) 的悬挂构造与力的路径、[Spider](https://www.moma.org/collection/works/81431) 的平衡、结构与运动，以及 [Calder exhibition](https://www.moma.org/calendar/exhibitions/5209) 的移动雕塑构成；用两条明确的弹簧色线、共用测量线、质量块和时间让结构关系成为画面主体，全由模型原创构成，无外部图像复制。

### P14 钟摆的近似等时

- 教材印刷页115–116 例6.4与式(6.14)–(6.16)。轻绳不可伸长 l，质点质量 m，忽略阻力，角度 θ 从下垂竖直方向量起，向右摆为正。张力沿绳通过 O 点，关于 O 力矩为零；重力矩 M_O=−mgl sinθ，按角动量矩定理 ml²θ̈=M_O，得到精确非线性方程 θ̈+(g/l)sinθ=0。教材通常取摆角5°以内，弧度展开 sinθ=θ−θ³/6+…，sinθ≈θ，得到 θ̈+ω₀²θ=0，ω₀²=g/l。小角度固有周期 T₀=2π√(l/g)，频率 ν₀=(1/2π)√(g/l)，与质量无关，可用于计时与测 g；仅小角度近似等时。
- 原创钟摆角度标尺，正弦力矩与线性近似图 y=M/(mgl)；释放瞬间角速度零，张力 mgcosθ，重力切向分量与径向投影由几何精确构造；运动中张力一般不同，后两拍不继续画固定张力。摆角 1–60°、摆长0.5–1.5m可调，各拍内的标尺同一长度比例（末拍为双轨迹留出空间适配比例），力箭头按重力归一化，5°相差约0.127%（以 |θ| 为分母）。对大摆角，用方程无量纲 τ=ω₀t 的 RK4 数值解 θ̈_τ=−sinθ，比对严格同一 t/T₀ 的简谐解 θₘcos(2πt/T₀)；精确周期用完全椭圆积分的 AGM：T/T₀=1/AGM(1,cos(θₘ/2))，60°约长7.32%。数值方法仅用于演示适用条件，非教材要求学生推导的内容。教材想6.8、6.9与学校双绳题2后续专页完成。
- 教学研究：[OpenStax §15.4 Pendulums](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums)、[MIT ES.1803 Topic 31](https://ocw.mit.edu/courses/es-1803-differential-equations-spring-2024/mites_1803_s24_topic31.pdf#page=1) 精确方程及小角度线性化，[MIT 16.07 Dynamics Lecture 24](https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/c0c881f96f4ff4e21f082c88e8b015d6_MIT16_07F09_Lec24.pdf#page=2) 非线性周期及小角度误差，[PhET Pendulum Lab](https://phet.colorado.edu/en/simulations/pendulum-lab) 的摆长、摆角与周期；实际落地为重力分量、正弦与线性双曲线、调节摆长和同一时标的精确与近似动画。
- 艺术科技研究：[Science Museum Group 1657 Salomon Coster pendulum clock](https://collection.sciencemuseumgroup.org.uk/objects/co1031)（Huygens 注意大弧时周期变长）、[Huygens clock movement](https://collection.sciencemuseumgroup.org.uk/objects/co475/reproduction-of-huygens-clock-movement-pendulum-clock-reconstruction) 的黄铜刻度和计时机构、[Galileo 1659 pendulum clock drawing](https://collection.sciencemuseumgroup.org.uk/objects/co76/drawing-representing-galileos-proposal-for-the-application-of-the-pendulum-to-the-clock-1659-copy) 的力学制图；以铜质摆锤、精确角刻度、同一时间对照组织原创科学图版，无复制藏品图片。

### P15 连接决定频率

- 教材印刷页116 想6.8。两种光滑水平弹簧系统的每根理想轻弹簧均为 k、滑块质量均为 m。a 串联，中接点无质量，两簧轴向力相等，形变量均 x/2，滑块回复力 F_a=−kx/2，k_a=k/2，ν_a=(1/(2π))√(k/(2m))；b 两端固定，向右位移 x 时左簧伸长、右簧压缩，两个回复力均为 −kx，F_b=−2kx，k_b=2k，ν_b=(1/(2π))√(2k/m)，ν_b/ν_a=2、T_b/T_a=1/2。向左时力均反向；零位移两力为零。本图为无预紧且能承受拉压的理想弹簧；若平衡时已有相同预紧，净增量结论相同。
- 原创双构型仪器图版，弹簧自然长度均276px，同一位移标度64px/A；用拖动同一带符号位移显示串联平分形变、两端固定力同向叠加。力箭统一84px/(kA)，b 的实线与虚线分别对应左/右簧力；同一时钟 u=t/T_a 中两滑块初态 x=A、v=0，x_a/A=cos(2πu)，x_b/A=cos(4πu)。波形一周期内 b 恰好完成两周；提供预测、放映前后退、暂停、时间拖动与复位。
- 教学研究：[MIT RES.8-009 Problem Set 2 Solutions](https://ocw.mit.edu/courses/res-8-009-introduction-to-oscillations-and-waves-summer-2017/mitres_8_009su17_soln_2.pdf#page=2) 两端固定弹簧回复力加和，[MIT 8.01L Springs](https://ocw.mit.edu/courses/8-01l-physics-i-classical-mechanics-fall-2005/7ab5ad88c5f1229757ecc4b79358c715_lec11.pdf#page=1) 拉压方向与串联刚度，[UMD Elasticity demonstrations](https://lecdem.physics.umd.edu/b/b4.html) 的连接构型预测，[UMD Air Track Gliders](https://lecdem.physics.umd.edu/g/g2/1736-g2-26.html) 的同时释放实验（该研究是耦合多振子，课件是独立单自由度系统）。转化为带符号位移及同一时标的可操作比较实验。
- 艺术科技研究：[Eadweard Muybridge, MoMA](https://www.moma.org/artists/4192-eadweard-j-muybridge) 的等时序列和横向对照，[Science Museum Group Circular spring balance](https://collection.sciencemuseumgroup.org.uk/objects/co2340/circular-spring-balance-late-18th-century) 的机械形变与标尺，[Cooper Hewitt Branching Out](https://www.cooperhewitt.org/2017/10/04/branching-out/) 的科学几何生成结构。以工程正投影的两条轨道、不同材质色、共有坐标标尺和两条波形在同一时标内交织表达结构与节律，全部计算原创，无复制素材。

### P16 相遇在哪里？

- 教材印刷页116 想6.9，参考课件单摆与初始条件知识。A、B 单摆等长、等质量，从平衡位置 O 分别向左拉小角 θ₀、向右拉 2θ₀，同时无初速释放。向右为正，以小角度模型得 ω=√(g/l)、T=2π√(l/g)，θ_A=−θ₀cosωt、θ_B=2θ₀cosωt。首次相遇条件为 θ_A=θ_B，即 3θ₀cosωt=0，ωt=π/2，t=T/4，θ_A=θ_B=0，故在 O 点。此时切向速度 v_A=lωθ₀、v_B=−2lωθ₀，速率比2、方向相反；切向加速度为零，但向心加速度 v²/l 不为零。初始角度公式取弧度。小角度近似而非有限角度精确等时，2°与4°的周期修正约0.0076%与0.0305%；不夸大微小误差。本题关注第一次相遇，不展开碰撞行为。
- 双摆图共享支点和摆长310px，按真实几何坐标绘制（点质点的标记大小仅为示意），可理解为独立摆动平面的投影。角度放大标尺为角坐标、非物体空间位置，统一43.2px/°，时间图固定±5°及共同 t/T=0–1/2。θ₀ 从0.5°至2.5°，保证2θ₀≤5°。切向速度统一53px/(lωθ₀)，显示幅值与方向，预测、共同时间释放、拖动、暂停、复位、逆序放映均可操作。
- 教学研究：[MIT 8.03 Two Pendulums with Different Amplitudes](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/resources/lecture-1-video-pop3/index.html) 的双摆同步演示，[PhET Pendulum Lab](https://phet.colorado.edu/en/simulations/pendulum-lab/) 的小角度、同摆长变量控制，[OpenStax University Physics §15.4](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums) 的周期与近似限制；落地为角位移放大读数、同步时间曲线、初相及速度反向比较。
- 艺术研究：[Smithsonian Berenice Abbott Pendulum (Small Arc)](https://americanhistory.si.edu/collections/object/nmah_1321952) 通过光迹记录摆动，[Met Georges Demeny Fencer](https://www.metmuseum.org/art/collection/search/291656) 的连续曝光将不可见的动作规律变为清晰图像，[Science Museum Group Henry Sully marine timekeeper](https://collection.sciencemuseumgroup.org.uk/objects/co8558017) 的精密计时仪器和等时问题。以两色细绳、比例标尺和双曲线交点构成原创计算图版，保留实际小摆角而不把夸张几何误作真实角度。

### P17 复摆的节律

- 参考课件第37页复摆；教材印刷页116 指出从研究对象、受力、坐标及动力学方程建立简谐模型。复摆为可绕固定轴摆动的刚体。质心 C、转轴 O、OC=h、对 O 的转动惯量 J=∫r²dm，重力回复力矩 −mgh sinθ，转动定律 Jθ̈=−mgh sinθ。稳定平衡 C 位于轴正下方；小角度用弧度 sinθ≈θ，θ̈+ω²θ=0，ω²=mgh/J、T=2π√(J/(mgh))。均匀细杆长 L，J_C=mL²/12，平行轴定理 J=m(L²/12+h²)，等效单摆长度 l_e=J/(mh)=h+L²/(12h)。h>0 时 ω²L/g=(h/L)/(1/12+(h/L)²)；h=0 时无重力回复力矩、中性平衡，不能作为有周期振动。曲线峰值 h/L=1/√12，对应角频率最大；h=L/2 与 h=L/6 都得到 l_e=2L/3，同 L、g 时周期相同。
- 原创工程图版：同一杆长270px/L，转轴到质心 h/L 从0到1/2按1/60调节，支持端点、L/6、质心预设。第一拍精确力矩几何25°，以同一标尺表示 h 与力臂 h sinθ；后续仅5°小角度。频率平方图为无量纲 ω²L/g 和 h/L，标注相等频率两个轴位，未将 h=0 误当周期无限长的振动。末拍两根1m杆同时从5°释放，统一物理 t（0–3.3s）、g=9.8m/s²、T_A≈1.639s；B 可调轴，h=0保持释放角度，杆旁虚线为平移绘制的等效摆长（长度过大时隐藏并说明）。图形和数值严格同模，提供暂停、复位、拖动及逆序揭示。
- 教学素材研究：[Saint Mary’s University Center of Oscillation](https://demos.smu.ca/demos/mechanics/118-center-of-oscillation) 的两米尺端部、距质心16.67cm同周期实验，[Purdue Meterstick Pendulum](https://www-veritas.physics.purdue.edu/demos/display_page.php?item=1S-03) 的端点误判及质心无回复力矩，[OpenStax §15.4 Pendulums](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums) 的刚体动力学、[§10.5 Moments of Inertia](https://openstax.org/books/university-physics-volume-1/pages/10-5-calculating-moments-of-inertia) 的平行轴定理。实际落实为同一根可调轴米尺、归一化刚度/惯量曲线和现场可复现的两杆同周期演示。
- 艺术科技研究：[Science Museum Group Kater’s invariable pendulum 1827](https://collection.sciencemuseumgroup.org.uk/objects/co53863/katers-invariable-pendulum-1827) 的重力测量器件与黄铜精密刻线，[Kater invariable pendulum](https://collection.sciencemuseumgroup.org.uk/objects/co53928) 的可辨器械结构；重构为原创黄铜、青铜色的两根均匀杆及刻线、轴心、重力力臂，结合相同周期的虚线等效长度说明科学关系，未复制博物馆图片。

### P18 水面下的弹簧

- 参考课件第38–39页平底船例。平底、垂直舷侧，质量 m，静吃水 h，水线面积 S（水面水平截面，不是湿表面积）、水密度 ρ，静平衡 ρgSh=mg。以船上参考点 P 在平衡时的水面 O 为原点，向下正 y。吃水 h+y，排水体积 S(h+y)，带符号增量 Sy；浮力大小 F_b=ρgS(h+y) 向上，重力 mg 向下，净力 F_y=mg−F_b=−ρgSy。mÿ=−ρgSy，k_eff=ρgS，ω=√(ρgS/m)，T=2π√(m/(ρgS))；代入平衡条件 m=ρSh 得 T=2π√(h/g)。限于水线面积恒定的竖直单自由度模型，忽略水的附加质量、波浪和阻力；非垂直舷侧仅可在小运动范围采用水线面积线性化，不能直接套用吃水周期公式。
- 原创平静水面横剖面，真实量纲几何120px/m，船宽2m、高2m、长10m（水线面积20m²），ρ=1000kg/m³、g=9.8m/s²。固定水线与船上 P 联动，静吃水0.6–1.4m（载重 m=ρSh 随之改变），带符号位移 ±0.25m 保证始终部分浸没。水面不跟船动；虚线为平衡船底，金色条带增减排水截面，表示 Sy；不是内部进水。重力、浮力、合力同一长度标度0.32px/kN，平衡时前两箭非零等长，只有净力箭消失。力图固定 y∈[−.25,.25]m、F∈[−50,50]kN，等效刚度196kN/m 不随载重变。末拍 A=.25m、静止释放，固定物理时窗0–5s，船体和时间轨迹共享 y=Acos(ωt)，周期标记同步。提供载重调节、位移探针、播放、暂停、拖动和复位。
- 教学研究：[Purdue Phys42200 Lecture 4 p.7](https://www.physics.purdue.edu/~jones105/phys42200_Spring2016/notes/Phys42200_Lecture4_notes.pdf#page=7) 的恒截面浮体推导，[MIT 2.016 Buoyancy and Added Mass](https://ocw.mit.edu/courses/2-016-hydrodynamics-13-012-fall-2005/hw3.pdf#page=3) 的真实流体附加质量，[MIT 2.019 Seakeeping](https://www.ocw.mit.edu/courses/2-019-design-of-ocean-systems-spring-2011/bce4ce5626a30f6868668ac7215c9d50_MIT2_019S11_SK2.pdf#page=9) 的静水回复系数，[OpenNAOE Heave](https://opennaoe.org/books/seakeeping/ch03/) 的水线面积与垂荡边界，[UMD Buoyancy Demo](https://lecdem.physics.umd.edu/tools-and-resources/lecdem-blog/651-demo-highlight-buoyancy-blog.html) 的排水浮力、[ASEE Heaving Homemade Buoys](https://peer.asee.org/heaving-homemade-buoys-a-project-leveraging-smart-phone-movies-and-matlab-basd-image-processing-to-teach-dimensional-analysis-in-an-undergraduate-fluid-mechanics-course) 的可见标记与时间追踪。实际落实为固定水线、动态体积条带、箭头比较和同步时间图；没有把附加质量混为阻力。
- 艺术科技研究：[Royal Museums Greenwich Ship Plans](https://www.rmg.co.uk/collections/our-collections-ship-plans-collection) 的横剖与水线平面互证，[Weybridge 船模](https://www.rmg.co.uk/collections/objects/rmgc-object-67653) 的透明固定水线分割船体，[Science Museum Group Model of half midship section of cargo vessel](https://collection.sciencemuseumgroup.org.uk/objects/co41393/model-of-half-midship-section-of-cargo-vessel) 的金属截面与框架，[Met Hokusai At Sea off Kazusa](https://www.metmuseum.org/art/collection/search/55571) 的青蓝水平色带。原创海图式截面以宁静水面、黄铜刻度及青色体积层表达回复力，未复制任何藏品图像、也不把波浪加入静水模型。

### P19 相遇的时钟

- 学校第六章习题2（《大学物理》习题上册实际原图与题干）。两根等长绳 L 固定在水平线上，平衡时与水平夹角 α，小球 A 垂直纸面作小于5°的摆动，角振幅 θ₀；t=0 时 A 恰过平衡点，B 从 A 正上方 h 由静止自由下落。两根绳到支点距离固定，两个球面交圆的圆心是支点连线中点 O，圆面垂直连线，R=Lsinα。张力沿绳、无圆弧切向分量，Rθ̈=−g sinθ，小角度 ω=√(g/R)，T=2π√(R/g)。只在 A 再过平衡点时 B 能与 A 相遇。t_n=nT/2，n=1,2,…，h_n=gt_n²/2=n²π²Lsinα/2。n=1 是首次、最小高度，原题未限定首次，其余 n 仍为理想质点模型的解。若 θ 正向取初速方向，θ=θ₀sin(ωt)，反向取正则为 −θ₀sin(ωt)，等价余弦相位 −π/2、+π/2；弧长位移 s=Rθ，θ 用弧度，直线横向位移 x=Rsinθ≈s。题中未给初始方向，不能唯一规定符号。
- 原创正交投影图，两视图同一几何比例140px/m（L=1m），各绳真实长度取 L，在纸面内的投影随摆角变，侧视摆动圆弧真实位置；α=30–60°、θ₀=4°，g=9.8m/s²。B 的高度尺按初始 h 独立归一化，明确非与双绳同一空间比例（h≳4.93R），下落轨迹等时样点按 (t/t_n)² 排列。选择 n=1–3，t∈[0,nT/2]，以同一物理时钟同步 A 摆角图、两视图和 B 高度尺，比较相遇与先前过零但尚未相遇的时刻；在选定时刻停止，不虚构碰撞后运动。末拍方向按钮可改变过零方向。
- 教学素材研究：[UCSB Pendulums of Different Lengths and Masses](https://www.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/40.21.html) 和 [OpenStax §15.4 Pendulums](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums) 小角度周期取摆长，[OpenStax §3.5 Free Fall](https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall) 的共同物理时刻与静止下落位移，[OpenStax §3.4 Constant Acceleration](https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration) 的相遇条件。落实为正交投影、真实几何、小角度角方程、同步时钟与等时下落标记，不引入扭摆公式。
- 艺术科技研究：[MIT Harold Edgerton](https://lemelson.mit.edu/resources/harold-edgerton) 的频闪时间序列，[Met Drop of Milk](https://www.metmuseum.org/art/collection/search/265359) 的静止影像呈现不可察觉时间尺度，[Science Museum Group Foucault Pendulum apparatus and divided arc](https://collection.sciencemuseumgroup.org.uk/objects/co56297/foucault-pendulum-for-demonstrating-the-earths-rotation-with-stand-divided-arc-lapse-clock-storage-box-demonstration-models-foucault-pendulum-demonstrations) 的悬点与精密角尺；以原创金属线、支点、正交投影和双色等时读数组织不同运动的相遇，不复制外部图像。

### P20 能量的往复

- 教材印刷页116 6.1.4 式(6.17a,b)、(6.18)、图6.6，及页117首段；参考课件19–20。光滑水平面、轻弹簧、无阻尼或外驱动，以弹簧原长为势能零点；令 ψ=ωt+φ，x=Acosψ，v=−Aωsinψ，mω²=k，得到 E_k=½mv²=½kA²sin²ψ，E_p=½kx²=½kA²cos²ψ；相加后 E=½kA²，弹性回复力为保守力，机械能守恒。两种能量仍周期交换，各自周期 T/2、角频率2ω；固定 k 时总能量与振幅平方成正比。改变 A 是比较不同初始条件下的运动，而非一次自由振动中能量跳变。周期平均和能量法留下一页及教材例题。
- 原创能量仪表与水平弹簧：m=1kg、k=20N/m、φ=0，从右端静止释放；A=0.10、0.20m，滑块位移固定820px/m；动能和势能条宽及时间图固定同一 0–0.4J 标度，铜色势能实线、青色动能虚线。位移图先展示一个完整周期，再揭示两条能量曲线、总量水平线和 T/2 括尺；在同一时间点同步显示运动状态、速度方向、读数与互补能量。两次初始条件对比时振幅减半，总能量为四分之一，周期不变。四段揭示可逆、播放/暂停/拖动/复位、离页停止。
- 教学研究：[OpenStax §15.2](https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion) 的位置与能量图，[MIT 8.03 Lecture 2](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/7d59f030fe17d65ac52e99f715163e98_MIT8_03SCF16_hw_Lec2.pdf#page=2) 的补充曲线、守恒及振幅依赖，[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) 的动能势能条，[MIT 水平弹簧实物视频](https://www.ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/resources/lecture-1-video-pop2/) 的运动尺度和边界；转化成带固定物理标度的同步原创仪表。
- 艺术科技研究：[SFMOMA Josef Albers, Homage to the Square](https://www.sfmoma.org/artwork/79.122/) 的色彩在固定边界内相互衬托，[Smithsonian Homage to the Square—Insert](https://www.si.edu/object/saam_1969.47.51) 的有限色块和数学比例，[Bartosz Ciechanowski Mechanical Watch](https://ciechanow.ski/mechanical-watch/) 的能量机制与精密交互。以有界双色能量条和交织曲线表现同一总量的两种形式；无外部复制图像。

### P21 把能量铺平

- 教材印刷页117时间平均定义和周期平均势能、动能，参考课件20。任意时间窗 [t₀,t₀+Δt]（Δt>0），F̄=(1/Δt)∫F(t)dt，即等面积矩形的高度。令 ψ=ωt+φ，E_p=½kA²cos²ψ、E_k=½mω²A²sin²ψ，mω²=k。sin²ψ+cos²ψ=1，两曲线循环平移 T/4 相合，任一完整能量周期 T/2 或振动周期 T 内面积相等；等价于 cos²ψ=(1+cos2ψ)/2、sin²ψ=(1−cos2ψ)/2，完整周期中 cos2ψ 积分为零。由此 Ē_p=Ē_k=¼kA²=E/2。强调平均不是瞬时值相等，任意短窗也不保证相等。
- 原创双面积图复用 P20 的 m=1kg、k=20N/m、A=.20m、φ=0、E=.40J；横轴 u=t/T∈[0,1.5]、两图固定同一能量标度 0–.4J。选定起点 u₀∈[0,.5] 与窗长 Δu=1/8、1/2 或1，铜色、青色阴影与对应虚线矩形等面积；实际物理积分 I_p=ET[Δu/2+(sin4πu_b−sin4πu_a)/(8π)]，I_k=EΔt−I_p，单位 J·s，平均 I/Δt 单位 J。起点0、短窗 T/8 时，Ē_p≈.3273J、Ē_k≈.0727J；完整周期对任何起点各 .2000J。扫描只移动测量窗而非振子时间播放；四拍揭示可逆、拖动、扫描暂停及复位。
- 教学研究：[MIT 8.223 Virial theorem worked calculation](https://ocw.mit.edu/courses/8-223-classical-mechanics-ii-january-iap-2017/mit8_223_iap17_pset3_sol.pdf#page=1) 的完整周期平均，[MIT 18.01 Integrals and Averages 视频](https://www.ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/resources/clip-1-average-value/) 的面积与平均高度，[OpenStax Calculus §5.3](https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus) 的积分平均矩形，[OpenStax University Physics §15.2](https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion) 的两类能量曲线。实际运用为移动积分窗口和面积/矩形互证，而非复制视频或图像。
- 艺术科技研究：[David Rumsey Map Collection 的 Playfair 手工着色面积图](https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~341571~90109394%3ATableau-du-commerce-entre-l-Anglete) 的定量色域与共同时间轴，[Playfair 1786 原图公共领域记录](https://commons.wikimedia.org/wiki/File:Playfair_TimeSeries.png) 的克制标尺与雕版线，以及 [Smithsonian Albers 色彩比例](https://www.si.edu/object/saam_1969.47.51) 的颜色和形状关系；以双色同幅曲线、透明面积和白色等面积矩形突出时间平均的数学结构，全部原创计算图形。

### P22 从位置读能量

- 教材印刷页117想6.10、想6.13，参考课件19–20的简谐振动能量公式。想6.10 保留原题：弹簧原长处为 O，在 x=2.0cm 处 E_k=3J、E_p=2J；①x=0 的动能 E_k=5J；②x=−A 的弹性势能 E_p=5J；③x=−2.0cm 的弹性势能 E_p=2J。E=5J，E_p=½kx²，k=2×2/(0.02²)=10000N/m，A=√(2E/k)=√10cm；势能为偶函数，同一或对称位置的势能与动能相同，并不能由能量唯一确定运动方向。想6.13 在 E_p=E_k=E/2 时，½kx²=¼kA²，故 x=±A/√2，本题 ±√5cm（每种能量2.5J）。瞬时等能不同于完整周期平均等能。想6.11、6.12 的时间曲线留后续独立页。
- 原创能量景观：位置刻度88.125px/cm、能量35px/J，x∈[−4,4]cm（真实允许区 |x|≤√10cm，斜纹区域不可达），E_p(x)=0.5x_cm² J、总能量水平线5J；铜色竖段从0到E_p、青色竖段从E_p到E为 E_k，左右极值及镜像点、相等能量位置均按同一坐标计算。下方弹簧与图共用横轴空间比例，位移探针不是时间播放，不给未经题干确定的初速方向。四拍先题意再总能量、端点与镜像、推广两能相等，位置滑杆和准确预设；回退、离页无需持续计算。
- 教学研究：[OpenStax §15.2](https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion) 与 [§8.4](https://openstax.org/books/university-physics-volume-1/pages/8-4-potential-energy-diagrams-and-stability) 的转向点、能量图竖直距离，[MIT 8.01 Reading Potential Energy Diagrams 实验讲解视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-8-potential-energy-and-energy-conservation/25-3-reading-potential-energy-diagrams/) 的能量图阅读，[PhET Energy Skate Park](https://phet.colorado.edu/en/simulations/energy-skate-park) 的位置与能量条互动；转换为定量势能抛物线探针及统一坐标的水平振子。
- 艺术科技研究：[Met Dürer《测量法》1525](https://www.metmuseum.org/art/collection/search/349058) 的精确构造线和几何秩序，[Smithsonian 黑板抛物线绘图工具](https://americanhistory.si.edu/collections/object/nmah_904427) 的器械曲线与中点，[Bridwell Library Dürer 测量法展](https://bridwell.omeka.net/exhibits/show/durer/lastbooks/underweysungdermessung) 的数学结构与版画几何。原创铜色曲线、青色动能柱、精密刻线与斜纹边界作为统一视觉语言，未复制外部图像。

### P23 曲线里的能量

- 教材印刷页117想6.11、6.12 两张位移时间图和题干实际核对。6.11 图在 t=0 对应负端点；重绘 x/A=−cos(2πu)，v/(Aω)=sin(2πu)，u=t/T。1、3、5 均过平衡位置，|v|=Aω、E_k最大、E_p=0；2、4、6 在正负端点，|x|=A、v=0、E_p最大、E_k=0。区分图像的高度（位置）与切线斜率（速度），能量看绝对值和平方而非正负。想6.12 从原图出发向正方向运动；重绘 x/A=sin(2πu)，v/(Aω)=cos(2πu)，a、b、c、d 取 u=.38、.61、.89、1.11 仅用于定性复现原图点位（原题不提供精确时刻/位移数据）。a:x>0,v<0；b:x<0,v<0；c:x<0,v>0；d:x>0,v>0。dE_p/dt=kxv，dE_k/dt=−kxv，a、c靠近平衡位置所以势能减小、动能增大；b、d远离平衡位置故势能增大、动能减小。过零或转向点瞬时导数为零，不代表某段时间内能量恒定。
- 原创统一坐标图版：横轴 t/T 330px/单位、纵轴 x/A 120px/单位，两张图实际曲线、同一时刻高度、解析切线与能量条宽（E_p/E、E_k/E）共用归一化理想模型；教材点按钮保持原编号。连续时间探针选 u=0–1.75，按四拍先作答再揭示，分别读瞬时能量大小、变化率符号；能量条示意结合文字明确增减，不把图中示意点数值声称为教材数据。没有叠加不必要的时间播放，允许逆序揭示。
- 教学研究：[OpenStax §15.1](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion) 速度斜率，[§15.2](https://openstax.org/books/university-physics-volume-1/pages/15-2-energy-in-simple-harmonic-motion) 能量与极端，[Doughty 2013 PhD 研究](https://doras.dcu.ie/19394/) 的简谐振动非线性曲线斜率学习困难，[MIT 8.03 SHM 课堂实物视频](https://www.ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/resources/lecture-1-video-pop2/)，[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) 的能量、速度关联；落实为先选择图上点并解释高度/切线，后看动态大小与变化标签。
- 艺术科技研究：[Berenice Abbott《Transformation of Energy》Vassar College](https://emuseum.vassar.edu/objects/4881/transformation-of-energy) 频闪记录使能量交换可见、[Cleveland Museum of Art《Focusing Water Waves》](https://www.clevelandart.org/art/2000.80) 用简洁光迹描绘自然节律、[MoMA《Surface and Light》](https://www.moma.org/explore/inside_out/2012/07/12/surface-and-light-liz-deschenes/) 对光学图像的节奏、细线与对比。以铜色曲线、青色切线、细刻度和明亮选点组织图像，无复制外部图像。

### P24 从能量读频率

- 教材印刷页117例6.5实际原图与原解。轻杆 OA 长 l，O 处铰链，末端点质体 m，距 O 为 a 处接两根水平轻弹簧，各 k，竖直时均无变形。小角度 θ 用弧度。取 MN 水平面及弹簧原长为势能零点。最低点 E₁=½ml²|θ̇|max²；转向点速度为零，Δh=l(1−cosθ_m)≈lθ_m²/2；连接点水平位移 a sinθ_m≈aθ_m，竖直位移 O(θ²)，水平固定锚点两簧伸长/压缩一阶分别±aθ_m，弹簧二阶势能为2×½k(aθ_m)²。故 E₂≈½(mgl+2ka²)θ_m²；机械能守恒及 |θ̇|max=2πνθ_m 给出 ν=(1/2π)√[(mgl+2ka²)/(ml²)]。推广角坐标下 E≈½Cθ̇²+½Dθ²，C=ml²、D=mgl+2ka²，ω²=D/C（s⁻²）；改用位移坐标时两系数须同时换算。局部稳定平衡、恒定惯性与二次势能才支持小角 SHM，不能仅从守恒得出。
- 原创同一摆的两个快照：主图严格共享284px/m，示例 l=1m、m=1kg、k=12N/m、g=9.8m/s²、θ_m=5°，a/l∈[.2,.8] 可调。固定弹簧锚点与真实杆连接点、斜度由几何计算；最低点弹簧均原长，右图转向点微小升高。独立放大明确标注横移×4、升高×40，实际尺寸读数与主图一致；画面数值频率来自二次近似，不是有限摆角精确周期。末拍两个系数并列，D 的重力与弹性贡献按共同 0–25.16J 标尺，C 不随连接点改变，D 及 ν 增加、T 缩短。四拍揭示可逆，位置滑杆比较不同结构，未把两快照当作两个独立振子。
- 教学研究：[MIT 8.01 §23.7 Potential Energy and Small Oscillations](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter23.pdf#page=39) 的局部二次曲率，[OpenStax §15.4](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums) 摆的小角近似和角坐标惯性，[MIT 23.4 Potential Energy of a Spring 视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/23-3/) 的弹簧能量，[PhET Masses and Springs](https://phet.colorado.edu/en/simulations/masses-and-springs) 的劲度与周期关系。转化为端点能量比较、实际小角几何及可调杠杆臂，不套用扭摆刚度。
- 艺术科技研究：[Science Museum Group Vulliamy regulator clock](https://collection.sciencemuseumgroup.org.uk/objects/co122/regulator-clock-made-by-vulliamy-for-king-george-iii) 的精密机械计时构型，[Kullberg 调速钟](https://collection.sciencemuseumgroup.org.uk/objects/co8558149/longcase-clock-regulator-by-kullberg) 的金属器件与标尺，[Dürer 测量法](https://www.metmuseum.org/art/collection/search/349058) 的几何构造语言；原创双视图用铜色弹簧、青色惯性与回复系数条、虚线参考面和放大标尺突出频率的物理来源，无复制外部图像。

### P25 摩擦力的限度

- 学校《大学物理》习题上册第六章习题3原 DOCX 题干与原嵌入图（两块上下叠放、B 左接弹簧，初速度箭头向右）实际核对。A 质量 m、B 质量 M、地面光滑、两块始终无相对运动、弹簧劲度 k、初始位置 O、初速度 v。向右为正，整体 (M+m)ẍ=−kx，ω=√[k/(M+m)]，x=v/ω sinωt，A=v/ω；单独研究砝码 A，竖直 N=mg，唯一水平力 f_s=mẍ=−mvωsinωt，静摩擦需求最大 mvω，要求 μ_smg≥mvω，故 μ_s,min=vω/g。题中“最大静摩擦系数μm最小值”按最大静摩擦力不等式求系数最小值。摩擦在平衡点为零、端点绝对值最大，需求方向为加速度方向，而非总与速度反向。无滑动时两物块的静摩擦功相消，E_k=½(M+m)v²cos²ωt、E_p=½(M+m)v²sin²ωt、E=½(M+m)v²。
- 原创实验图版固定位置尺度600px/m、示意 m=1kg,M=2kg,k=12N/m,g=9.8m/s²,v=.50m/s；ω=2rad/s,T=πs,A=.25m、|f_s|max=1N、μ_min≈.1020408、E=.375J。共同时间探针、位移与所需静摩擦绝对值曲线、速度/摩擦独立标度箭头；μ_s∈[.05,.20]，临界按钮直接设置精确公式，红色区域为需求超出静摩擦上限，整周期不满足时半透明共同运动试算并禁用播放，不将假设轨迹冒充真实滑动（题目未给动摩擦）。同一总能量刻度的三项分配条分解势能、A 动能和 B 动能，四拍前后可逆、慢放暂停、拖动与离页停止。
- 教学研究：[Illinois PHYS211 练习解](https://courses.physics.illinois.edu/phys211/sp2010/Discussion/week12/solutions/disc12_solns.pdf#page=2) 的双物块不滑动阈值，[OpenStax §6.2 Friction](https://openstax.org/books/university-physics-volume-1/pages/6-2-friction) 的静摩擦响应和最大值，[UCLA Simple Harmonic Motion](https://dbauer.physics.ucla.edu/5b/15-simple-harmonic-motion/) 的转向点加速度，[PhET Forces and Motion: Basics](https://phet.colorado.edu/en/simulations/forces-and-motion-basics?locale=en) 的堆叠、摩擦与受力交互。实际转化为整体/隔离、所需力与上限曲线，可变μ及临界验证。
- 艺术科技研究：[Science Museum Group Graham friction demonstration engine](https://collection.sciencemuseumgroup.org.uk/objects/co1864/friction-demonstration-engine-george-graham) 的弹簧与机械讲演器具，[MoMA Moholy-Nagy Nickel Construction](https://www.moma.org/collection/works/80832?artist_id=4048&page=1&sov_referrer=artist) 的工业材料/动态螺旋，[MoMA Konstruktionen](https://www.moma.org/collection/works/68722) 的几何平面秩序。以青铜块体、铜色弹簧、相同力轴及红色阈值差区构成原创图形，不发布原题图或外部复制图像。

### 待覆盖（按教材顺序组织，逐页完成）
1. 学校习题选做5（无滑动滚轮，能量法）。
2. 旋转矢量表示，例6.6、例6.7 与复习思考题（页118–119）。覆盖思考题6.1–6.15及复习1–9，按课堂例题和作业妥善分配。

## §6.2 谐振动的合成（待制作）

同方向同频合成、相位与振幅和矢量法，例6.8、相消相长；不同频率合成、拍；两个相互垂直谐振动合成、李萨如图。覆盖教材页120–124、参考课件41–58页、思考6.16–6.17、复习10–12，学校习题4。

## *§6.3 阻尼振动和受迫振动简介（待制作）

阻尼物理模型、欠阻尼/临界/过阻尼；受迫振动的瞬态与稳态、共振幅频及相频、应用与防护，区分位移振幅峰值与速度共振。教材124–126页、参考课件59–76页；复习13–16。章节小结、教材习题127–129页依照前述知识点安排，不遗漏学校第六章必做题和选做题。
