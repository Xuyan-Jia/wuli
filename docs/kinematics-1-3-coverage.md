# §1.3 用直角坐标表示位移、速度和加速度

## P01 位移的三个分量

吴百诗《大学物理》上册印刷页 7，图 1.9、式（1.15）及思考题 1.6。参考《第一章 质点运动学》第 42 页。接 §1.2 P10，将起终点相减转化为三个带符号的坐标差。

1. 判断。把题中两条位矢读成点 P(5,−6,2)、Q(−2,6,2) 的坐标，单位为米。先找没有改变的坐标，再判断平行的坐标面。若误选 Oyz 或 Ozx，分别提示比较 x 或 y。
2. 投影。固定右手直角坐标系，俯视时每格 1 m。向左七格、向上十二格，高度不变。斜视图中两层网格分别为 z=0 与 z=2 m。切换视角只改变投影，不能把斜视图上的长度当成物理长度。
3. 合成。白箭头是位移，红、青两箭头首尾相接表示沿固定轴的分解。图中没有给出实际轨迹。沿 z 轴的分量为零，不画箭头。
4. 求模。对正交分量用勾股定理，得到 √193 m。追问若往返运动回到同一点，方向还能否定义？
5. 判断方向。仅当位移非零时，方向余弦等于带符号的分量除以模。三者平方和为 1。
6. 揭示。α 为钝角。请学生解释为什么 β 为锐角、γ 为直角，以及交换起终点后各角如何变化。

## P02 最高点，球停了吗？

教材第 7–8 页 §1.3.2，图 1.10、式（1.16）至（1.20）。参考课件第 42 页。用一个平面运动把 P01 的有限位移过渡到分量求导，再把三个方向的结论写全。教材例 1.3 留到下一页。

1. 先投票。每 0.1 s 记录一次球心，比较相邻球影的水平间隔和竖直间隔。最高点处竖直分量为零，水平分量仍为正。离散照片用于预测，瞬时结论由极限检验。
2. 从最高点向后取间隔 h。以国际单位制计算，x(1+h)−x(1)=8h，y(1+h)−y(1)=−5h²。滑块把 h 从 1 s 缩到 0.1 s，白箭头按平均速度绘制，虚线表示弦。追问 h 取负时竖直差商的符号和极限。
3. 固定直角坐标系中，三个基矢的时间导数为零。对位矢逐项求导，点号表示时间导数。速度沿各轴的分量是相应坐标的一阶时间导数。
4. 拖动时刻。取球心为质点，地面参考系，忽略空气阻力，g 取 10 m/s²，z 恒为零。0 至 2 s 的端点取飞行段单侧极限。球影大小不按实物比例，每格 1 m，白色速度矢量每 1 m/s 对应 12 逻辑像素。橙色和青色为分量矢量，竖直分量为零时水平分量与白箭头重合。
5. 比较 0.5 s 与 1.5 s。速度分别为 (8,5,0) 和 (8,−5,0) m/s，速率均为 √89 m/s，方向余弦中只有第二项变号。若速度为零，不能用分量除以速率来确定方向。

### 取材和实现

