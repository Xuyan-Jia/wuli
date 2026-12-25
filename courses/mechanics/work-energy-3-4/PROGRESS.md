# §3.4 势能　机械能守恒定律

## P01 水落四米

对应原课件第 32–33 页。以潭面作为固定高度坐标原点，零势能面的高度 h₀ 可以另选。把一小团水按质点处理，只讨论近地面重力做的功，不从落差断言水的末速度。重力势能属于水与地球组成的系统。

1. 复用 §3.2 的路径无关性。先求 1 kg 水从 6 m 到 2 m 时的重力功。若水走弯路，重力功不变。
2. 选择 B 所在平面作势能零面，A、B 的重力势能分别为 40 J 和 0 J。此时 B 的高度坐标仍为 2 m。
3. 改选潭面为零面。从 A 经 B 到 O 串联两段功，保守力做功按初值减末值，势能变化按末值减初值。负号来自这两个顺序。
4. 由重力从 h 到 h₀ 做的功得到势能 mg(h−h₀)。先问学生 B 处势能能否为负，再进入交互。
5. 建议把滑杆依次放在 2、4、6、7 m。最后两处势能都为负，重力仍做正功。每次比较始末状态都要用同一零点。零势能不等于重力为零。

后续内容可接弹性势能、万有引力势能与机械能守恒。原入口的碰钉摆留到讨论机械能守恒条件时使用。

