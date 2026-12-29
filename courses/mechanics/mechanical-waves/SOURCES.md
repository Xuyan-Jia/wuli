# 第七章 · 入口与目录

分节依据吴百诗《大学物理》彩色版修订本 B 上册，第七章，第 131–154 页。引入问题对应 §7.1 和参考课件第 5–7 页。各节待发布页为原创思考题。

封面与交互图由悟理原创。白线表示理想弦上的单向简谐横波，金点为固定平衡位置的质点，细线为版画式衬纹，不代表其他波。横纵比例为示意。拖动一个周期，波峰向右移动一个波长，金点完成一次振动。播放周期 6 秒供观察。

## 设计参考

- [Daniel Russell 的质点运动演示](https://www.acs.psu.edu/drussell/demos/waves/wavemotion.html)启发了跟踪单点的观察任务。
- [PhET 绳波](https://phet.colorado.edu/en/simulations/wave-on-a-string)和 [Wave Machine Demonstration](https://www.youtube.com/watch?v=VE520z_ugcU)用于比较连续弦与离散振子的表现。入口只保留播放、时间与复位。
- [Wave Master](https://www.youtube.com/watch?v=BD_EbpcTivo)的波形匹配思路用于拖动时间找到相同波形。
- [Reuben Margolin · Helio Curve](https://www.reubenmargolin.com/waves/helio-curve/)与[大都会艺术博物馆北斋版画研究](https://www.metmuseum.org/essays/hokusai-great-wave)启发了层叠线条、深蓝底色与浅色轮廓。

未嵌入第三方图像、视频、字体或代码。

## §7.1 P01　波峰与绳上的标记

吴百诗《大学物理》上册印刷第 132 页 §7.1.1，参考课件第 5–7 页。这里把周期波化为单个脉冲，用同一质点的运动引出传播。学校习题册第七章第 1–3 题涉及波函数，留到 §7.2。

- [Iowa State · Hand-Driven Waves](https://learning.physics.iastate.edu/hand-driven-waves) 和 [绳波实验录像](https://www.youtube.com/watch?v=QF9RpBMd6fg)提供了单脉冲观察场景。
- [Exploratorium 波动机](https://annex.exploratorium.edu/texnet/exhibits/motion/wave_machine/)与 [Desmos · Wave Pulses w/ Challenges](https://www.desmos.com/calculator/wib9tfyysx)启发了慢放、拖动和预测后验证。
- 参考[马雷的连续摄影](https://www.metmuseum.org/art/collection/search/265094)在同一空间记录先后位置的方式。白绳为当前时刻，淡青线为较早时刻的轮廓。

绳与标记均由程序原创绘制。模型为无色散理想长绳上的单个升余弦脉冲，忽略反射。复位恢复当前讲解步骤的观察时刻。

## §7.1 P02　振动怎样传到远处？

吴百诗《大学物理》彩色版修订本 B 上册第 132 页 §7.1.1，参考课件第 5 页。用同一驱动端运动比较两个独立实验。课堂问题为原创：预测 A、B 谁先达到第一个位移峰值。

- [Exploratorium · Wave Machine](https://annex.exploratorium.edu/texnet/exhibits/motion/wave_machine/) 与 [Bell Labs 演示录像](https://www.youtube.com/watch?v=YQHbRw_hyz4)提示把相邻单元间的弹性联系直接呈现出来。原装置是扭转波动机，本页另用张紧轻绳上的小球。
- [Berry College · Coupled Oscillators](https://osp.berry.edu/CoupledOscillatorsThreeSprings.html)、[Desmos 脉冲挑战](https://www.desmos.com/calculator/nzqrbmw6tu)用于设计控制变量和暂停比对。
- [Calder · Black Clouds](https://www.metmuseum.org/art/collection/search/499547)与 [Cooper Hewitt · A Harmony of Contrasts](https://www.cooperhewitt.org/2018/08/05/aharmonyofcontrasts/)启发了细线与实体、暖色单点与冷色序列的对照。画面和算法均原创。

用相邻绳段张力的竖直合力作小振幅近似，时间单位为 √(ma/T)，中央差分步长 1/60。初始各球静止，源端施加一次平滑脉冲。仅展示长链前段。灰色竖线为位置参考，不是悬线。控件用于切换同一时间的实验结果，不模拟动态接绳或剪绳。

## §7.1 P03　质点沿哪个方向振动？

教材第 132 页 §7.1.2 图 7.1，参考课件第 6–7 页。由单脉冲转为两列周期行波，先跟踪质点，再分类，最后判断纵波质点能否逆着传播方向运动。课堂判断题原创。教材第 133 页思考题留作后续波形读图训练。

- [Science Learning Hub 弹簧实验录像](https://www.sciencelearn.org.nz/videos/1857-demonstrating-longitudinal-and-transverse-waves)和 [GeoGebra 纵波](https://www.geogebra.org/m/FA5WGUAe)启发了同向传播、追踪单点和拖动慢放的设计。
- [Baamboozle 横波与纵波问答](https://www.baamboozle.com/game/1469278)启发课堂投票。[Penn State 相位演示](https://www.acs.psu.edu/drussell/Demos/phase-p-u-sine/phase-p-u-sine.html)用于核对纵波位移与疏密的关系。
- [MoMA · Bridget Riley, Current](https://www.moma.org/collection/works/79998)与[展览图录 The Responsive Eye](https://assets.moma.org/documents/moma_catalogue_3891_300190234.pdf)启发平行细线和线密度的节奏。全部画面由本页程序绘制。

以平衡位置 X 为自变量，两图相位均为 θ = 2π[(X−X₀)/λ−t/T]。横向向上位移 55 sin θ，纵向向右位移 −48 sin θ（逻辑像素，λ = 480）。纵向映射导数最小为 1−π/5，质点不交叉。金点在半周期时向左通过平衡位置。弹簧线圈有示意透视，箭头表示振动所在直线。每周期慢放 8 秒。

## §7.1 P04　谁的相位超前？

吴百诗《大学物理》彩色版修订本 B 上册第 133 页“想想看 7.1”两问。保留原编号、传播方向、六个质点的相对位置和两次比较顺序，图形独立重绘。接续参考课件第 7 页的简谐波，先用一个完整空间周期建立相位刻度。相邻标记间距为四分之一波长，弧长按沿传播方向累积的相位差绝对值编码，完整一圈仍标 2π。末步红箭头表示质点瞬时速度方向。

- [Physics Lens 的相位差演示](https://www.physicslens.com/phase-difference-geogebra-apps/)和 [IB Physics 相位差教学视频](https://www.youtube.com/watch?v=v_oujF9RHK8)启发同一波形上切换参照点的比较。
- 借鉴[横波与纵波课堂游戏](https://www.baamboozle.com/game/1469278)的逐题揭晓方式，第二问允许学生自行决定核对次序。
- 参照[瑞士海报 Beethoven 的圆弧构成分析](https://www.behance.net/gallery/9862277/Mueller-Brockmanns-Beethoven-Poster-Geometric-Analysis?locale=en_US)，用同一半径的圆弧表示四分之一周到整周。未嵌入外部图像或代码。

## §7.1 P05　同相点、波面与波线

吴百诗《大学物理》上册第 133 页 §7.1.3，图 7.2(b)，参考课件第 8–10 页。先比较三个点的到达时间，再从圆截面转入球面。图 7.2(a) 与远场局部近似留到下一页，柱面波作为扩展。

- [马里兰大学水波槽实验图像](https://lecdem.physics.umd.edu/highlight-ripple-tank.html)与 [Falstad 水波槽模拟](https://www.falstad.com/ripple/)启发圆波纹的俯视观察。这里只借鉴观察方式，图中画的是三维理想点波源。
- [波面和波线教学视频](https://www.youtube.com/watch?v=b50A_1g7ONA)与 [Oomba 水波槽互动活动](https://oomba.ai/g/ripple-tank)启发先判断等距点，再切换视图验证的操作。
- 参考 [Naum Gabo 的线构成](https://www.guggenheim.org/artwork/1383)和 [Gego 的空间网格](https://www.macba.cat/en/exhibitions/gego-2/)。用疏密和明暗不同的前后半球网格表现透明层次。图形和交互均为原创。

三点与球心共面，距离分别为 175、175、225 逻辑像素。理想均匀各向同性无色散介质，点波源向各方向同相发波。波前半径从 275 匀速增至 325，选绘的其余球面位于半径递减 100 的位置，仅显示正半径。图中经纬线仅作曲率提示，波线选取截面内的八个方向。

## §7.1 P06　球面波何时可以看作平面波？

教材第 133 页 §7.1.3 图 7.2，参考课件第 9 页。改变观察距离，保持观察窗、波长和窗中心相位不变。青色曲线表示波面的截线，金色箭头表示波线。球面用过源点的截面，理想平面波用平行传播方向的截面。图形与程序均原创。

- [马里兰大学的水波槽图像](https://lecdem.physics.umd.edu/highlight-ripple-tank.html)和 [UPV 惠更斯原理视频](https://www.youtube.com/watch?v=gT_v38Sn40Q)用于研究怎样将圆形截线与平行截线对照。
- [Physics Lens 波面演示](https://www.physicslens.com/wavefront/)和 [Falstad 水波槽模拟](https://www.falstad.com/ripple/)启发了可逆的参数实验。让学生先预测，再切换理想模型核对。
- 参考[杉本博司的海景摄影](https://www.clevelandart.org/art/2022.343.13)中固定地平线、改变景物的比较方式，固定构图中心和观察边界，用线条的弯曲与发散表现距离差异。

波长取 140 逻辑像素，观察窗为 700 × 354。波源距窗中心从 4 个波长连续调至 128 个波长。每条波线通过同一源点，并在窗中心的竖线上截取固定高度。滑块不表示时间。文字提示的切换只服务于课堂演示，不能当作普适的远场界限。

最外侧两条波线在中心竖线上的截距为 ±96，夹角为 2 arctan(96/R)。读数保留两位小数，描述所选两条波线的方向差，不代表相位误差。

## §7.1 P07　截线是圆，波面一定是球面吗？

补充参考课件第 8、11 页的柱面波，对照教材第 133 页 §7.1.3。原创辨析题，先从相同的截线猜波面，再转动视角验证，最后从波源的对称性解释。

- [GeoGebra 球面截线](https://www.geogebra.org/m/thtsfj7w)、[圆柱截线](https://www.geogebra.org/m/nfr5smys)和[切割立体活动](https://www.geogebra.org/m/dxfzdpps)启发了先隐藏空间结构再验证猜想的操作。
- [Penn State 圆柱辐射动画](https://www.acs.psu.edu/drussell/Demos/radiation/radiation.html)和[线声源演示视频](https://www.youtube.com/watch?v=EIDvNf5xYec)用于比较观察方向与轴向对称性。这里仅讨论理想无限长均匀同相线源，不把有限扬声器阵列直接等同于它。
- [MOCA 收藏的 Ruth Asawa 金属丝雕塑](https://www.moca.org/artworks/untitled-hanging-two-lobed-interlocking-continuous-forms-within-forms)和 [Soto 的 Houston Penetrable](https://www.mfah.org/art/exhibitions/jesus-rafael-soto)启发了前后层次、透视叠线和改变观察角度的设计。全部图形由本节代码原创。

球面与圆柱侧面半径均为 166 逻辑像素，截面均为 z = 0。沿 x 轴旋转观察坐标，正交投影到 (x, y cos θ − z sin θ)。金色圆是几何截线，投影随视角发生变化。网格不是波线。最后一步白箭头表示选取的波线，球面取平行于屏幕且过球心的截面展示径向方向。

## §7.1 P08　哪一点与 A 相距一个波长？

参考精简版课件第 12 页，拆开空间周期与时间周期。原创选择题把半波长、一个半波长和两倍波长作为干扰项。对向右传播的波 y = a sin[2π(t/T − (x−x₀)/λ)]，取 t = 0，屏幕向下为正，故绘图纵坐标为基线加正弦。A 到 E 的速度符号依次为正、负、正、负、正。量尺宽度固定为 600 个逻辑像素，拖动只改变测量起点。

- [Penn State 质点运动动画](https://www.acs.psu.edu/drussell/demos/waves/wavemotion.html)与 [Anatomy of a Wave 视频](https://www.youtube.com/watch?v=WIv6FSNBRlE)启发将质点运动和波形几何分开观察。
- 参考 [PhET 量尺交互](https://phet.colorado.edu/publications/Simulation%20Design%20AAPT%2004.pdf#page=10)和 [Physics Classroom 测量活动](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Waves-and-Sound/Transverse-Sine-Wave-Maker/Student-Activity-Sheet/WavelengthFrequencySpeed.pdf?lang=en-US)设计先选点、再用量尺验证的小游戏。
- 从 [Bridget Riley《Current》](https://www.moma.org/collection/works/79998)的线条节律提取视觉思路，细线在波形与平衡线之间收放，过零点处自然收束。细线是面积排线，不代表质点或波线。所有图形由本页程序生成，无外部资源依赖。

## §7.1 P09　质点振动一次，波峰走多远？

对应精简版第 12、14 页。承接波长尺，把观察对象分成一个确定的波峰和一个确定的质点。左图取 y/A = cos[2π((x−xP)/λ − t/T)]，右图在 xP 处取样。两图共用位移比例，横坐标分别是位置与时间。动画按归一化时间慢放，实际播放时长不是波的周期。

- 参考 [GeoGebra 的 WaveGraphs](https://www.geogebra.org/m/j6d56jNM) 和 [波速推导演示视频](https://www.youtube.com/watch?v=O9cRDGsDKwU)，把读图设计成半周期预测与同步验证。
- [PhET 绳波](https://phet.colorado.edu/en/simulations/wave-on-a-string)启发定点观测、慢放与逐时刻回看。教师可在四分之一周期暂停，先猜方向再拖动检查。
- 参考[马雷的连续摄影](https://www.metmuseum.org/art/collection/search/265094)与 [Len Lye 的彩色实验电影](https://www.moma.org/collection/works/303601)，在深色底上以初始虚影、等时刻痕迹和色彩区分两种运动。图形与程序原创，不加载外部媒体。

## §7.1 P10　频率加倍，波也跑得更快吗？

结合精简版第 12–14 页，先比较同一时间的波前，再用理想柔弦的波速解释。第三步由学生找出等波长、不同波速的条件。模型参照 [OpenStax §16.3](https://openstax.org/books/university-physics-volume-1/pages/16-3-wave-speed-on-a-stretched-string)。

- [PhET 绳波实验](https://phet.colorado.edu/en/simulations/wave-on-a-string)与 [Wave Speed Demo: Rope](https://www.youtube.com/watch?v=klN2-bCzJb4)启发同时起振、共用时钟和慢放比对。两根弦放在同一标尺下，保留全程可回看的对照。
- 从 [Berenice Abbott 的周期性直波照片](https://www.metmuseum.org/art/collection/search/265861)借鉴亮纹与暗场的对比，从 [Gego 的线雕塑](https://www.moma.org/collection/works/132803)借鉴金属丝的细部光泽。图形和程序原创，不嵌入外部媒体。

两根半无限长理想柔弦，线密度均为 0.010 kg/m。u = √(F/μ)，τ = t − x/u。τ < 0 时位移为零，之后位移为 A sin(2πντ)。纵向绘图放大，横向每米 130 逻辑像素。每次改变参数重算整个实验，不模拟突然改变张力或频率的瞬态。

## §7.1 P11　固体怎样传递振动？

精简版第 13 页的纵波公式按侧面自由的细杆长波近似讲授，另列均匀各向同性块体的平面纵波以区分边界条件。参考 [Rossing 与 Russell 的固体弹性波实验](https://www.acs.psu.edu/drussell/publications/rossing-russell-elastic.pdf)与 [EPA 地震波速资料](https://www.epa.gov/environmental-geophysics/seismic-velocities)。

- [IRIS 地震波视频](https://www.iris.edu/hq/inclass/video/seismic_waves_p_s_and_surface)与[三维地震波交互实验](https://engineersuniverse.com/labs/science-math/earth-science/seismic-waves)启发固定观察一对材料截面的做法，先预测再拖动半周期验证。
- 参考 [Sol LeWitt 的立方体结构](https://www.moma.org/collection/works/81428)和 [Albers 的白线正方形](https://www.metmuseum.org/art/collection/search/426330)，用透明网格、不同线重和金色截面呈现形变。图形及实现原创，不加载外部媒体。

三图均以各自的周期归一化时间；位移正比于 −sin(kx−ωt)，x 以观察区中心为原点。细杆截面按 1−0.30ε 缩放，ε 为轴向位移对平衡位置的导数，取正泊松比 0.30。图中放大位移和横向变化，不表示实际应变大小。块体图仅截取介质内部一个观察区域。

## §7.1 P12　相距 13 cm，振动晚了多久？

精简版课件第 15、16 页例题。把三个计算问题放回同一张位移时间图。设均匀介质中的无衰减平面简谐波沿 AB 传播，以质点位移为记录量，不用声压曲线代替位移。振幅 a = 1 mm，A 点为 a sin(2πt/T)，B 点为 a sin[2π(t/T−1/4)]。图为原创数学模拟，无外部媒体依赖。

- [双通道示波器演示视频](https://www.youtube.com/watch?v=l85cZZWMDz0)与[声波相位差互动实验](https://physics-zone.com/phase-diff-sound-waves-simulation/)启发了平移记录使之重合的挑战。先由距离确定延迟，再用曲线验证；平移不改变真实波形。
- 参考 [OpenStax §16.2](https://openstax.org/books/university-physics-volume-1/pages/16-2-mathematics-of-waves)的质点速度分析，把最大速率与过零处的切线对应。
- 借鉴[科学博物馆的双束示波器](https://collection.sciencemuseumgroup.org.uk/objects/co8413355/model-545b-dual-beam-oscilloscope)的刻度和 [Ben Laposky 的 Oscillons](https://digitalartmuseum.org/laposky/index.html) 的发光轨迹。青色实线与金色虚线配合，重合时仍可辨认两道记录。

## §7.2 P01　哪两个质点始终同相？

对应精简版第 17 页。承接 §7.1 的相位差例题。原创预测题先看等位移，再验证同一波面上的同相振动，最后由整波长间距检验逆命题。

- [UVic 平面波视频](https://www.youtube.com/watch?v=hv01MtxVMno)、[ETH 波动动画](https://jupiter.ethz.ch/~pjt/wavemovies/movies.html)与 [Physics Lens 波面互动实验](https://www.physicslens.com/wavefront/)启发分开表示固定观察截面和行进的波形，加入更换观察点的判断题。
- 参考 [Soto 的线条作品](https://www.moma.org/collection/works/81878)和 [Albers 的白线方形](https://www.metmuseum.org/art/collection/search/426330)中的重复、叠色和前后层次。图形与程序原创，无外部媒体依赖。

令 P 的平衡位置为 x 原点，位移 y/A = sin[2π(t/T − x/λ)]，与两个横向坐标无关。波长对应 640 个逻辑像素。深度投影平移不参与相位计算。截面固定在空间中，截面上的相位随时间改变。

## §7.2 P02　P 的现在，是 O 的什么时候？

精简版第 18、19 页。右行平面简谐波的延迟推导。下图固定在 ωt+φ₀ = π/2（模 2π），上图取 t−x/u；两图横轴均为位置。令横轴坐标为 ξ，下图位移为 A sin(2πξ/λ)，上图为 A sin[2π(ξ+x)/λ]。上下两点的位移、速度都相同。

- [Doc Physics 行波视频](https://www.youtube.com/watch?v=GxAyRJjCAsQ)、[GeoGebra 行波模型](https://www.geogebra.org/m/Sphdazej)和[波动配对游戏](https://www.physicscore.online/games/waves/memory-match-waves/)启发从两个时刻寻找同一相位的任务。
- 借鉴 [Marey 与 Demeny 的运动摄影](https://www.moma.org/collection/works/50087)及 [Edgerton 的高速摄影](https://www.metmuseum.org/art/collection/search/265359)，采用固定取景、分时曝光的双幅构图。波形和光迹由本页代码原创绘制。

## §7.2 P03　沿波的传播方向，相位怎样变化？

精简版第 20 页。参考 [Khan Academy 的波方程讲解](https://www.youtube.com/watch?v=9WZM68aVnGk)、[GeoGebra 行波模型](https://www.geogebra.org/m/Sphdazej)、[PhET 绳波活动](https://phet.colorado.edu/en_CA/activities/5118)，把参数观察改为定时取样，比较两个零位移点的相位。借鉴 [Bridget Riley《Current》](https://www.moma.org/collection/works/79998) 的重复线条，以疏密表现波形。原创离线绘制，只有亮线表示位移。圆上角度从正上方逆时针为正，取 φ=−2πx/λ，竖直投影为 A cos φ。

## §7.2 P04　波峰向右走，P 点怎样动？

精简版第 21 页。借鉴 [GeoGebra WaveGraphs](https://www.geogebra.org/m/j6d56jNM) 与 [History and Snapshot Graphs](https://www.youtube.com/watch?v=A5dWtML_gZ8) 的同屏比较，引入 [USGS 地震记录图](https://earthquake.usgs.gov/monitoring/seismograms/about.php) 的连续描迹方式。原创离线模拟，右侧记录理想位移，不模拟地震仪响应。左图 y/A=cos[2π(t/T−x/λ)]，在 λ/4 处等于右图 sin(2πt/T)。每周期演示 5 秒。

## §7.2 P05　相邻两个过零点，相距一个波长吗？

精简版第 22–23 页。参考 [Virtual Science Teachers 的绳波测量活动](https://virtualscienceteachers.org/activities/phet/wave-on-a-string/05-measure-the-wavelength.html) 和 [相位差读图视频](https://www.youtube.com/watch?v=v_oujF9RHK8)，将测量改成两种尺长的预测与验证。借鉴 [Len Lye《Fountain III》](https://govettbrewster.com/collection/77-2) 平行金属杆的光影节奏，用细线标出各点位移。波形与量尺为原创离线绘制。右行波零时刻 y/A=cos(2πx/λ)，速度 v/(Aω)=sin(2πx/λ)，箭头向上表示正速度。

## §7.2 P06　一个周期后，波峰走了多远？

精简版第 24–25 页。参考 [Open University 波动视频](https://www.youtube.com/watch?v=y53z2zVipAs) 和 [NEXUS 波速测量活动](https://compadre.org/nexusph/course/Workout_Wave_speed)，把测距与计时联动。借鉴 [Berenice Abbott 的摆球多重曝光](https://www.themorgan.org/photographs/436963)，以间隔 T/8 的光点保留同一波峰的经过位置。原创离线绘制。右行横波 y/A=sin[2π(x/λ−t/T)]，追踪 x/λ=1/4+t/T 的波峰，P 固定在 x/λ=1/4，yP/A=cos(2πt/T)。

## §7.2 P07　哪一个波峰会向左走？

精简版第 27–29 页。参考 [GeoGebra 的反向行波模拟](https://www.geogebra.org/m/szhn8Tdq) 和 [波动方程读图视频](https://www.youtube.com/watch?v=8bbnPYVELR0)，将两列波分开展示，先预测再验证。借鉴 [Julio Le Parc 的双重光动作品](https://www.moma.org/collection/works/81125)，以对称光迹对照两个传播方向。原创离线绘制，金环的坐标为 ±ut，白点的横坐标固定为 λ/4，位移分别为 ±A sin(ωt)。

## §7.2 P08　已知振动的点不在原点，怎么办？

精简版第 30 页。参考 [Wave Basics](https://www.geogebra.org/m/nTeKMhr9) 的测点移动、[相位差视频](https://www.youtube.com/watch?v=v_oujF9RHK8) 的圆周表示和 [Sine 的相位匹配玩法](https://apps.apple.com/jp/app/sine-the-oscilloscope-puzzle/id6756984657)，把超前 π/2 设为口头挑战。相位盘借鉴 [Müller-Brockmann 海报](https://collections.si.edu/search/detail/edanmdm%3Achndm_2019-22-6) 的同心弧构成。原创离线绘图。参考点 x₀=λ/4，ωt+φ₀=π/2，y/A=sin[k(x−x₀)]。相位盘表示 −k(x−x₀)，逆时针为正。

## §7.2 P09　原点右移 2 m，波函数怎样变？

精简版第 32–38 页同一例题。依第 37 页与图示，修正第 36 页的符号，S 的新坐标为 −2 m。参考 [Wave Basics](https://www.geogebra.org/m/nTeKMhr9)、[MIT 波方程演示](https://www.youtube.com/watch?v=9TQCKWWAVjM) 的移动波形和 [字体设计中的网格](https://www.oreilly.com/library/view/typographic-design-form/9780470648216/13_ch05.html)，用两排共用投影线的标尺对齐同一空间位置。原创离线绘制。波形 y/A=sin[2π(t/T−x/λ)]，切换标尺不改变物理状态。

## §7.2 P10　翻转横轴，波也会掉头吗？

精简版第 39–41 页。为隔离坐标轴方向的作用，固定原点，只翻转横轴。参考 [Transverse Wave Simulator](https://transversewaves.com/simulator) 的质点与波形对照、[Khan Academy](https://www.youtube.com/watch?v=9WZM68aVnGk) 的波函数讲解和 [Design Museum 导视设计](https://visuelle.co.uk/the-design-museum/) 的方向符号。原创离线绘图。屏幕向右为物理传播方向，坐标方向 d=±1，x=d(X−800)λ/800，P、Q 的屏幕坐标为 600、1000。两种写法的空间相位均为 −dk(x−x₀)。

## §7.2 P11　波峰处斜率为零，加速度呢？

精简版第 42 页。参考 [MIT 波方程动画](https://www.youtube.com/watch?v=9TQCKWWAVjM)、[简谐波二阶偏导推导](https://www.youtube.com/watch?v=aLW3AQDem7s) 与 [PhET 绳波](https://phet.colorado.edu/en/simulations/wave-on-a-string) 的定格观察。借鉴 [Barbara Hepworth 的弦线雕塑](https://www.metmuseum.org/art/collection/search/494589)，以细线表现从平衡位置到波形的位移。原创离线绘制，零时刻 y/A=cos(kx)，切线斜率为 −Ak sin(kx)，加速度为 −ω²y。图中纵坐标向上为正，画布坐标向下为正。

## §7.2 P12　没有吸收，球面波为何越传越弱？

精简版第 43 页。参考 [UT Austin 球面波推导](https://farside.ph.utexas.edu/teaching/315/Waves/node55.html)、[球面声波视频](https://www.youtube.com/watch?v=Ugx5uqc-GDQ) 和 [距离与强度探究](https://sites.google.com/a/kirbyx.com/waveadd/)。借鉴 [Naum Gabo 的线构成雕塑](https://chazen.wisc.edu/collection/21692/linear-construction-in-space-number-2/)，以正交投影的经纬线表现取样球面。原创离线绘制。图中以 λ 为距离单位，纵轴分别以 a/λ 和 a 为单位，ωt+φ₀=0。仅讨论 r>0 的外行标量球面波。

## §7.3 P01 · 脉冲过去后，什么留在原地？

精简版第 44 页。参考 [Dan Russell 纵波动画](https://www.acs.psu.edu/drussell/demos/waves/wavemotion.html) 的质点追踪、[PhET 教师指南](https://uploads.teachablecdn.com/attachments/fab00df265d94188a19af4d7136cecd2.pdf) 的暂停探究与 [弹簧演示](https://www.youtube.com/watch?v=xOAsekn-NTQ) 的疏密对照。借鉴 [Bridget Riley《Current》](https://www.moma.org/collection/works/79998) 的线条节奏。原创离线绘制，未嵌入外部素材。

以 X 为平衡位置，z=(X−ut−X₀)/L。|z|≤1 内位移为 A(1+cos πz)/2，外部为零。在线性近似下 w=ρu²(∂ξ/∂X)²，故脉冲内 w/w_max=sin²(πz)。上图位移单独放大，下图按平衡位置取样。

## §7.3 P02 · 位移最大时，弹性势能也最大吗？

精简版第 45–46 页。参考 [NPS 声学课：平面波与能量密度](https://www.youtube.com/watch?v=4NCRVJmuFoI)、[Falstad 波场交互](https://www.falstad.com/wavebox/) 和 [Wolfram 纵驻波演示](https://demonstrations.wolfram.com/LongitudinalStandingWaves/)，将时间控制改为固定材料点的相位扫描，仅推导单向行波。借鉴 [Soto《Double Transparency》](https://www.moma.org/collection/works/205998) 的线层叠置，以静止虚线和运动截面区分平移与应变。原创离线绘制。

放大后的截面横坐标为 350+X+72 cos(θ−X/145)，X 是相对取样中心的平衡坐标，金色边缘取 ±40。间距变化为 144 sin(40/145) sin θ。能量尺取中心点的局域密度，与放大倍率无关，读数四舍五入至整数百分比。

## §7.3 P03 · 同样做简谐运动，机械能都不变吗？

精简版第 46 页。参考 [Khan Academy 振子能量图](https://www.youtube.com/watch?v=zJtCmpH--70)、[MIT 8.03 行波与能量](https://www.youtube.com/watch?v=Tul2JfUEnpA) 与 [PhET 滑板公园能量探究](https://psrc.aapt.org/psrc/items/detail.cfm?ID=4494)，把能量柱沿时间轴展开。借鉴 [Albers 的色彩研究](https://whc.yale.edu/interaction-of-color-by-josef-albers)，保持相邻色带的物理含义不变，用白边界和斜线突出总量与周期平均。图形均由本地代码绘制。

取同质量、同振幅和同频率，初相均为零，以振子的恒定机械能为单位。两图下层均为 sin²(ωt)，上层厚度左为 cos²(ωt)、右为 sin²(ωt)。右图总量与均值之差为 −cos(2ωt)，一周期积分为零。按无穷小薄层近似，忽略层内相位差。

## §7.3 P04 · 一个波长内，有几个能量峰？

精简版第 47 页。参考 [UCL 波能量讲义](https://uclnatsci.github.io/2021/Electromagnetism-Fluids-and-Waves/waves/dispersionrelations.html)、[波动演示器](https://www.youtube.com/watch?v=VE520z_ugcU) 和 [PhET 弦波教师指南](https://clixplatform.tiss.ac.in/phet/files/teachers-guide/wave-on-a-string-html-guide_en.pdf)，采用可暂停的时间扫描、等距取样与随峰标尺。借鉴 [Len Lye 动力雕塑的线阵研究](https://www.designsociety.org/download-publication/32171/feasibility_of_building_len_lye%E2%80%99s_kinetic_sculpture_sun_land_and_sea) 的密集竖线，以柱高表示局域能量密度。原创离线渲染。

以 λ、T 为横坐标与时间单位。上下图共用相位 2π(t/T−x/λ)。能量密度峰值为 ρA²ω²，标记 P 锁定 −π/2 相位，空心圈保留初始位置。仅讨论无耗散、无色散的单向平面简谐波。

## §7.3 P05 · 截面积加倍，波就更强吗？

精简版第 48–49 页。参考 [Duke 声波强度](https://webhome.phy.duke.edu/~rgb/Class/phy51/phy51/node41.html)、[声强与功率教学视频](https://www.youtube.com/watch?v=fxlsFSoB_pM) 与 [强度探究模拟](https://sites.google.com/a/kirbyx.com/waveadd/)，把变量控制在取样截面，排除球面扩散。借鉴 [Anthony McCall 的实体光作品](https://whitney.org/artists/7728) 以光线界定体积的手法，原创离线绘制。取样圆面斜投影，长短半轴均正比于面积平方根，背景波场和柱长不随面积改变。截面为虚拟取样面。第四步假设 I=2 W/m²，对照 P̄=IS。

## §7.3 P06 · 超声聚焦时，液体质点振动多远？

精简版第 50 页。参考 [聚焦超声纹影视频](https://www.youtube.com/watch?v=g2W3sAkTQg8)、[离散源模拟研究](https://pubmed.ncbi.nlm.nih.gov/27541793/) 和 [PhET 声波交互](https://www.compadre.org/Portal/items/detail.cfm?ID=4543)。借鉴 [McCall《Swell》](https://www.nevadaart.org/wp-content/uploads/2016/03/Anthony-McCall-text-panel-FINAL.pdf) 对暗场光束的处理，将声压幅值与微米刻度分开呈现。图形、交互均为原创离线实现。

同相弧阵用 65 个平行线源的柱面扩散近似，叠加 exp(ikr)/√r，波长为 18 逻辑像素。图示归一化幅值经非线性映射，源附近限幅，不能定量读数。题给声强独立用于局部平面行波估算。慢放尺以 22 逻辑像素表示 1 μm，时间为 0 至 2 μs，位移为 (40/π) cos(πt) μm，其中 t 的数值以 μs 计。

## §7.3 P07 · 没有能量损耗，振幅还会减小吗？

精简版第 51–53 页。参考 [MIT 海洋声学讲义](https://ocw.mit.edu/courses/2-068-computational-ocean-acoustics-13-853-spring-2003/85ab3ecae16bbb6b510fdd67818b0699_lect_1.pdf)、[波强教学视频](https://www.youtube.com/watch?v=KzYDKtWWBeo)、[平方反比探究](https://sites.google.com/a/kirbyx.com/waveadd/)，用同一距离比同步比较三种波。借鉴 [Ruth Asawa 的金属线雕塑](https://ruthasawa.com/art/sculpture/) 通过前后层次显现内部空间的处理，以虚实轮廓区分参考面与当前面。图形均为原创离线绘制。

对各自的波束取平均功率守恒。若 q=r₂/r₁，三列的面积比分别为 q 的 0、1、2 次幂，强度比取倒数，振幅比再开方。柱面波按固定轴长的圆柱侧面比较，球面波取各向同性点源。柱面和球面均取远场，位移振幅以局部平面行波关系估计。

## §7.3 P08 · 振幅减半，波强也减半吗？

精简版第 54–55 页。参考 [Penn State 声波吸收动画与交互曲线](https://www.acs.psu.edu/drussell/Demos/Absorption/Absorption.html)、[TU Delft 声学讲义](https://ocw.tudelft.nl/wp-content/uploads/Lecture_2_-_Fundamentals_on_acoustics.pdf)、[超声衰减与吸收视频](https://www.youtube.com/watch?v=ifFWnvkml7Q)。借鉴 [Berenice Abbott 水波摄影](https://www.clevelandart.org/art/2000.80) 中以明线勾勒波形的手法。独立编写曲线、移动探针和慢放，不嵌入原素材。

固定平行波束截面积、介质及频率，只计吸收。α=(ln 2) m⁻¹ 为振幅吸收系数，I/I₀=(A/A₀)²。波长 0.5 m，动画 3 秒走一个周期，仅作慢放示意。探针标出正包络；初始 x=1 m 时位移为零，振幅为初值的一半。

## §7.4 P01 · 下一刻的波面在哪里？

精简版第 57–58 页。参考 [水波槽单缝演示](https://www.youtube.com/watch?v=egRFqSKFmWQ)、[PhET 波的干涉](https://clixplatform.tiss.ac.in/phet/en/simulation/legacy/wave-interference.html)、[曼彻斯特大学的惠更斯包络作图](https://personalpages.manchester.ac.uk/staff/richard.baker/WebDemonstrations/Soundtransmission/Huygens.html) 和 [惠更斯波动论历史图版](https://commons.wikimedia.org/wiki/File%3AHuygens_Theorie_des_ondes_de_la_Lumi%C3%A8re.png)。取水波槽的俯视构图、可暂停的时间扫描和历史图版中相切的圆弧。所有图形均由本页代码独立绘制，无外部资源依赖。

第一步只示意窄孔极限下的波峰位置，入射和出射波峰共享 226 逻辑像素的波长及孔口相位，不把亮度解释为强度。后两步另取平面波阵面作图，R/λ=Δt/T，连续波阵面仅选六个可见样点，画面外补画子波。前向包络面与给定平面平行。

## §7.4 P02 · 子波一样大，新波面也一样吗？

精简版第 59 页。参考 [平面与球面波作图视频](https://www.youtube.com/watch?v=nicslu1TfuI)、[GeoGebra 子波作图](https://www.geogebra.org/m/QEcTJmfE)、[子波动画](https://secure.physicsanimations.org/physicsFolders/huygensWaveletsAtInterface/huygensWaveletsAtInterface.php)，借鉴 [杉本博司的数学模型摄影](https://www.phillipscollection.org/event/2015-02-06-hiroshi-sugimoto-conceptual-forms-and-mathematical-models) 对曲线轮廓的用光。原创离线绘制，取样疏密可切换。

两图共用时间和空间比例，取初始球半径 R₀=λ=100 逻辑像素。沿各点的外法线前进 uΔt 得到切点。球面截线取 16 或 32 个点，直线按相同弧长间隔采样，包络按连续波面绘制。

## §7.4 P03 · 挡板背后的水面会动吗？

精简版第 60–62 页。参考 [水波槽单缝与双缝实验](https://www.youtube.com/watch?v=egRFqSKFmWQ) 的俯视观察、[Falstad 水波模拟](https://www.falstad.com/ripple/) 的交互思路与 [Berenice Abbott 的波纹摄影](https://www.moma.org/collection/works/45257) 的明暗组织。独立编写计算和绘图代码，未嵌入第三方素材。

均匀单缝的角谱模型。以 λ=64 逻辑像素、横向周期 64λ 对矩形孔径作余弦展开，取 0–128 阶。各分量沿传播方向以对应纵向波数推进或指数衰减。理想化边界，不含反射，近缝处有截断误差。亮度是位移的统一非线性映射。观察点位于缝中心右方 8.75λ、上方 3λ，在全部八档缝宽下均位于几何阴影区。竖标为该点的位移读数，不能当作水质点在俯视平面中的轨迹。

## §7.4 P04 · 波遇到两种介质的分界面，会往哪里走？

精简版第 63 页。参考 [哈佛水波槽演示](https://sciencedemonstrations.fas.harvard.edu/presentations/ripple-tank-wave-phenomena)、[水波折射视频](https://www.youtube.com/watch?v=7wfEczDapHA)、[威斯康星大学的惠更斯演示](https://badger.physics.wisc.edu/javade/huygens.htm) 和 [Falstad 波动模拟](https://www.falstad.com/ripple/)。构图参考 [Josef Albers 的结构星座](https://www.museothyssen.org/en/collection/artists/albers-josef/structural-constellation-alpha) 中直线方向与空间层次的关系。自行绘制，未复制第三方图像、代码或视频。

入射角 40°，波速比 0.50 至 1.20。入射、反射、折射波相位标记共享 2.4 秒的演示周期。图上波长分别为 68、68、68×波速比（逻辑像素）。按界面切向波数相等确定折射方向，各波面在界面有相同的交点间距。颜色区分传播分量，不表示能流、振幅或相移。

## §7.4 P05 · 为什么反射角等于入射角？

精简版第 64 页。参考 [Walter Fendt 惠更斯作图](https://www.walter-fendt.de/html5/phen/refractionhuygens_en.htm)、[水波反射视频](https://www.youtube.com/watch?v=HFckyHq594I)、[Falstad 水波槽](https://www.falstad.com/ripple/) 及 [普林斯顿大学收藏的 Byrne 彩色几何书](https://www.princeton.edu/~graphicarts/2008/05/euclid_in_color.html)。借鉴分时观察和用色彩对应图形与公式的方式。全部图形和动画由本页离线生成。

图取入射角 32°，AC 长 L。时间以 Δt 归一化。在 AC 上距 A 为 fL 的点从时刻 f 开始发出子波，时刻 t 的半径为 (t−f)L sin i。取八个点示意连续波源。末态以 R=BC 作圆，利用直角三角形的投影关系从 C 求切点 D，其水平坐标相对 A 为 R²/L。证明仅用同速、等时和公切线性质。

## §7.4 P06 · 波速改变，波面怎样转向？

精简版第 65 页。参考 [多伦多大学的水波槽实验](https://ugdemos.physics.utoronto.ca/db/demos/ripple-tank)、[水波折射视频](https://www.youtube.com/watch?v=oyRNy9901zo)、[GeoGebra 折射定律交互](https://www.geogebra.org/m/bvDMrzlR) 及 [史密森学会所藏惠更斯《光论》](https://library.si.edu/digital-library/book/traiteydelalumi00huyg)。以简洁的圆弧与切线构图，用双色区分两种介质内的路程。原生离线绘制，不嵌入外部媒体。

本页依讲义以 AB 为界面上的公共斜边。入射角 32°，AB=L，CB=L sin i。界面上离 A 为 fL 的点在 fΔt 开始发出子波。末态子波半径为 (1−f)R，其中 R=(u₂/u₁)CB。用 AD 在 AB 上的投影 R²/L 得到切点 D，从坐标读出折射角，不预设折射定律。三个预设都满足 R<L。

## §7.5 P01 · 弦拉直的那一刻，波消失了吗？

精简版第 66–67 页。参考 [Vernier 弹簧脉冲视频实验](https://www.vernier.com/experiment/pva-20_superposition-of-slinky-waves/)、[弹簧实拍](https://www.youtube.com/watch?v=N5MltLd05MI)、[oPhysics 波的叠加](https://ophysics.com/w2.html)、[GeoGebra 脉冲叠加练习](https://www.geogebra.org/m/cFsu3STh) 及 [Berenice Abbott 波纹摄影](https://www.moma.org/collection/works/45257)。用预测、定格和重演组织观察。原创离线动画，不嵌入外部素材。

取紧支撑脉冲 F(x)=H cos²(πx/2W)，在 |x|≥W 时取零。以重合瞬间为时间原点，弦形为 F(x−ut)−F(x+ut)。此时位移处处为零，横向速度为 −2uF′(x)，在 ±W/2 处大小相等、方向相反。白线是合位移，彩色细线为分位移的等比例轮廓，非运动轨迹。纵向显示放大。

## §7.5 P02 · 水波在传播，为什么有些地方始终不动？

精简版第 68–70 页。参考 [双点源水波槽视频](https://www.youtube.com/watch?v=UMkAXvWIRY4)、[PhET 干涉模拟介绍](https://psrc.aapt.org/items/detail.cfm?ID=4545)、[The Physics Classroom 条纹互动实验](https://www.physicsclassroom.com/Physics-Interactives/Light-and-Color/Interference-Patterns) 和 [Rijksmuseum 馆藏 Rippling Water](https://www.rijksmuseum.nl/en/collection/object/Rippling-Water--92b6175a69641cc461fc2cdd3871b5f1)。吸收俯视观察、定点记录与明暗层次的处理，全部图像由本页独立计算，无第三方媒体依赖。

取波源间距 3λ，忽略振幅衰减。计算两列等振幅波的归一化复振幅，青色图显示随时间转动的实部，金色图显示模。P 取中垂线上的点，Q 由焦点为两波源、实轴长为 λ/2 的双曲线精确定位。两测点的合振幅随源相位差从 0 切换到 π 而互换。比较两种稳态，不模拟切换瞬态。

## §7.5 P03 · 波源同相，到达 P 点还同相吗？

精简版第 71–72 页。参考 [蒙大拿州立大学双扬声器实验](https://physics.montana.edu/demonstrations/video/3_oscillationsandwaves/demos/twospeakerinterference.html)、[声波波程差实验视频](https://www.youtube.com/watch?v=4Sa2vnUcce8)、[PhET 波程差探究](https://phet.colorado.edu/af/activities/7844) 和 [Berenice Abbott 波纹摄影](https://www.moma.org/collection/works/45314)。以移动观察点和波峰弧线呈现路程，图形与动画全部本地计算，不嵌入外部素材。

两源相距 2λ，r₁=3λ，r₂ 在 3λ 与 3.5λ 之间。用两圆的交点定位 P，源相位差选 0 或 π。相位差按第二列减第一列，波程差按讲义取 δ=r₁−r₂。右图为等振幅示例，比较不同观察位置和波源初相下的稳态。

## §7.5 P04 · 两列波反相，就能完全抵消吗？

精简版第 72–73 页。参考 [The Physics Classroom 的 Wave Addition](https://www.physicsclassroom.com/Physics-Interactives/Waves-and-Sound/Wave-Addition)、[相量叠加动画](https://www.youtube.com/watch?v=2cfSsm1P6Uk)、[Khan Academy 波的干涉](https://www.youtube.com/watch?v=lpee2Qddqjo) 与 [Naum Gabo 的空间线构成](https://chazen.wisc.edu/collection/21692/linear-construction-in-space-number-2/)。把可调相位与分振幅比较结合，用一组细线呈现各个相位差下可能的合相量。全部本地绘制，无外部媒体依赖。

固定第一相量，第二相量的终点沿半圆移动。图上读数直接由合相量长度归一化得到。共线附近将箭头平移分开显示。波程判据仅用于同相源，反相抵消还要求两分振幅相等。

## §7.5 P05 · 最强处的强度为什么是单列波的四倍？

精简版第 74 页。参考 [OpenStax 波的强度](https://openstax.org/books/college-physics-ap-courses/pages/16-11-energy-in-waves-intensity)、[PhET 干涉模拟](https://psrc.aapt.org/items/detail.cfm?ID=4545)、[双源水波演示视频](https://www.youtube.com/watch?v=UMkAXvWIRY4) 和 [杉本博司《Colors of Shadow》](https://fraenkelgallery.com/exhibitions/hiroshi-sugimoto-colors-of-shadow)。采用探针联动观察条纹和强度曲线，借鉴明暗渐变的构图，本地计算全部图形，无外部媒体依赖。

同相等强平面波对称小角度交叉，观察面上波程差线性变化。横轴为波程差与波长之比，上方为强度示意，曲线、探针、增减区域均由同一强度函数计算。末步比较一个条纹周期内的空间平均与单点读数。

## §7.5 P06 · 两个反相波源之间，哪些点始终静止？

精简版第 76–78 页。参考 [Dan Russell 的波叠加动画](https://www.acs.psu.edu/drussell/Demos/superposition/superposition.html)、[Playful Physics 叠加与驻波实验](https://playfulphysics.com/oscillations-waves/superposition-standing-waves)、[贝尔实验室波动机视频](https://www.youtube.com/watch?v=woA-inH3L_k) 和 [Barbara Hepworth 的《Wave》](https://www.nationalgalleries.org/art-and-artists/57366/wave)。沿同一标尺对照两列反向行波与合位移，以线构成表现不同时刻的快照，全部本地计算。

采用一维无衰减模型，A 源初相比 B 源落后 π。五个静止点与每隔半个周期出现的全线过零分别用固定标记和慢放停帧验证。横轴单位为米，位移按示意比例放大。

## §7.6 P01 · 两列波都在走，为什么波节不动？

精简版第 79–81 页。参考 [爱荷华州立大学电机驱动弦实验](https://learning.physics.iastate.edu/standing-waves-driven-motor)、[驻波演示录像](https://www.youtube.com/watch?v=-gr7KmTOrx0)、[PhET 弦波模拟](https://psrc.aapt.org/items/detail.cfm?ID=3576) 和 [Anthony McCall 光线装置](https://www.modernamuseet.se/en/stockholm/exhibitions/moderna-museet-now-anthony-mccall/more-about-anthony-mccall/)。借鉴光线勾画空间的方式，把一个周期的合波轮廓叠放在同一坐标系中。图形均为本地计算，不依赖外部媒体。

两列行波纵向标度一致，横轴覆盖两个波长。切换波节、波腹时保持时间不变，直接比较同一位置上的两个分位移和合位移。波节处始终相消，波腹过平衡位置时速率最大。

## §7.6 P02 · 一根弦能以哪些频率振动？

精简版第 80、82 页。参考 [得州大学梅尔德弦振动演示](https://lecturedemos.ph.utexas.edu/demo/125)、[梅尔德实验录像](https://www.youtube.com/watch?v=Zk5_en0qgOU)、[两端固定的弦模拟](https://www.compadre.org/Precollege/items/detail.cfm?ID=4882) 和 [Berenice Abbott 的波动摄影](https://www.moma.org/collection/works/45285)。使用同一标尺并排比较独立模式，细线表示多次曝光效果。弦形由本地解析式实时绘制，不嵌入外部媒体。

假设两端固定，理想均匀弦在小振幅下自由振动。用基频周期作时间单位，比较不同阶数的波腹数和振动次数。三行不是一根弦同时处于三种单一模式。各阶振幅相同仅为便于比较。

## §7.6 P03 · 为什么第二阶的频率是基频的三倍？

精简版第 83 页。参考 [MIT 波动教材](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/ef731c1b91d77a6db003f6c27e300d25_MIT8_03SCF16_Textbook.pdf#page=134)、[固定端与自由端推导录像](https://www.youtube.com/watch?v=IuHByTlOHiE)、[PhET 弦波模拟](https://www.compadre.org/Informal/items/detail.cfm?ID=3576) 和 [Calder《Four Directions》](https://www.metmuseum.org/art/collection/search/490231)。以细杆、轻环和弦线的运动呈现约束，标尺标出每个四分之一波长。图形本地计算，无外部媒体依赖。

理想轻环沿光滑竖杆运动，忽略重力及弦的弯曲刚度。左端位移为零，右端斜率为零。时间以本页第一阶周期为单位，阶数切换保留时刻，比较独立模式。

## §7.6 P04 · 驻波方程里，负号表示什么？

精简版第 85–87 页。参考 [oPhysics 交互演示](https://www.ophysics.com/w7.html)、[驻波实验](https://activities.zornscience.org/standing-waves-lab/)、[驻波视频](https://www.youtube.com/watch?v=DUPLRe5PHvE) 和 [Ben Laposky 示波器艺术](https://digitalartmuseum.org/laposky/index.html)。借鉴示波器的发光轨迹，用两个同步光点对照空间波形与单点振动。曲线由本地解析式计算，无外部媒体依赖。

把原点选在波腹，位置与时间分别用波长和周期归一化。区分带符号的空间系数与振幅的大小，波节处不指定振动相位。

## §7.6 P05 · 振幅不同的两个点，能同相振动吗？

精简版第 86–87 页。参考 [Walter Fendt 驻波动画](https://www.walter-fendt.de/html5/phen/standingwavereflection_en.htm)、[圣玛丽大学频闪实验](https://demos.smu.ca/demos/waves/98-standing-waves-and-the-strobe-effect)、[弦驻波实验视频](https://www.youtube.com/watch?v=Zk5_en0qgOU) 和 [Bridget Riley《Elysium》](https://www.metmuseum.org/art/collection/search/679069)。以竖线长度标记振动范围，用两种颜色区分空间系数的正负。图形由本地解析式绘制，不依赖外部媒体。

原点取在波腹，P 固定在 −λ/2，Q 可跨过两个内部波节。位移、振幅、相位比较共用一个空间系数；波节处振幅为零，振动相位无定义。

## §7.6 P06 · 弦拉直的一刻，能量在哪里？

精简版第 88–89 页。参考 [UMD 驻波模拟](https://www.physics.umd.edu/perg/software/stwave.html)、[弦的驻波演示视频](https://www.youtube.com/watch?v=a5FeXj1BRyE)、[PhET 弦上的波](https://phet.colorado.edu/en/simulations/wave-on-a-string) 的暂停观察与时间控制。借鉴 [James Turrell《Breathing Light》](https://collections.lacma.org/object/163757) 的渐变光场，用冷暖色分辨两种能量，定量读数看厚度。原创 Canvas 离线绘制，无第三方媒体依赖。

理想均匀弦，小斜率近似，沿用 P05 的波腹原点。按 2μA²ω² 归一化，弹性势能密度为 sin²(kx)cos²(ωt)，动能密度为 cos²(kx)sin²(ωt)。相邻波节和波腹之间的箭头只表示瞬时功率 −F y_x y_t 的方向。比较 T/8 和 3T/8 时相同的能量分布与相反的能流方向。

## §7.6 P07 · 反射波反相，接点就一定不动吗？

精简版第 90–92 页。参考 [Daniel Russell 的边界反射动画](https://www.acs.psu.edu/drussell/demos/reflect/reflect.html)、[弹簧反射与透射演示](https://www.youtube.com/watch?v=ocLGb28_8UQ)、[阻抗交互模拟](https://phys.libretexts.org/Courses/Joliet_Junior_College/Physics_110_-_by_Conceptual_Objective/17%3A_Conceptual_Objective_17/17.05%3A_Impedance_Simulation) 与 [Ben Laposky 的示波器艺术](https://digitalartmuseum.org/laposky/index.html)。以同一条垂线对齐各分量和接点位移，使用原创离线解析动画。

张力相同，Z=μu，k₂/k₁=Z₂/Z₁。对比固定端及阻抗比 3、1/3、1。位移反射系数 r=(Z₁−Z₂)/(Z₁+Z₂)，透射位移系数为 1+r；有限正阻抗下功率比满足 r²+(Z₂/Z₁)(1+r)²=1。相位比较限于接点，反相并不保证完全抵消。

## §7.6 P08 · 右端相位超前，波节往哪边移？

精简版第 93–95 页。参考 [Walter Fendt 驻波分解动画](https://www.walter-fendt.de/html5/phen/standingwavereflection_en.htm)、[Wolfram 横向驻波交互演示](https://demonstrations.wolfram.com/TransverseStandingWaves/)、[声驻波悬浮视频](https://www.youtube.com/watch?v=XpNbyfxxkWE) 与 [MoMA《The Machine》中的 Gabo 动态构成](https://assets.moma.org/documents/moma_catalogue_2776_300292931.pdf#page=108)。用同一周期的弦形叠出振动范围，跟踪一个位移波节；没有把声压波节直接当作弦的位移波节。全部图形由本地解析式绘制。

取绳中点为原点，右端波源超前 φ。左右波分别经历 ℓ/2+x 与 ℓ/2−x 的路程。上图按行波相加，下图公式用和差化积。图示 ℓ=2λ，金点 x=λ/4−φ/(2k)。滑块比较不同恒定初相差的稳态，忽略反射和调相过渡。

## §7.6 P09 · 反射时相差 π，回到原点还反相吗？

精简版第 97–99 页，选用反射面不在原点的题目。参考 [Walter Fendt 驻波动画](https://www.walter-fendt.de/html5/phen/standingwavereflection_en.htm)、[固定端弦实验视频](https://www.youtube.com/watch?v=bjSEf5NNwVQ)、[FRD 弦驻波交互模型](https://frdsimulations.com/sim/wave/standing-waves) 和 [古根海姆美术馆藏康定斯基《几个圆》](https://www.guggenheim.org/artwork/1992)。以圆盘展示相位关系，分色线条、观察点和水平投影同步。原创离线绘制。

理想固定端 x_P=3λ/4。以入射波初相 11π/6 为起点，在 P 得 π/3，反射后 4π/3，反向传播到原点再减 3π/2，得到 −π/6。相位圆用小夹角表示相差，逆时针为正。图只截取原点至固定端；原点并非第二个边界。

## §7.7 P01 · 同一声警笛，前后听到的音调一样吗？

教学顺序参照本节引入与介质参考系。参考 [Penn State 的波面动画](https://www.acs.psu.edu/drussell/Demos/doppler/doppler.html)、[UNSW Physclips 听觉演示](https://www.animations.physics.unsw.edu.au/jw/doppler.htm)、[移动点源交互模型](https://psrc.aapt.org/psrc/items/detail.cfm?ID=6362) 和 [多普勒演示视频](https://www.youtube.com/watch?v=VYVWhBCwipE)。参考 [MoMA 馆藏 Müller-Brockmann 的 Musica Viva](https://www.moma.org/collection/works/4885/) 中几何构图与节奏的组织方式。原创 Canvas 波面与车辆图标，Web Audio 按点击生成短正弦测试音，无外部资源请求。

静止空气、共线静止接收者、亚声速匀速点源。以源周期 T 和 uT 为时间、长度单位。第 j 个波峰圆心是声源在 jT 时的位置，半径为 u(t−jT)。动画慢放，声源原音 600 Hz，前后方接收频率分别为 600/(1−v/u) 与 600/(1+v/u) Hz。车速滑块切换不同匀速情形。忽略救护车警笛自身的调制和强度差。

## §7.7 P02 · 波长没变，为什么听到的音调变了？

精简版第 101–104 页。参考 [Khan Academy 移动观察者推导](https://www.youtube.com/watch?v=2TTu0TvB6N0)、[波面交互模拟](https://fractarium.net/en/labs/doppler-wavefront-observatory/)、[多普勒演示视频](https://www.youtube.com/watch?v=SqGtp6RQy_8) 和 [Karl Gerstner 的网格设计](https://openlab.citytech.cuny.edu/langecomd3504fa2020-monday/files/2018/10/Gerstner_DesigningProgrammes.pdf#page=5)。原创离线动画，空间波面与两条时间记录共享同一时钟。金色记录听者，青色记录固定点。

初始距离 6λ，朝向声源为正。令 b=v_R/u，在 t/T=τ 时听者距离为 (6−bτ)λ。记录区间 (0,t] 内的到达次数为 floor((1+b)τ)，相邻两次间隔 T/(1+b)。改变速度后重算整个匀速实验。

### §7.7 P03 · 观察者静止，波源运动

- 项目《精简版 第七章 机械波》105–106 页与 [OpenStax 17.7](https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect) 用于核对介质参考系和速度正方向。沿声源到静止听者的直线取正，声源匀速且速率小于声速。
- [Ealing 水波槽演示](https://www.youtube.com/watch?v=v-QBLWJZ-_M)、[明尼苏达大学演示目录](https://spademos.umn.edu/3B40.60) 与 [Doppler 模拟](https://frdsimulations.com/sim/wave/doppler) 启发逐帧比较。保留两个发射位置，拖动速度时按新速度重算整个过程。
- [Frank Stella, Protractor II](https://www.nga.gov/artworks/174080-protractor-ii) 启发双色圆弧与负空间。全部图形由本页代码生成，未嵌入外部媒体。

### §7.7 P04 · 波源与听者同时运动

- 项目精简讲义第 107 页、[OpenStax 17.7](https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect) 用于核对两步频率变换。沿直线各自朝向对方为正。
- 参考 [e-Doppler Effect 2](https://www2.biglobe.ne.jp/norimari/physicsjs/edoppler2.html) 的运动参数、[Khan Academy 视频](https://www.youtube.com/watch?v=2TTu0TvB6N0) 的听者视角和 [NSTA Dopplerball](https://www.nsta.org/resources/dopplerball) 的游戏教学思路，设计调速还原原音的课堂挑战。
- [Bridget Riley《Current》](https://www.moma.org/collection/works/79998) 启发线束的疏密变化。三条时间记录的中心线是归一化简谐振动，旁线仅为纹理。图形和单频试听由代码生成，无外部媒体依赖。

### §7.7 P05 · 同一声喇叭

《习题-上册》第七章第 6 题，两问数据照录。精简讲义第 108 页列出的 29、31 与本习题册编号不同，不作对应。最后一步保留接近速率，改变两车各自相对空气的速度，用作反例。

参考 [OpenStax 声波频移](https://openstax.org/books/physics/pages/14-3-doppler-effect)、[NetLogo Doppler](https://ccl.northwestern.edu/netlogo/models/Doppler) 和 [鸣笛演示](https://www.youtube.com/watch?v=P8wx2ckyENk) 设计先预测再分位置试听。取意于 [Hopper《Gas》](https://www.moma.org/collection/works/80000) 的暮色与局部暖光、[美国国家公园海报](https://www.visitthecapitol.gov/artifact/national-parks-preserve-wild-life-poster-ca-1939) 的分层色块。原创 SVG，三段短弧仅标示鸣笛，不作波长测量。按钮触发 Web Audio 实时生成正弦音，无外部媒体。

### §7.7 P06 · 单站雷达测得什么速度

精简讲义第 109–110 页。参考 [美国国家气象局径向速度图示](https://www.weather.gov/media/tbw/workouts/2022jan25_ww_radarSatellite.pdf#page=21)、[测速雷达演示](https://www.youtube.com/watch?v=DAwW7_nYG0c)、[VideoPhysics 模拟实验](https://videophysics.com/simulators) 与 [双站几何的频移表达式](https://etheses.bham.ac.uk/id/eprint/7831/1/Daniel17PhD.pdf#page=42) 的收发同址特例。以汽车为原点，朝向雷达为正，视线方向的投影即距离减小率。仅比较回波与发射频率的高低，不计车轮微多普勒或设备角度补偿。

参考 [MoMA 康定斯基《Orange》教学图录](https://www.moma.org/momaorg/shared/pdfs/moma_learning/docs/MAI4_3.pdf#page=1) 的扇面、直线与圆弧关系。原创 Canvas 角度盘，角度可直接拖动或用滑块微调。无外部媒体依赖。

### §7.7 P07 · 超声血流测速

精简讲义第 111 页。参考 [NCBI 的双工超声原理](https://www.ncbi.nlm.nih.gov/books/NBK459266/)、[ASE 多普勒定量原理](https://anesthesia.bidmc.harvard.edu/ADEL/documents/echo/ASE%20Recommendations%20for%20Quantification%20of%20Doppler%20Echo%202001.pdf)、[夹角演示视频](https://www.youtube.com/watch?v=mKZx3IPZgpM) 与 [交互模拟](https://www.mysimulator.uk/medtech/medical-imaging-science-visualization/)。固定声束与血管轴夹角，正反向对比。示例数值用于演示一阶近似，非临床数据。

参考 [NIGMS 红细胞扫描电镜图](https://www.nigms.nih.gov/image-gallery/1101) 的中央凹陷和 [David Goodsell《Blood》](https://pdb101.west.k8s.rcsb.org/sci-art/goodsell-gallery/blood) 的剖面构图。原创放大示意图，细胞尺寸、间距与声路不按比例。试听为回波与发射波的差频绝对值合成纯音，无外部媒体。

### §7.7 P08 · 超声反射测速

保留精简讲义第 112–113 页的 100 MHz、110 MHz 和 330 m/s。对照 [Khan Academy 运动物体反射](https://www.youtube.com/watch?v=i4ZiV6NIs98) 与 [移动墙面讲解](https://www.youtube.com/watch?v=l77-3Qv5X1o)，分别突出移动接收者和移动声源。参照 [TI 空气超声测距资料](https://www.ti.com/jp/lit/ug/jaju747/jaju747.pdf#page=6) 区分理想化例题与实际空气衰减条件。

借鉴 [Tekscope 1974 年第 6 卷第 4 期](https://w140.com/tekwiki/images/5/53/Tekscope_1974_V6_N4.pdf) 的示波器分格与余辉。波形、车身和探头均由本页代码绘制，记录按相同起始相位比较周期数，不推断传播时间。滑块允许改变回波，用精确的经典声学公式反演速度。

### §7.7 P09　恒星光谱与红移

- 《精简版 第七章 机械波》第 109、114 页。按讲义以接近为正。[MIT 纵向频移](https://courses.media.mit.edu/2022spring/mas836/lectures/Class12-RadarAndCoherent.pdf#page=27)与 [NASA 宇宙学红移](https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-beyond-temperature-and-composition/)用于区分局部相对运动与宇宙膨胀。
- [SDSS DR7 谱线表](https://classic.sdss.org/dr7/algorithms/linestable.php)的氢线真空波长由 Å 换算为 nm，Hδ、Hγ、Hβ、Hα 分别取 410.289、434.168、486.268、656.461。仅模拟中心位置，线宽、颜色和速度幅度为课堂示意。
- 参照[德国博物馆夫琅禾费光谱图](https://www.deutsches-museum.de/en/museum-island/exhibitions/classical-optics/tracing-fraunhofer/enigmas)的暗线标注、[NASA 频移动画](https://imagine.gsfc.nasa.gov/descriptions/blackhole_blobs.html)的运动对照及[红移交互实验](https://www.azrscorp.com/quickfix/simulations/hubbles-law-redshift-lab/)的谱线比对。双谱带、连线与滑块均为本页原创，无外部媒体依赖。

### §7.7 P10　拓展 · 马赫锥与音爆

精简讲义第 114 页之后的选讲。回到 §7.7 P03 的移动波源，用 [NASA Glenn 马赫角几何](https://www.grc.nasa.gov/www/k-12/airplane/machang.html)核对半顶角，用 [NASA T-38 纹影照片](https://www.nasa.gov/image-article/seeing-an-x-planes-sonic-boom/)对照真实激波。课堂图采用均匀介质中的点源和弱扰动近似。

参考 [Purdue 马赫锥交互实验](https://engineering.purdue.edu/~wassgren/applet/java/machcone/index.html)的变速控制和[声障与激波动画](https://www.youtube.com/watch?v=Uw8zIOjzJbo)的速度分段。借鉴[巴拉《抽象的速度与声音》](https://www.guggenheim-venice.it/en/art/works/abstract-speed-sound/)中曲线交叠的节奏。波面、包络和到达时刻均由本页代码计算，未嵌入第三方媒体。

### §7.7 P11　机械波章末回顾

回扣章首页的弦上质点，依次回看 §§7.1–7.2 的相位传播、§7.3 的能流、§7.4 的衍射、§§7.5–7.6 的叠加和驻波、§7.7 的接收频率。每幅图均可暂停与拖动，时长为两个源周期，图间尺度独立。

- [PhET 弦波教学指南](https://clixplatform.tiss.ac.in/phet/files/teachers-guide/wave-on-a-string-html-guide_en.pdf)的暂停比较和[驻波互动实验](https://frdsimulations.com/sim/wave/standing-waves)的寻波节任务，分别用于追踪单点、区分行波和驻波。
- 参考 [MIT 波纹槽演示](https://www.youtube.com/watch?v=egRFqSKFmWQ)的俯视构图和 [UNSW Physclips](https://animations.physics.unsw.edu.au/jw/doppler.htm)对相对运动的分析，末步选静止声源、移动听者，直接数相遇次数。
- 借鉴[杉本博司《海景》](https://www.singaporeartmuseum.sg/art-events/exhibitions/hiroshi-sugimoto)以水平线分割画面的方式，用同一条中轴比较不同物理过程。波形与轨迹均为本页实时绘制，未嵌入第三方媒体。