- [摩根图书馆藏 Abbott 多重曝光摄影](https://www.themorgan.org/photographs/436963)、[MIT 科学摄影展](https://arts.mit.edu/wp-content/uploads/2014/07/ABBOTT-PRESS-RELEASE-MIT1.pdf)、[Poster House 瑞士网格海报展](https://swissgrid.posterhouse.org/)。用等时球影表现运动节奏，直角网格同时承担尺度和构图功能。
- [PhET 抛体互动](https://clixplatform.tiss.ac.in/phet/en/simulation/legacy/projectile-motion.html)、[Physics Classroom 教学材料](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Projectile-Motion-%281%29/Projectile-Motion-PDF-Version/ProjectileMotion.pdf?ext=.pdf)、[斜抛最高点教学视频](https://www.youtube.com/watch?v=eDSCIWAP-D0)、[Projectile Motion](https://www.youtube.com/watch?v=83NmtaE7fEk)。把预测与即时反馈、逐帧读图、对称时刻比较做成可倒放的本地活动。所有球影和矢量均由运动方程生成，无需远端媒体。

## P03 小田鼠往哪儿跑？

教材上册第 8 页例 1.3、想想看 1.8。沿用第 3–4 页例 1.2 的方程和 §1.1 P11 的雪地情境。图示区间为 0 到 25 s，正 x 向右，正 y 向上。雪景为原创插画，图上白点代表田鼠。

1. 读位置。15 s 时位置为 (66.25, −57) m。先遮住速度箭头，请学生判断只看位矢能否知道速度方向。
2. 对 x、y 分别求导再代入时刻，得到速度 (−2.1, −2.5) m/s。位矢指向第四象限，速度从当前位置沿切线指向左下。轨迹图两轴均为 5.5 逻辑像素每米，速度标尺为 32 逻辑像素每米每秒。位矢和速度长度不能直接比较。
3. 算速率。√(2.1² + 2.5²) ≈ 3.3 m/s。比较速度与相邻一小段轨迹的方向。
4. 辨方向。将速度平移到方向图原点。50° 和 −130° 相差半圈，正切相同。选 50° 时，让学生看两个分量的符号。
5. 从正 x 轴算起，逆时针为正。atan2(−2.5, −2.1) ≈ −130.03°，与逆时针约 230° 等价。用分量正负判断象限，也可处理反正切比值无定义的轴向情形。
6. 想想看 1.8。滑动时刻或直接跳到 t₁ = 7.2/0.62 s 与 t₂ = 9.1/0.44 s。依次向右下、竖直向下、左下、水平向左、左上运动。按钮按未舍入的值定位，读数保留两位小数。为了容纳全程的速度变化，这一步的速度标尺改为 13 逻辑像素每米每秒。

### 教学与视觉参考

- [GeoGebra 参数曲线速度演示](https://www.geogebra.org/m/W7yHR8Er)、[切矢量与速度视频](https://www.youtube.com/watch?v=-veEpMvq_XM)、[分量判断游戏](https://www.onlinemathlearning.com/trig-vectors-game.html)。用切向箭头跟随质点，加入相反方向的二选一问题，答错时反馈分量符号。
- [Woodland Trust 田鼠照片](https://www.woodlandtrust.org.uk/trees-woods-and-wildlife/animals/mammals/field-vole)、[史密森尼亚洲艺术博物馆《Mice》](https://asia-archive.si.edu/object/S2003.8.2094/)、[美国国家公园管理局 Charley Harper 专题](https://www.nps.gov/people/charley-harper.htm)。观察短耳、圆背与小眼的形态，以简化色块组织皮毛和雪地，把草茎和松林控制在画面下沿。插画、方向盘和轨迹都在本地绘制，不加载外部媒体。

## P04 质点在哪个象限？

吴百诗《大学物理》上册第 8 页想想看 1.7。上页由分量判断速度指向，本页反过来由切线与转向判断位置。题目沿用教材的速度 (4, −4) m/s，圆心为 O。图中圆半径仅为示意，轴旁的 4 和 −4 是速度分量的数值。

1. 先问能否仅靠速度确定位置。圆心处的箭头是把速度平移后得到的，质点实际在圆周上。
2. 从正 x 轴逆时针量为正。与正 x 轴的无向夹角为 45°，有向角为 −45° 或 315°。速度指向右下方，这还不能确定位置象限。
3. 由半径与速度垂直，得到 4x − 4y = 0，所以两个候选点分别为 A = (R/√2, R/√2) 与 B = (−R/√2, −R/√2)。
4. 顺时针。把径向量顺时针转 90°，方向为 (y, −x)。要向右下方，须有 y > 0、x > 0，故选 A。
5. 逆时针。相同方法得到 (−y, x)，故选 B。在每一轮中，误选时提示实际速度朝左上，选对后播放到达该点前的一段圆弧，点击同一选项可以重放。短弧用匀速演示，判断本身不要求匀速。
6. 并列两种可能情形。强调同一时刻只有一个位置。追问运动中速度方向不断变化，怎样由速度分量描述加速度？

### 研究与转化

- [GeoGebra 圆周运动演示](https://www.geogebra.org/m/chJsggZx)、[位置和速度矢量视频](https://www.youtube.com/watch?v=S9_Oe51XkVY)、[Physics Classroom 动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm) 和[课堂活动](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Circular-Motion/Circular-Motion-Toolkit-To-Go/Circular-Motion-Toolkit-To-Go.pdf)。由看动画改为先预测、再验证。位置与速度通过同一个旋转变换更新，保证每帧相互垂直。
- [Calder 悬挂雕塑](https://www.nga.gov/artworks/92731-untitled-constellation-mobile)、[Herbert Bayer 海报](https://www.wright20.com/auctions/2023/08/mass-modern/129/print) 与[夜间摄影资料](https://www.ssccphotography.org/wp-content/uploads/2018/02/Night-Show-Handouts-Gary-Silverstein.pdf)。取圆点、细杆和大色块的对照，用渐淡的弧形光迹表示刚刚经过的路径。所有图形与运动均在本地生成，支持减少动态效果。

## P05 加速度指向哪里？

教材上册第 8–9 页 §1.3.3，式（1.21）至（1.26），参考课件第 39–42 页。承接 P04，特意增加匀速条件。只知道一个时刻的速度，不能断定加速度一定沿半径。

1. 先投票。光点在圆的最右端逆时针运动，速率恒定，此刻加速度向上、向左还是为零？区分速度方向与速度的变化方向。
2. 从速度的导数回到位矢的二阶导数。说明固定直角坐标系内三个基矢的时间导数都为零。
3. 对各分量求导。点号表示对时间求导。用横、纵轴两种颜色分别标出加速度分量，z 方向保留通式。
4. 取圆心为原点，从正 x 轴开始。由坐标先得到 vx = −ωy、vy = ωx，再得 ax = −ω²x、ay = −ω²y。因 ω 为常量且 z 恒为零，加速度总与位矢反向。
5. 取 R = 2 m、ω = 1 rad/s，每格 0.5 m。播放、暂停或拖动角度，比较四个象限的分量符号。水平、竖直虚线首尾相接，合成金色箭头。两个分量改变，模仍为 2 m/s²。速度和加速度分别使用独立标尺。
6. 非零加速度的方向余弦等于各分量除以模。光点转过 45° 时，加速度为 (−√2, −√2, 0) m/s²，与三条正轴的夹角分别为 135°、135°、90°。区分与正 x 轴的夹角和从正 x 轴逆时针起算的平面有向角 225°。下一页迁移到例 1.4。

### 教学与视觉参考

- [MIT 圆周运动加速度方向课程](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/9-1/)、[GeoGebra 匀速圆周运动](https://www.geogebra.org/m/r4ncmssh)、[Physics Classroom 互动任务](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf?lang=en-US)。把方向预测、投影观察和可暂停的定量检验串在一起。
- [High Museum 的 Lightning Fields 182](https://high.org/collection/lightning-fields-182/)、[大阪中之岛美术馆的平面与空间设计展](https://nakka-art.jp/en/exhibition-post/sib-2024-en/)。以暗底上的光迹保留运动方向，用等距细网格对齐位置和分量，减少装饰。示波器风格的图形、动画和题目均在本地运行，无外部媒体依赖。

## P06 转弯时，加速度也转吗？

吴百诗《大学物理》上册第 9 页例 1.4、图 1.4 和想想看 1.9。接 P03 同一只田鼠的运动方程，复用其插画，换成清晨雪景。P05 的光点在转弯时加速度方向不断改变，本例提供另一种可能。

1. 在 t = 15 s 处暂停。位置为 (66.25, −57) m，速度为 (−2.1, −2.5) m/s。请学生先预测加速度的指向，并解释猜测依据。
2. 从运动方程到速度分量，再分别求导。因为两个速度分量都是时间的一次函数，斜率分别为 −0.62 和 0.44，所以加速度与时刻无关。
3. 用基矢合成加速度，模为 √(0.62² + 0.44²) ≈ 0.76 m/s²。
4. 把红箭头平移到方向图的原点并放大。用分量的正负先判断第二象限，再从正 x 轴逆时针量得约 145°。对照 P03 的速度方向，二者不同。
5. 拖动时刻，保留 5、15、25 s 三个位置的淡红箭头。轨迹按每米 5 逻辑像素绘制，速度每 m/s 为 24 逻辑像素，加速度每 m/s² 为 220 逻辑像素。仅比较同种箭头的长度。若要自行验证，每隔相同的 Δt，速度增量均为 (−0.62, 0.44)Δt，采用国际单位制。
6. 想想看 1.9 多选。先独立选择，再核对反馈。翻到解析后可以退回检查原选择。
7. 第 ①、③、④ 组的加速度分量分别为 (4,0)、(−6,12)、(−6,−10)，第 ② 组为 (24t,0)。强调判断对象是加速度矢量。最后归纳从运动方程求速度和加速度的步骤，追问反过来从加速度出发还需要哪些初始条件。

### 教学与视觉参考

- [GeoGebra 抛物线运动](https://www.geogebra.org/m/fdjbuaxx)、[二维运动教学视频](https://www.youtube.com/watch?v=nHeHcrOL5DY)、[大学物理交互动画](https://www.bilibili.com/video/BV1UKRYYJECn/)、[Physics Classroom 运动判断活动](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Name-That-Motion/Video/Video-Notes/VideoNotes.pdf?lang=en-US)。将拖动时刻、比较箭头、按运动类型分类的做法用于教材数据和原题。
- [田鼠通道照片](https://commons.wikimedia.org/wiki/File%3APatterns_of_vole_runs_-_geograph.org.uk_-_1707918.jpg)、[克利夫兰艺术博物馆藏《增上寺之雪》](https://www.clevelandart.org/print/art/2001.146)、[小多图的比较方法](https://masnick.org/projects/datatips/guidelines/small-multiples/)。用深浅树影和大片雪地衬托轨迹，将三个时刻的加速度放到同一坐标系中对照。插画和互动均为项目内 SVG 与 JavaScript，可离线放映。

## P07 球会落在哪里？

吴百诗《大学物理》上册第 9–11 页例 1.5、想想看 1.10。接例 1.4 反向提问，已知加速度，能否唯一确定运动？在地面附近取恒定重力场，忽略空气阻力、风和地球自转等影响。抛出点与落点等高。海景仅为背景。

1. 仅知加速度不够。让学生补出初位置、初速度和起始时刻。
2. 在 t₀ 从原点出发。令 τ = t − t₀。初速度分量分别为 v₀ cos α 和 v₀ sin α。
3. 从初始时刻积分到 t，得速度分量。比较抛出、到顶、落回原高度的箭头，水平分量相同，竖直分量先正后负。
4. 再积分得位置。取 t₀ = 0 时可直接以 t 替代 τ。水平方向匀速、竖直方向匀变速的独立性依赖当前受力条件。
5. 消去 τ 得抛物线。竖直上抛不能用除以 cos α 的消元方法。
6. 最高点满足竖直速度为零。回到原高度取 y = 0 的非零根，T = 2v₀ sin α/g，到顶时间为 T/2。
7. 射程 L = v₀² sin(2α)/g。请学生说出固定初速大小、同高起落、无阻力等前提，再讨论 45° 最大射程。
8. 课堂挑战。取 v₀ = 20 m/s、g = 10 m/s²、浮标距离 20√3 m。调节 15° 至 75° 的整数仰角。30° 与 60° 两次都可命中，分别用时 2 s 和 2√3 s。比较轨迹高度，讨论为何射程相同。投球支持暂停、继续、重置，改变仰角会中止当前投球，保留本轮已命中轨迹。减少动态效果时直接显示落点。

坐标比例为 16 逻辑像素每米。动画位置和曲线来自同一运动方程，绘制二次贝塞尔曲线时取起点和终点处切线的交点为控制点。初始示例仰角 60°，挑战从 45° 起步。命中容差 0.01 m。

### 教学与视觉参考

- [PhET 课堂探究](https://phet.colorado.edu/assets/virtual-workshop/Whole_Class_Inquiry.pdf)、[GeoGebra 抛体演示](https://www.geogebra.org/m/kNx2CjFG)、[水平与竖直分运动视频](https://www.youtube.com/watch?v=ld1FLVqJKoU)、[同时落地实验](https://www.youtube.com/watch?v=p-A-T4Wfu6A)。把调整仰角、预测落点和重复试投整合成同一目标的两条路径。
- [吉田博《帆船·夕》](https://moku-hanga.org/hiroshi-yoshida/artwork/sailing-boats-evening)、[慕尼黑奥运海报](https://www.olympic-museum.de/poster/olympic-games-poster-1972.php)。用远山、平涂海面与水平色带提示同高条件，轨迹和速度箭头使用不同颜色。全部插画与模拟为本地 SVG 和 JavaScript，无需联网。

## P08 加速度为负，就减速吗？

吴百诗上册第 11 页，图 1.11、式（1.27）至（1.29）、想想看 1.11。对照参考课件第 43、44、53 页。将题中第 ③ 组方程放到雪山斜轨上，斜轨是自设情境，直接采用给定运动方程。黄色三角尖端标出位置，沿斜轨向右上方为正。红箭头表示速度。

1. 判断四个方程。加速度分别为 0、6−24t、−4、12/t⁴−8/t³（SI，第四式 t≠0）。题目按匀变速指非零恒加速度处理。加速度为零时三条公式仍有效。
2. 在第 ③ 组中 x₀ = 4 m，v₀ = 8 m/s。第 3 秒末速度为 −4 m/s，加速度为 −4 m/s²。二者同向，速率增大。
3. 对常量 a 积分，得到 v = v₀ + at。轨道上的运动方向由速度正负决定。2 s 时速度为零，速率先减后增。
4. 对速度积分，得到 x = x₀ + v₀t + at²/2。绿色和橙色区域对位移的贡献分别为正和负。3 s 时两部分是 +8 m 和 −2 m。
5. 联立 dv = a dt 与 dx = v dt，无须除以速度。积分得 v² = v₀² + 2a(x − x₀)。该式不能单独确定速度方向。
6. 分别跳到 1、2、3、4 s，或拖动滑块，播放、暂停。位置依次为 10、12、10、4 m。1 s 与 3 s 速度大小相等，方向相反。滑块按 0.1 s 采样，播放结束后可从零重新开始。
7. 回到起点，两块三角形面积相等。位移为零，路程为 16 m。追问若斜率不恒定，哪些积分关系仍成立？接例 1.6。

### 教学与视觉参考

- [Wesleyan 斜面气垫导轨实验](https://physicsdemos.site.wesleyan.edu/home/mechanics/1g/1g10-13-acceleration-air-glider-on-incline/)、[GeoGebra 速度图互动](https://www.geogebra.org/m/pe7ucHNr)、[直线运动图像教学视频](https://www.youtube.com/watch?v=v9QvnurrGM0)、[Physics Classroom 图像活动](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Velocity-Time-Graphs/Velocity-Time-Graphs-Toolkits-To-Go/VelocityTimeGraphsToGo.pdf?disposition=inline&ext=.pdf)。将预测、图像配对与即时反馈改成先选方程，再用位置和图上动点检验。
- [Poster House 瑞士平面设计展](https://posterhouse.org/wp-content/uploads/2019/10/PH_Exh_Swiss_Archive_interactive_Final.pdf)、[Niesen 铁路旅行海报](https://uniquemaps.eu/products/bernese-oberland-switzerland-travel-poster-niesen)。沿铁路斜线布置远山，红车和图上红点标记同一时刻。图形和动画为原创 SVG 与 JavaScript，无需外部媒体。

## P09 加速度在变，怎么算？

吴百诗《大学物理》上册第 11–12 页，例 1.6。接上页的恒加速度条件，以 SI 数值写 a(t) = 2t，初始速度和位置均为零。

1. 先选 8 或 4 m/s。选 8 时斜线标出把末值当成全程加速度所多算的部分。让学生指出矩形的底和高各代表什么。
2. 对加速度积分。τ 是积分变量，终点 t 可变。金色竖线表示小时间段对速度变化的贡献，数值按解析式 v(t) = t² 计算。
3. 以三角形面积复核 2 s 末的速度 4 m/s。此处能用三角形是因为加速度随时间线性变化，且初值为零。
4. 对速度积分。下图是抛物线，曲线下面积为 x(t) − x₀ = t³/3。小球中心随坐标移动，2 s 末在 8/3 m。
5. 先看 1 s 的状态，拖动或播放，再揭示分界线。前后两秒的位移分别是 1/3、7/3 m。追问为什么两秒内的平均速度不是首末速度的算术平均值。

### 教学与视觉参考

- [Khan Academy 加速度图像视频](https://www.youtube.com/watch?v=DD58B2siDv0)与[变加速积分例题](https://www.youtube.com/watch?v=p4KK8yLCdfI)。把图像估算和逐次积分安排成交叉验证。
- [GeoGebra 运动图像](https://www.geogebra.org/m/gwgqusaw)与[Physics Classroom 图像挑战](https://www.physicsclassroom.com/Physics-Interactives/1-D-Kinematics/Graph-That-Motion)。转化为可重试的面积判断和同一时间轴驱动的双图。
- [杉本博司摄影展](https://www.columbiamuseum.org/hiroshi-sugimoto)与[MoMA 海报集 Word and Image](https://www.moma.org/documents/moma_catalogue_2753_300299007.pdf)。用水平标尺稳定画面，用两组不同方向的排线区分正确面积和多算的部分。图形与动画本地绘制，放映无需联网。

## P10 燃料耗尽时，火箭有多高？

学校《习题-上册》第一章第 7 题。已核对原题及嵌图，折线按标注坐标 (0, 0)、(20, 10)、(50, 15) 重绘。沿竖直向上取正，给定的是合加速度。衔接例 1.6，练习分段积分和初值的传递。

1. 用矩形和三角形的面积辨析 200 与 100 m/s。两种选择都可以重试。
2. 梯形面积是后 30 s 的速度增量 375 m/s。燃尽时速度为 475 m/s，向上。
3. 前 20 s 按 SI 数值写 a = t/2、v = t²/4、h = t³/12。至分段点已升高 2000/3 m。
4. 后段取 τ = t − 20。此时 a = 10 + τ/6，积分下限对应速度 100 m/s，得到 v = 100 + 10τ + τ²/12。
5. 高度再增加 8250 m，总高度为 26750/3 m。提醒学生，速度对时间是二次函数，不能把首末速度的平均当作平均速度。
6. 五倍速播放或拖动，图中面积、火箭位置和读数同步变化。点 20 s 暂停，讨论漏掉速度初值使结果偏低 3000 m。只演示至燃尽，图中火箭尺寸放大，速度和高度读数按最接近的整数显示。

### 教学与视觉参考

- [NASA Rocket Modeler](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/rocket-modeler-interactive-simulator/)和 [GeoGebra 运动图像](https://www.geogebra.org/m/yEUnXWRU)。借鉴发射、暂停观察和图形联动，让学生用题设曲线检验两个关键时刻。
- [Artemis I 发射照片](https://www.flickr.com/photos/ulalaunch/52514502244)、[火箭发动机点火慢镜头](https://www.youtube.com/watch?v=0srs5jZ1qdg)和 [JPL 太空旅行海报](https://www.jpl.nasa.gov/galleries/visions-of-the-future/)。从照片和视频观察亮焰与地面烟团的形态，采用旅行海报的分层山景和日轮构图。所有插图、图像和动画均由本地 SVG 与代码生成，不加载外部媒体。

## P11 石子会越落越快吗？

学校《习题-上册》第一章第 1 题。承接 P10，将已知 a(t) 改为已知 a(v)。按题设以出发点为原点、竖直向下为正，v 为速率。仅讨论题给线性模型，A 的量纲为加速度，B 的量纲为时间的倒数。

1. 等间隔记录位置。先看开始两段，再看末尾两段。等时位移增大，但增量越来越小。
2. 写出 dv/dt = A − Bv。初值为零，在 v < A/B 区间分离变量，按初值确定积分下限。
3. 得 v = (A/B)(1 − exp(−Bt))，有限时刻均小于 A/B，故分离变量时分母非零。
4. 从原点出发，对速度积分得到 y = At/B − A(1 − exp(−Bt))/B²。用初值和导数复核。
5. a = A exp(−Bt) 始终为正，逐渐趋于零。速率严格增加且有上限。图上曲线与虚线在末端极近，需区分视觉重叠与数学相等。
6. 演示取 A = 10 m/s²，B 可取 1 或 2 s⁻¹。切换时保持时刻和刻度不变，比较终极速率和等时影像间距。每秒留下一个位置标记，5 s 时自动停下。数字保留两位小数。

### 教学与视觉参考

- [NASA 终端速度互动演示](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/terminal-velocity-interactive/)、[终极速率实验视频](https://www.youtube.com/watch?v=C6vv5J4vhPI)。采用预测、改变单个参数、读图比较的课堂顺序，计算只使用本题给定的线性加速度关系。
- [卡特博物馆频闪摄影《弹跳的高尔夫球》](https://www.cartermuseum.org/collection/bouncing-golf-ball-p1991326)与[大都会博物馆藏歌川广重《日本桥白雨》](https://www.metmuseum.org/art/collection/search/36977)。借鉴等时曝光、斜向雨线和远近色层，用朱红石子标记下落位置。山涧景物、运动图和交互均为本地原创 SVG 与代码，无外部资源依赖。

## P12 同一位置，速度相同吗？

学校《习题-上册》第一章第 2 题。接 P10 的 a(t)、P11 的 a(v)，本题给 a(x)。取向右为正，各式采用 SI 数值。题中 −2 的单位是 s⁻²。

1. 先保留初态，判断每次经过 x = 2 m 时是否都向右。区分初始方向与此后每次经过的方向。
2. 将 dv/dt = −2x 两侧乘 v，右边用 v = dx/dt。这样得到 v dv = −2x dx，不需要假设在转向处 v 非零。
3. 以初值为积分下限，得到 v² + 2x² = 16。上方椭圆的每个点表示一组位置与速度，虚线连到下方直线轨道的同一坐标。
4. 由 v² ≥ 0 得 |x| ≤ 2√2 m。右端 v = 0，a = −4√2 m/s²，质点向左折返。左端反之。
5. 由 v = ±√(16 − 2x²) 读出两支。切换 x = 2 m 处的两次经过，水平位置相同，速度为 ±2√2 m/s，速率相同。
6. 播放或拖动，观察原点和两端。演示用 x = 2√2 sin(√2 t)、v = 4 cos(√2 t)，按实际时长两倍慢放。初态位于椭圆上端，顺时针转一圈对应一次完整往返。轨道箭头表示速度。

### 教学与视觉参考

- [相图绘制视频](https://www.youtube.com/watch?v=tunQq96hxck)和 [PhET 振子探究活动](https://phet.colorado.edu/ja/activities/3656)。把图上取点、直线运动与方向预测结合，加入相同位置切换速度方向的挑战。
- [古根海姆馆藏康定斯基《几个圆》](https://www.guggenheim.org/artwork/1992)、[考尔德悬挂雕塑照片](https://roundmuseum.com/node/3403)。用深色背景、透明圆面和细线组织画面。金色和青色两段分别表示正、负速度。所有图形及动画在本地绘制，未嵌入外部图片和播放器。

## P13 匀速收绳，船也匀速吗？

学校《习题-上册》第一章第 5 题。核对原题与随附的勾股关系求导图。绳绷紧且不可伸长，忽略定滑轮半径，系绳点在水面，船沿水平直线运动。离岸距离 s 取离岸方向为正，h、s、收绳速率 v₀ 均为正。

1. 先选速率增大、减小或不变。追问匀速缩短的究竟是哪一段。
2. 斜绳长 L 满足 L² = s² + h²，L 的一阶导数为 −v₀，二阶导数为零。
3. 对时间求导，船速 v = −ds/dt = v₀L/s。注意区分坐标变化率与速率。
4. 几何验证。将船速投影到斜绳方向得 v cos θ = v₀。若误将 v₀ 投影到水平，船速会小于 v₀，与导数结果矛盾。
5. 再求导得 s d²s/dt² = v₀² − v²。加速度指向岸，大小为 v₀²h²/s³。
6. 固定 h = 3 m、v₀ = 1 m/s，按绳长匀速减小计算船的位置。距岸 4 m、2 m 的加速度大小分别为 9/64、9/8 m/s²，后者为前者的 8 倍。显示值经过舍入。趋近零距离时模型发散，演示区间为 6 m 到 1.5 m。

### 教学与视觉参考

- [GeoGebra 收绳演示](https://www.geogebra.org/m/EBxvxtvj)和[定滑轮拉船讲解视频](https://www.youtube.com/watch?v=7v_sonMuOEw)。将绳长约束、方向判断、两次求导与可重试的预测题结合，提供定点比较和连续收绳两种操作。
- [英国铁路 Polperro 港口海报](https://antikbar.co.uk/products/cornwall-british-railways-gyrth-russell-polperro-harbour-pt4175)和[美国国家美术馆 Winslow Homer 教育图册](https://www.nga.gov/content/dam/ngaweb/Education/learning-resources/an-eye-for-art/AnEyeforArt-WinslowHomer.pdf)。借鉴港口分层色面和船体剪影，留出斜绳及水平投影。海港、船只、灯塔与动画均用本地 SVG 和脚本绘制。

独立回归测试从仓库根目录运行 `node courses/mechanics/kinematics-1-3/check-dock.mjs`，使用与全站测试相同的 Chromium 路径环境变量。

## P14 质点会画出什么曲线？

学校《习题-上册》第一章第 6 题。核对 MathType 嵌图的字形位置和上下标，题给 x = a exp(kt)、dy/dt = −bk exp(−kt)、y(0) = b。用这一题把分量求导、从速度恢复位置和消去时间串起来。

1. 正参数演示中，先猜宽度变为两倍时高度怎样变。选择一半后，矩形由 1 × 4 变为 2 × 2。
2. 纵向给的是速度。用初值积分得到 y = b exp(−kt)，再用 t = 0 复核。
3. 速度分量是 kx、−ky，加速度分量是 k²x、k²y。青色箭头沿切线，橙色箭头沿位置矢量向外，箭头只比较方向。
4. 正负指数相消得到 xy = ab。图示取 a、b、k 均为正且 t ≥ 0，只走第一象限 x ≥ a 的部分。若 k = 0，质点静止。若 a 或 b 为零，需要回到参数方程判断。
5. 纵向加速度为正时，纵向速度仍可为负。点按验证，在 x = y 处用点积和直角标记核对速度与加速度垂直。
6. 演示取 a = 1 m、b = 4 m、k = ln(2) s⁻¹。将两秒运动放慢三倍，矩形面积始终为 4 m²。实线标出这两秒的轨迹，虚线给出延伸方向。

### 教学与视觉参考

- [参数消去讲解](https://www.youtube.com/watch?v=4Sk4V_Vko8c)、[PhET 矢量活动](https://phet.colorado.edu/wo/simulations/vector-addition)。将坐标预测、分量判断和点积验证放在同一张等比例坐标图上。
- [MoMA 馆藏 Josef Albers《White Monument》](https://www.moma.org/collection/works/80095)及 [Herbert Bayer 展览海报资料](https://www.postersandprints.com.au/blogs/poster-artists/herbert-bayer-visual-communication)。借鉴嵌套色面和几何构图，以矩形外轮廓指示两坐标的乘积。动画、图形与练习由本地代码生成，未嵌入外部资源。

独立测试从仓库根目录运行 `node courses/mechanics/kinematics-1-3/check-trace.mjs`，Chromium 路径与全站测试使用同一环境变量。

## P15 径向速度为零，就停了？

吴百诗上册第 12 页复习思考题 1.7、1.8，结合第 8 页例 1.3。承接上页的分量求导。用同心圆显示与原点的距离，用白色曲线显示轨迹。射线指向当前质点，扇形光带只作视觉提示。

1. 选出 t = 0 的速率。纵向速度为零，横向速度为 2 m/s。此刻位矢与速度垂直，距离的一阶导数为零。
2. 依次求位矢、速度和加速度的模。数值取 SI 单位，速率为 √(4 + 16t²)，加速度大小为 4。
3. 从位矢点乘自身出发，推出距离变化率等于速度在径向上的投影（r > 0）。切换 0 s、1 s，观察青色速度与黄色投影。
4. 再求导得 r r″ = v² + r⃗ · a⃗ − (r′)²。在零时刻，距离二阶导数为 80/19 m/s²，与加速度大小 4 m/s² 不同。
5. 在 0 至 2 s 内拖动或慢放，观察投影与速率的差异。速度和投影使用同一标尺。取模后再求导一般不能恢复矢量导数的大小。
6. 切回田鼠的等比例轨迹。15 s 时，距离变化率为 0.03862 m/s，速率为 3.26497 m/s。距离二阶导数为 −0.63500 m/s²，加速度大小为 0.76026 m/s²。田鼠此时主要在横穿视线。

### 教学与视觉参考

- [ESA 径向速度动画](https://www.esa.int/media/detecting-exoplanets-with-radial-velocity)、[径向速度法视频](https://www.youtube.com/watch?v=9NaFu-wou8I)和 [GeoGebra 矢量投影](https://www.geogebra.org/m/scBsXwxq)。将沿视线分量、投影垂线和可调时刻放在一幅图中，数据均使用教材题设。
- [雷达屏幕图像](https://www.colourbox.com/image/green-radar-screen-with-dots-image-28895114)和 [Physics Classroom 矢量互动练习](https://www.physicsclassroom.com/getContentAsset/e84519e7-a47a-4bb6-b951-111926d58bf9/a7b0f33b-0cd6-405f-bda0-c4264cc9ff84/vectoradditioninteractive)。以环形刻度、发光点和短反馈组织预测与验证。所有图形及动画均由本地 SVG 和脚本生成。

独立测试从仓库根目录运行 `node courses/mechanics/kinematics-1-3/check-radar.mjs`，Chromium 路径变量同全站测试。

## P16 落地时，谁最快？

吴百诗上册第 12 页复习思考题 1.9。核对原图从左至右依次为低处、同高、高处。三次抛射的初速度大小和方向均相同，只有落点高度不同。按无空气阻力、重力加速度恒定处理。

1. 先让学生按落地前一瞬的速率排序。引导区分相同的初速度与不同的落地时刻。
2. 同步抛出。相同时刻仍在空中的球速度相同。每个球在接触平台前一瞬定格，箭头保留碰撞前的速度，不能理解为静止后的速度。
3. 竖直向上为正。用竖直方向的匀变速关系消去时间，加上水平速度的平方，得 v² = v₀² − 2gΔy。
4. 比较 Δy 的符号，得 图 a 速率最大，图 b 速率等于初速率，图 c 速率最小。示例初速度为 (8,15) m/s，g = 10 m/s²，高度差分别为 −6、0、6 m，对应落地速率 √409、17、13 m/s。具体数值为课堂演示另设。
5. 同步改变三幅图的抛射角，初速率固定为 17 m/s。以竖直方程的下降段时间根计算落点。角度改变会改变飞行时间，同一高度的落地速率保持不变。播放按真实时长的 1.5 倍慢放。
6. 回到图 b 比较两个箭头。落地时水平分量不变，竖直分量反号。衔接下一题对分量符号与速率的辨析。

### 教学与视觉参考

- [GeoGebra 抛体互动演示](https://www.geogebra.org/m/kNx2CjFG)、[悬崖抛射视频](https://www.youtube.com/watch?v=91f67nZ7-XI)、[PhET 全班探究活动](https://phet.colorado.edu/assets/virtual-workshop/Whole_Class_Inquiry.pdf)。将预测、同步释放、定格比较与改变单个变量整合到同一页。
- [美国国会图书馆大峡谷海报](https://www.loc.gov/static/classroom-materials/new-deal/documents/grand-canyon.pdf)及 [Zion 公园旅行海报](https://shop.americasnationalparks.org/products/zion-national-park-wpa-travel-poster-1)。借鉴版画分色、远近岩壁与低角度日光，统一三幅图的比例尺和起点高度。地形和动画均为本地 SVG 与代码绘制，不依赖外部播放器。

独立测试从仓库根目录运行 `node courses/mechanics/kinematics-1-3/check-ledge.mjs`，检查两种放映比例及全部 17 个可选角度下的 51 条轨迹。

## P17 四个方向，谁最快？

吴百诗上册第 12 页复习思考题 1.10。教材给出四组发射初速度。用水平和竖直分量表示，a、b、c、d 依次为 (20,70)、(−20,70)、(20,−70)、(−20,−70) m/s。只比较初速率，不引入飞行过程。

1. 先投票再解释。若只选 a 或上半平面的 a、b，追问负号表示方向还是大小。
2. 在直角坐标系内单独翻转水平或竖直分量。投影符号改变，直角边长度不变。
3. 取模得四组初速率均为 √5300 = 10√53 ≈ 72.8 m/s。横纵轴同一比例，四个端点在同一圆上。
4. 调节方向角或播放整圈，分量按余弦、正弦计算。两分量平方和不变。强调这是初速度端点的集合，不是火箭飞行轨道。
5. 补充判断题。e 的分量为 (−70,20)，f 为 (60,40)。二者的平方和为 5300、5200。第二个端点与圆周非常接近，宜用计算判断。接复习题 1.11，从飞行轨迹反推分量。

### 教学与视觉参考

- [GeoGebra 大小与方向](https://www.geogebra.org/m/ExM7yjBw)、[PhET 矢量模拟](https://www.compadre.org/Portal/items/detail.cfm?ID=6118)和[分量法教学视频](https://www.youtube.com/watch?v=xS-gdFgZel0)。结合符号切换、正交投影、角度滑块和等长配对挑战。
- [大都会艺术博物馆藏星盘](https://www.metmuseum.org/art/collection/search/923639)及[古星图图像资料](https://atlasestelar.net/cultura-y-astronomia/mapas-cielo-era-descubrimientos/)。以同心刻度、罗盘星和黄铜色圆环组织速度坐标。图形和动画均由本地代码绘制，无需外部媒体。

独立测试从仓库根目录运行 `node courses/mechanics/kinematics-1-3/check-norm.mjs`，Chromium 路径变量同全站测试。

## P18 哪一球飞得最久？

吴百诗上册第 12 页复习思考题 1.11。按原图保留共同起点、同一最高高度、落地等高和射程从 1 到 3 依次增大的关系。忽略空气阻力，重力加速度恒定。图中三个球是同一足球三种踢法的同步比较。

1. 先按滞空时间预测，用“最远是否就最久”引出分量分析。
2. 最高点竖直速度为零，三球的初速度竖直分量同为 √(2gH)，同时到达最高点。
3. 同步踢出或拖动时刻。水平虚线通过三个球心。竖直运动方程相同，起落同高，所以三球同时落地。
4. 由水平射程除以相同的时间，比较水平分量，3 大于 2 大于 1。
5. 承接 P17，初速率由两个分量的平方和开方得到。竖直分量相同，水平分量均为正，初速率按 3、2、1 递减。
6. 保持竖直初速度为 20 m/s，g = 10 m/s²，依次取水平初速度 6、12、20 m/s。最高点 20 m，滞空 4 s。调节 3 号球的水平初速度，射程可在 56 至 84 m 间变化。数值均为演示另设。追问若落点不等高，能否继续由最高点等高推出同时落地？

### 教学与视觉参考

- [抛体分运动演示视频](https://www.youtube.com/watch?v=-ba-o-EaXd4)、[GeoGebra 抛体运动](https://www.geogebra.org/m/cyu3nmq5)和 [PhET 抛体探究活动](https://phet.colorado.edu/bs/activities/5845)。将投票、同步释放、定格最高点与单变量试踢结合。
- [伦敦设计博物馆足球设计展](https://designmuseum.org/asset/download?id=6705874f-108c-4a1e-9d41-cdb416252659)和[慕尼黑 1972 体育海报图像](https://www.munich72collected.com/collected)。以夜场灯光和看台色块衬托三色弧线，落点同时用数字识别。球场、足球和动画全部用本地 SVG 与脚本绘制，无外部播放器。

独立测试从仓库根目录运行 `node courses/mechanics/kinematics-1-3/check-kick.mjs`，Chromium 路径变量同全站测试。

## 本节后续覆盖计划


- 学校《习题-上册》第一章第 3、4 题留给自然坐标和圆周运动，第 8 题留给相对运动。正式编题时复核嵌入公式和图。

## 研究与转化

- [GeoGebra 三维矢量演示](https://www.geogebra.org/m/Aem5Pg8n)、[分量练习游戏](https://www.onlinemathlearning.com/trig-vectors-game.html)。将观察角度切换、分量判断和即时提示合成一道可重试的问题。
- [3Blue1Brown 矢量视频](https://www.youtube.com/watch?v=fNk_zzaMoSs)、[普通物理二维运动视频](https://www.youtube.com/watch?v=hPFwGpW3nus)。先读几何箭头，再对应坐标和单位矢量，分量与公式保持同色。
- [MoMA 馆藏 Gego《Eight Squares》](https://www.moma.org/collection/works/205947)、[Pentagram 的 MIT Media Lab 视觉系统](https://www.pentagram.com/work/mit-media-lab)。取空间线构成、透明层次与统一网格，把高度差交给两层有间距的平面表达。图形、投影动画和练习均在本地生成，无需联网。