参考 [MIT 参考状态视频](https://www.youtube.com/watch?v=0EMIK-6LUE4)、[PhET 能量滑板公园](https://phet.colorado.edu/en/simulations/energy-skate-park) 和 [OpenStax 系统势能](https://www.theexpertta.com/book-files/OpenStaxUniversityPhysicsVol1/UP1_8.1.%20Potential%20Energy%20of%20a%20System_pg360-367.pdf#page=2)。固定两个位置，只移动参考面，避免把选取零点误解为物体运动。参考北斋瀑布版画的水线和 [WPA 国家公园海报](https://exhibits.usu.edu/items/show/18819) 的远近色块，原创矢量绘制，无外部媒体依赖。

## P02 拉伸与压缩

对应原课件第 34 页。承接 §3.2 的弹力功和上一页的势能定义。仅在胡克定律成立的范围内讨论。左端固定，右端沿轴运动，x = ℓ − ℓ₀ 是带符号的形变量。势能零点在原长处，劲度系数 200 N/m。图中横轴用厘米，计算时换成米。

1. 同一根弹簧的三种状态。先比较弹力的方向，再预测两端形变量为 ±10 cm 时的势能。
2. 由形变量 x 回到 0。图中从右向左读，拉伸侧的力为负，位移也为负，弹力做正功。三角形的底为 0.10 m，高为 20 N。若反向拉伸，弹力做功为 −1 J。
3. 沿滑杆依次取 −10、0、+10、+20 cm。弹簧右端和势能曲线上的点共用一套横坐标。提醒学生，曲线纵坐标是能量，不是滑块的竖直位置。原长处势能最小，形变量大小加倍时势能变为四倍。
4. 比较同样长的两段。弹力大小随拉伸量线性增加，两段对位移的平均力大小为 10 N 和 30 N。弹性势能分别增加 1 J 和 3 J。一般式还适用于跨过原长的过程。追问从 −10 cm 到 +10 cm，弹力总功为零是否意味着每一段都不做功。

[MIT 弹性势能视频](https://www.youtube.com/watch?v=_7JPHNCT1Qo)、[PhET 胡克定律活动](https://phet.colorado.edu/en/activities/6022) 与[中文弹簧势能演示](https://www.youtube.com/watch?v=Cc9jlWoayqA) 启发了力图和势能图的切换。参考 [Naum Gabo 的线构成雕塑](https://chazen.wisc.edu/collection/21692/linear-construction-in-space-number-2/) 的空间层次，分别绘制铜色簧圈的前后两面。图形和交互为本节原创，无外部媒体依赖。

## P03 万有引力势能

对应原课件第 35–36 页。只讨论地表及其外部，地球球对称，忽略自转和其他天体，近似固定地心。探测器视为质点，白点表示位置，图标放大。首图是指定路径示意，不表示只受引力的自由轨道。后图只选择位置，不模拟时间演化。

1. 先预测：从 A 到 B，地心距增大，引力大小和引力势能会一起减小吗？势能属于地球与探测器组成的系统。
2. 引力沿径向向内，弯路上也只有有符号的径向位移 dr 参与做功。沿弧线运动时，dr 不能换成路程元。积分结果只含始末地心距。
3. 取无穷远为零点。对 −GMm/s² 从 r 积到无穷远，原函数为 GMm/s。负号来自向外移动时引力做负功。改变参考点会整体平移势能曲线，不改变势能差。
4. 用地球半径 R 和正量 E₀ = GMm/R 作单位。探测器与图上标记共用地心距横坐标。依次看 R、2R、5R，引力大小为地表的 100%、25%、4%，势能为 −E₀、−0.5E₀、−0.2E₀。图只画到 5R，不把有限距离当作无穷远。
5. 联结 P01。地表上方 h 处相对地表的势能差为 mgh/(1+h/R)。以精确值为分母，近似 mgh 的相对误差恰为 h/R。图中高度为半径的 1%，不是一般意义下地表实验的实际高度。

[Georgia Tech 引力势能](https://physicsbook.gatech.edu/Gravitational_Potential_Energy)、[MIT 近地势能视频](https://www.youtube.com/watch?v=ThZH56PUwNc) 和 [NASA 太阳系交互展示](https://www.nasa.gov/interactives/) 启发了尺度切换与位置联动。参考 [NASA/JPL Grand Tour 海报](https://science.nasa.gov/wp-content/uploads/2023/09/grand_tour.pdf) 的色彩与空间构图。星空、地球、探测器和函数图均为原创矢量图，不依赖外部媒体。

## P04 等势面

对应原课件第 37 页。沿用 P03 的地球模型和无穷远零点。比较同一探测器在不同位置与地球组成的系统的势能。

1. 近地匀强场中，A、B 同高。让学生指出竖直的重力与水平位移垂直。
2. 对照球壳看“向下”如何随地点改变。地球外部，固定 r 就固定了势能。网格仅用于显示曲面。
3. 切到经过地心 O 的截面，R 为地球半径。拖动角度，观察引力始终垂直于切线。箭头表示方向，切向位移放大示意。推广到光滑等势面上保守力非零的点，力沿法线方向。
4. 翻步前追问，若只知道两端等势，能否断言每一段的功都为零？先看终点，再把滑块拉回 A 分段走。以 GMm/R 为单位，三段引力功为 −1/6、0、+1/6，累计值由 1/(r/R) − 1/2 给出，非零读数取三位小数。路径由外力控制，滑块表示路径进度，不代表时间。两条路径只比较引力的功。

参考 [PhET 等势线探测](https://clixplatform.tiss.ac.in/phet/en/simulation/charges-and-fields.html) 的位置联动、[引力势视频](https://www.youtube.com/watch?v=G9pjSUCPor0) 的径向分析、[科学博物馆浑仪](https://collection.sciencemuseumgroup.org.uk/objects/co56979/armillary-sphere) 的球环结构及 [莫霍利·纳吉](https://bauhauskooperation.de/en/the-centenary/projekte/das-eroeffnungsfestival/artists/laszlo-moholy-nagy) 的透明层次。图形与交互均为原创，离线运行。

## P05 势能曲线

对应原课件第 38–40 页。开场横向比较，后三步用一个系统连续读图。请先问学生，弹簧滑块真的走抛物线吗？

1. 三幅图各用独立比例，色块只突出曲线形状，面积不表示功。近地匀强场取 h=0 为零势能面，两质点的引力势能取无穷远为零，弹簧在原长处势能为零。图中只画有限范围。
2. 忽略摩擦和空气阻力，轻弹簧满足胡克定律。以原长时滑块的位置为原点，向右为正。选取足够的原长和弹性限度。机械能守恒作为已知条件。先读 x=1 m 时的势能 1 J，再由橙线读动能 3 J。上下图共用位置轴，拖动表示选点，不表示运动的时间过程。
3. 动能非负限制可达范围。两端速度为零，弹力却指向原点。反过来在原点，弹力为零，速率最大。迁移到竖直上抛，若只有重力做功，最高点满足 mgH=E。
4. 一维保守力等于势能对位置的负导数。对照左右两侧等高的两点，势能相同，弹力方向相反。读数看坐标单位，不能直接把画面角度当作力。推广到多维，各分量取势能对相应直角坐标的负偏导，即保守力是势能的负梯度。

参考 [MIT 读势能图视频](https://www.ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/25-2/)、[PhET 滑板能量读图活动](https://phet.colorado.edu/hu/activities/2937) 的位置与能量联动，以及 [Albers 色彩实验](https://yalebooks.yale.edu/book/9780300179354/interaction-of-color/) 的并置比较。几何图形、色块和交互为本页原创，无外部运行依赖。

## P06 保守力与势能的负梯度

对应原课件第 41–42 页。接 P05 的一维负斜率，回看 P04 的球面截线。图为过引力源的 xy 截面，取 z=0，右、上分别为 x、y 的正方向。M、m 是质点，图标放大，中心奇点不取值。位置由教师选择，不模拟轨道。

1. 只改变一个坐标，势能改变量和保守力做功互为相反数。沿三个直角坐标方向分别做这个实验，得到三个分量。图中观察点在第一象限，两个非零分量都为负。
2. 在势能可微且梯度非零处，梯度垂直于等势面，沿它的反方向走单位距离，局部势能下降最快。拖动方位角，让学生预判在正 y 轴上哪个分量为零。切向虚线与两色箭头正交。
3. 固定 M 在原点，取无穷远为零点。对 r 求导得到正的 GMm/r²，乘以 x/r 再取负号。轮换坐标即可得到另两项，三维结果并不限于图示截面。
4. 先让学生在八分之一和四分之一之间选择。向量式中还有一个长度为 r 的位置矢量。将初始距离 r₀ 加倍，箭长按同一比例缩至四分之一。环半径按 8r₀/n 绘制，n 取连续整数 4 到 32，故相邻环间的势能差相等。近处更密，势能对距离的变化率绝对值更大。不同步骤的箭长单独选尺。

教学参考 [MIT 梯度与等值线视频](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/resources/clip-definition-perpendicular-to-level-curves/)、[Math Insight 山地等高线交互](https://www.mathinsight.org/applet/gradient_directional_derivative_mountain_level_curves) 和 [PhET 场与等势线活动](https://phet.colorado.edu/km/activities/5368)。借鉴 [USGS 地形图](https://www.usgs.gov/faqs/what-a-topographic-map) 的等间隔取值方式和 [Josef Albers《Circle》](https://www.metmuseum.org/art/collection/search/373201) 的圆形构成。图形和交互均为原创，无外部媒体请求。

## P07 势阱中的质点

对应原课件第 43–45 页。用一道例题串联 P05、P06。势能在无穷远趋于零，质点仅受给定的保守力作用。图示横坐标截取 0.45 到 4.50 m，左端以外势能在 x 趋近 0⁺ 时趋于正无穷。蓝色纹样只标明曲线下侧，区域面积不表示能量。

1. 请学生从图上读出过零点和最低点。x=0.5 m 时势能为零。向右无限远处势能趋近 0，而总能量只有 −0.50 J，故不能逃逸。
2. 左侧力向右，右侧力向左。井底处合力为零，本题质点却以最大速率通过。若在井底静止释放，机械能才是 −1 J。
3. 先画水平线读图，再由动能为零求两个交点。注意勘误：原表 x=0.2 m 处应为 25−10=15 J，非 1.5 J。右端点 (2+√2) m 约为 3.41 m，非 3.14 m。图中的交点、下方区间与标签共用未舍入的根。
4. 从 −0.95 J 逐步抬到 −0.40 J，比较两端点。每一档对应不同的初始条件，单次运动中机械能守恒。令 u=x/(1 m)，则势能的焦耳数为 (1/u−1)²−1。两端分别取 1/(1±√(1+E/J))，区间宽度由两端精确值之差取近似值。

教学参考 [MIT 读势能图视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/25-2/)、[势能曲线模拟](https://valsamisphysics.com/study/simulations/potential-energy-curves.html) 和 [PhET 滑板能量活动](https://phet.colorado.edu/nn/activities/3489)。从 [歌川广重《Crane and Surf》](https://www.metmuseum.org/art/collection/search/36740) 的水纹与留白获得构图灵感。曲线、波纹与交互均为原创，离线运行。

## P08 系统的功能原理

对应原课件第 46–48 页。沿用 §3.3 的中文下标，外、内保、内非保分别对应原课件的 e、ic、id。用同一次牵引比较两个系统，避免把重力功和重力势能变化重复列入。

1. 黄色虚线只圈住雪橇。先让学生列出所有外力。只看雪橇时，滑动摩擦力和重力也都是外力，支持力垂直于位移。下方只列做功不为零的力。
2. 扩大到雪橇和地球（含雪坡），外部绞车经绳牵引。把雪坡看作固定，忽略地球反冲、绳质量和空气阻力，雪橇按质点处理。重力相互作用做功转为势能项；滑动摩擦力这一对内力做功之和为负。雪坡一侧的接触点不动，故此处摩擦内力功等于摩擦力对雪橇的功。不能把这一简化直接用于运动的传送带。
3. 在惯性系中从系统动能定理出发。由保守内力功等于势能增量的负值，移项得系统的功能原理。只有系统内部已计入势能的相互作用才可如此移项。外力功与非保守内力功的和可正、可负、可为零。
4. 取重力大小 20 N，坡角正弦 3/5。假设牵引能克服静摩擦，滑动后各力恒定，摩擦耗散全部留在系统内。拖动表示选取沿坡位移，不代表匀速运动。取 5 m，先遮住读数，问牵引功 90 J 中有多少成为动能。只看雪橇得 90−60−10=20 J。看系统得机械能增量 90−10=80 J，其中势能增加 60 J，动能增加 20 J，另有 10 J 转为内能。三条横条共用 90 J 满刻度，后两条相加为机械能增量。

参考 [MIT 功与动能示例](https://www.ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/resources/example-2b-work-done-equals-the-change-in-kinetic-energy/)、[PhET 读图活动](https://phet.colorado.edu/hu/activities/2937) 和 [Physics Classroom 能量条形图](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Work-Energy-and-Power/Energy-Bar-Charts/Lecture-Notes/LessonNotes.pdf)。构图借鉴 [广重的雪景版画](https://www.metmuseum.org/art/collection/search/56683) 及 [Herbert Bayer 的滑雪海报设计](https://www.cooperhewitt.org/event/herbert-bayer-behind-the-scenes-01-16-2020/)。山景、雪橇、图表与交互为原创，无在线媒体依赖。

## P09 圆弧滑道上的摩擦功

选原课件第 52–53 页。前页已经比较了上坡时的两种系统选法，故略过第 49–51 页汽车上坡的相似练习。保留这一题来讨论变力，最后改变假设读数，衔接机械能守恒。滑块视为质点，只做平动，固定滑道与地球视为一体，不计空气阻力和其他能量输入。

1. 从 A 静止下滑，落差等于半径 4 m，B 点速度水平向右。先问需要知道摩擦系数吗？不要用弧长代替高度差。
2. 只拖动观察位置，图示 25° 至 65° 的中段。速度 v 沿切线，摩擦力 f 反向，支持力 N 径向向内，重力 G 竖直向下。示意箭长不表示大小。即使动摩擦因数恒定，支持力也会随位置改变，不能直接用某一点的摩擦力乘全程弧长。
3. 系统为滑块、滑道和地球。地面固定，接触面上摩擦力对滑道做功为零，所以这一对摩擦力的总功就是摩擦力对滑块做的功。取 B 点势能为零，A、B 机械能分别为 78.4 J 与 36 J。以滑块为研究对象也得到 78.4 J + A_f = 36 J。负号表示机械能减少；若耗散全部留在系统，内能增加 42.4 J。
4. 默认给出 10 m/s 这一假设读数，请学生指出多出的 21.6 J 缺少来源。拖动至 8.9 和 8.8 m/s 比较，判据用未舍入的能量差。能量图的斜线区表示差额，正差额不解释为摩擦做正功。取光滑极限得到最高速率约 8.85 m/s。滑块从同一高度静止出发，假设各次都能到达 B；通过上限检验只是必要条件。

参考 [MIT 非保守力视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-7-kinetic-energy-and-work/22-4-non-conservative-forces/)、[PhET 滑板能量活动](https://phet.colorado.edu/nn/activities/7363) 及 [Physics Classroom 过山车实验](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Work-and-Energy/Roller-Coaster-Model/Roller-Coaster-Model-Exercise-1/CoasterEnergy.pdf)。铜色刻度和深色扇面借鉴 [科学博物馆象限仪](https://collection.sciencemuseumgroup.org.uk/objects/co56337/english-horary-quadrant-1623-1700-horary-quadrant-gunter) 的构造。图形及交互均为原创，无外部运行依赖。

## P10 机械能守恒定律

对应原课件第 54 页，结束 §3.4。将 P09 的固定滑道延长成半圆。图中发光点是只做平动的质点，忽略空气阻力，地球近似不动，g 取 9.8 m/s²。以最低点为零势能点，金色是势能，青色是动能，条形图的满刻度为 78.4 J。

1. 先问能否回到原来的高度。滑道光滑，支持力瞬时垂直于速度，虽改变速度方向却不做功。不要把“不做功”误说成“不受力”。
2. 选滑块与地球（含滑道）为系统。只有保守内力做功是充分条件。更一般地，对任意一段过程，外力功与非保守内力功之和为零。若只知道整段总功之和为零，只能断定两端的机械能相等。
3. 先把滑块放在偏离竖直方向 60° 的位置，检查两种能量是否各占一半。再播放 A 到 C 的单程动画，或拖动角度逐点观察。沿轨迹等时间隔取样，点越疏速率越大。θ 从竖直向下算起，向右为正。按 θ″=−(g/R)sinθ 做四阶龙格–库塔积分，利用最低点两侧的对称性绘制回升段。B 点速率约 8.85 m/s。C 点只是瞬时静止，若继续运动会滑回去。
4. 红色虚线标出有摩擦的左半段。沿用 P09 的 B 点速率，右侧仍光滑，所以只对 B 到右侧最高点使用守恒关系。灰色表示相对初始值减少的机械能。若系统与外界没有能量交换，42.4 J 转化为系统内能。由此转入 §3.5 的能量守恒定律。

参考 [MIT 机械能守恒视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/24/)、[PhET 滑板能量读图活动](https://phet.colorado.edu/hu/activities/2937) 和 [Physics Classroom 光滑碗形轨道问题](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Work-Energy-Relationship/Work-Energy-Fundamentals-PDF-Version/WorkEnergy2.pdf)。参考 [康定斯基《Several Circles》](https://www.guggenheim.org/artwork/1992) 的深色空间与圆形层次。星点、轨迹、等时图和能量条均为原创，离线运行。
