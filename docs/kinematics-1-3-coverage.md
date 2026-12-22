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

## 本节后续覆盖计划

- 速度应用。例 1.3 小田鼠的瞬时速度与象限，想想看 1.7、1.8。
- 加速度。式（1.21）至（1.25）及方向余弦，区分分量和模。联系参考课件第 43–55 页的积分、消参和方向判断。
- 学校《习题-上册》第一章第 6 题用于从运动方程求加速度及轨迹，第 1、2、7 题用于从加速度反求运动，第 5 题用于约束关系。第 3、4 题留给自然坐标和圆周运动，第 8 题留给相对运动。正式编题时复核嵌入公式和图。

## 研究与转化

- [GeoGebra 三维矢量演示](https://www.geogebra.org/m/Aem5Pg8n)、[分量练习游戏](https://www.onlinemathlearning.com/trig-vectors-game.html)。将观察角度切换、分量判断和即时提示合成一道可重试的问题。
- [3Blue1Brown 矢量视频](https://www.youtube.com/watch?v=fNk_zzaMoSs)、[普通物理二维运动视频](https://www.youtube.com/watch?v=hPFwGpW3nus)。先读几何箭头，再对应坐标和单位矢量，分量与公式保持同色。
- [MoMA 馆藏 Gego《Eight Squares》](https://www.moma.org/collection/works/205947)、[Pentagram 的 MIT Media Lab 视觉系统](https://www.pentagram.com/work/mit-media-lab)。取空间线构成、透明层次与统一网格，把高度差交给两层有间距的平面表达。图形、投影动画和练习均在本地生成，无需联网。
