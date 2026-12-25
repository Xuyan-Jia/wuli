# §5.1 · 第 1 页　从车轮上的两个点认识刚体

## 教学依据

- 吴百诗主编《大学物理》上册，修订本 B，正文第 84 页 §5.1.1。采用车轮例子，保留忽略形变的条件和任意两点间距不变的定义。参考课件《第五章 刚体力学基础 动量矩》第 3 页。
- 学校习题册第五章的计算题涉及转动惯量、动力学或守恒律。本页采用课堂预测题，不提前要求学生使用后续公式。
- 先请学生画出轮缘上同一个材料点相对地面的轨迹。第二步重放并停在半周，辨认轮心和轮缘点。第三步比较半径的长度和方向，追问一对点的距离不变是否足以判定整个物体是刚体。

## 可视化参考

- [MIT 8.01 · Translation and Rotation of a Wheel](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/35/) ，以轮心的平移和车轮相对于轮心的转动分解运动。
- [Jonathan Holland · Cycloid](https://www.geogebra.org/m/Hm5V532D) 与 [CycloDraw](https://www.cyclodraw.com/faq/) ，将描点构造改成可以拖动转角、暂停和重放的课堂演示。
- [Berenice Abbott · Cycloid](https://mocp.emuseum.com/objects/4100/cycloid-from-the-science-pictures-portfolio) ，借鉴暗场摄影的轨迹留痕。
- [MoMA · Bicycle Wheel](https://www.moma.org/collection/works/81631/) ，以单独的轮体和辐条构成封面主体。

车轮、轨迹和交互均为原创 SVG 与脚本，未复制外部图像或音视频。沿用项目内的朱雀仿宋和 KaTeX 字形。

## 模型

固定地面参考系。车轮向右纯滚动，顺时针转角 θ 从零增加，P 最初位于接地点。以初始接地点为原点、向上为正，C = (Rθ, R)，P = (R(θ − sin θ), R(1 − cos θ))。演示时屏幕纵轴向下，绘制时取反。封面为放大特写。最后一步保留一周轨迹，截取 135° 的姿态。

## 第 2 页　什么时候能忽略形变？

教材正文第 84 页 §5.1.1 以车轮和桥身为例。第一步从轮辋标记的运动转向轮胎接地长度，第二步比较点接触与一段接触，第三步用桥梁题检验学生是否能依据研究目的作出判断。这里不需要转动惯量或动力学方程。

- [Bartosz Ciechanowski · Bicycle](https://ciechanow.ski/bicycle/) 的接地区交互启发了从车轮全貌切到局部放大的处理。
- [Tire Contact Patch Dynamics Explained](https://www.youtube.com/watch?v=c4NBxCtO47k) 与 [Bicycle Quarterly · Performance of Tires](https://janheine.wordpress.com/2012/06/13/bicycle-quarterly-performance-of-tires/) 用于对照轮胎接地区的物理含义。这里只画沿行驶方向的侧视长度，不推算接地面积、轮胎气压或载荷。
- [GeoGebra · Hinged squares](https://www.geogebra.org/m/rtfv67ue) 的可变几何构造启发了让学生主动改变形状、检验零形变极限的操作。
- [大都会艺术博物馆 · 歌川广重《Snowy Gorge》](https://www.metmuseum.org/art/collection/search/56683) 用于研究远近层次和留白。桥景、轮辋及轮胎均为原创 SVG，未嵌入外部图像或视频。

局部模型将半径 R 的圆形外轮廓在离圆心 R − δ 处截平，接地段长为 2√(2Rδ − δ²)。这是放大形变的几何示意，不能作为真实充气轮胎的定量预测。桥梁题假定桥墩固定、正常通车且形变很小。

## P03 · 曲线平动

吴百诗《大学物理》上册第 84 页 §5.1.2 图 5.2 与第五章课件第 4 页。先比较轮架和座舱，再迁移到平行四边形机构。座舱理想化为相对地面保持姿态，忽略起停引起的摆动。虚线标出不同时刻的舱底和舱底中点的轨迹。空间中仅观察一条直线不能充分判定平动，定义要求任意一条直线。

- [Purdue · Dynamics Lecture 6](https://web.ics.purdue.edu/~ibilion/www.zabaras.com/Courses/Dynamics/LECTURES/Lec6.pdf#page=3) 与 [Curvilinear Translation 视频](https://www.youtube.com/watch?v=B_oEl0ibd_c) 用于比较轨迹与姿态的教学顺序。
- [GeoGebra 四杆机构](https://www.geogebra.org/m/napabhky)、[平行四杆动画](https://commons.wikimedia.org/wiki/File:Parallel_4-bar_Linkage_2.gif) 与 [Linkage](https://xymuactive.com/en/app/linkage/) 启发了可拖动的判别题。两侧杆相对竖直方向同步摆动，避开共线位置。
- [美国国会图书馆摩天轮历史影像](https://www.loc.gov/item/2022654085/) 用于研究轮架和辐条结构。夜景、座舱及机构均以原创 SVG 绘制，离线运行，无外部素材依赖。

## P04 · 平动中的两点

吴百诗《大学物理》上册 §5.1.2、第五章课件第 5–14 页。把分帧平动演示改为两点同步扫过各自的圆。图中取匀速圆周运动，推导只用两点间矢量不变。图示为平面运动，速度与加速度箭头分别缩放。

- [Purdue · Dynamics Lecture 6](https://web.ics.purdue.edu/~ibilion/www.zabaras.com/Courses/Dynamics/LECTURES/Lec6.pdf#page=8) 和 [Curvilinear Motion 教学视频](https://www.youtube.com/watch?v=yISFzyBEz9I) 用于对照相对位置矢量与曲线平动的演示。
- [PhET · Ladybug Motion 2D](https://phet.colorado.edu/en/simulations/ladybug-motion-2d) 启发了分步叠加速度和加速度箭头、暂停后拖动比较的交互。
- [MoMA · El Lissitzky, Untitled from Proun](https://www.moma.org/collection/works/86779) 启发了以几何形体、纸色和有限色彩组织图面。两套刻度、刚性板及矢量均为原创 SVG，未嵌入第三方资源。

## P05 · 定轴转动

吴百诗《大学物理》上册第 84–85 页图 5.4 及第五章课件第 15、16、19、20 页。用两个固连盘替换不规则刚体，斜视观察两个轨迹平面，俯视比较同一时间内的转角和弧长。半径取 1∶2，轴上点静止。俯视图叠加轨迹，不表示上盘遮挡下盘的实际光学效果。

- [Rotation of Rigid Bodies Around Fixed Axes](https://www.youtube.com/watch?v=6YyCb0qVfPA) 与 [GeoGebra · The axis of a rotation](https://www.geogebra.org/m/tGm9nNZE) 用于比较转轴、转角和观察方向的表达。
- [PhET · Ladybug Revolution](https://clixplatform.tiss.ac.in/softwares/DOER/PhET/en/simulation/rotation.html) 启发了选取不同半径的标记点、同步操纵角度的互动练习。
- [休斯敦美术馆 · Light Space Modulator](https://emuseum.mfah.org/objects/5891/light-space-modulator) 启发了分层金属构件与光线的处理。转盘、刻度及盘面曲线均为原创矢量图，离线运行。

## P06 · 角坐标与角位移

吴百诗《大学物理》上册第 85 页图 5.4 及式（5.3）。把固定平面与随体平面在垂直于轴的截面内分别画成固定零方向与随体指针。从正轴看向原点，逆时针为正。连续角坐标不截断到一圈之内。练习设置相同起止指向及三种转动过程，逐一比较末角坐标与角位移。

- [Rotational Motion and the Angular Description](https://www.youtube.com/watch?v=9DzYWB3XbGE) 用于对照角位置与角位移的引入顺序。
- [Estimating Angles Challenge](https://mrwalkermrwalker.com/apps/estimating-angles/) 启发了从目标刻线出发、先估计后操作的练习。
- [Smithsonian · Persian Planispheric Astrolabe](https://americanhistory.si.edu/collections/object/nmah_997140) 启发了黄铜环、层级刻度和中央指针的造型。表盘为原创矢量图，未使用馆藏图片。两层弧线分别表示第一圈与余角，只编码转角，不以弧长表示路程。

## P07 · 从割线到切线

吴百诗《大学物理》上册第 85 页式（5.4）及第五章课件第 20 页。本页讲定轴转动的有符号角速度。自拟反转例题中，时间以秒、角坐标以弧度计，θ = 2t − t²/2，ω = 2 − t。1 s 与 3 s 的角坐标同为 1.5 rad，瞬时角速度分别为 +1 与 −1 rad/s。角速度的转速换算见教材式（5.5），可在后续例题中使用。

- [OpenStax · Fixed-Axis Rotation](https://www.theexpertta.com/book-files/OpenStaxUniversityPhysicsVol1/UP1_Ch10.%20Fixed-Axis%20Rotation.pdf) 用于对照角速度的定义和量纲。
- [GeoGebra · Tangent Line as Limiting Position of Secant Lines](https://www.geogebra.org/m/WSEQNNJW) 启发了固定左端、收缩取样区间的操作。零间隔时用解析导数绘制切线。
- [Kinematic Graph Matching](https://www.youtube.com/watch?v=NRbtR1OcHwg) 启发了先判断符号、再让表针和图线联动验证的练习。
- [Science Museum Group · Chronophotographic Camera](https://collection.sciencemuseumgroup.org.uk/objects/co18358/chronophotographic-camera) 启发了等时取样的淡影。表盘与曲线以原创 SVG 绘制，未嵌入第三方素材。

## P08 · 反转的那一刻

吴百诗《大学物理》上册第 85–86 页式（5.6）及第五章课件第 20 页。沿用 P07 的运动，θ = 2t − t²/2，ω = 2 − t，α = −1 rad/s²（按国际单位制代入）。ω 在 2 s 时为零，直线斜率仍为 −1。左右转盘回放的是同一刚体的两个时间窗，每段 2 s，等倍率慢放。弧箭头表示转向，弧长随角速率变化，红色表示顺时针，青色表示逆时针。

- [OpenStax · University Physics, Vol. 1](https://upload.wikimedia.org/wikiversity/en/4/4e/Openstax_University_Physics_Volume_1-LR.pdf#page=507) 与 [Physics 11 · Angular Velocity and Angular Acceleration](https://www.youtube.com/watch?v=3lp7fyqNlu8) 用于比较有符号角速度与角加速度的教学表达。
- [PhET · Ladybug Revolution](https://clixplatform.tiss.ac.in/softwares/DOER/PhET/en/simulation/rotation.html) 启发了同时操纵转盘、显示读数的练习，本页将同一次反转分段同步回放。
- [Allen Memorial Art Museum · Rotoreliefs](https://allenartcollection.oberlin.edu/objects/12999/rotoreliefs-optical-discs) 启发了对旋转图案的研究。盘内曲线由原创贝塞尔曲线旋转排布，另加偏心金点标记实际朝向。全页未嵌入外部素材。

## P09 · 同一张唱片，谁跑得更快？

吴百诗《大学物理》上册第 85 页式（5.5）、第 86 页例 5.1 的转速单位及第五章课件第 20 页。以单独的匀速实例处理转速换算与速度大小。固定点半径为 6 cm 和 12 cm。选取每分钟 100/3 转及 45 转两档，按真实转速的四分之一慢放。两档均为理想稳定状态，切换时暂停，未模拟驱动电机的过渡过程。

- [Demonstrating the Directions of Tangential Velocity and Acceleration](https://www.youtube.com/watch?v=rla0iIHEChs) 的唱盘标记实验启发了同时观察不同半径上两个点的设计。
- [Physics Classroom · Circular Motion](https://www.physicsclassroom.com/getattachment/Teacher-Toolkits/Circular-Motion/Circular-Motion-PDF-Version/Circular-Motion.pdf) 收录的转盘互动用于参考转速控制与切向箭头的呈现方式。
- [IVAM · Graphic Jazz](https://ivam.es/en/exposiciones/graphic-jazz-design-and-photography-on-jazz-records-1940-1968/) 的唱片装帧展启发了大字构图、黑色盘面与橙红中心标的色彩关系。盘纹和高光为原创 SVG 示意，没有使用唱片封面、录音、影像或外部图像。

## P10 · 速率不变，加速度就为零吗？

第五章课件第 20 页，承接 P09 的唱片。前两步取 B 点半径 12 cm、转速 45 r/min，按四分之一速度慢放。第三步换用同一位置、相同角速度的三组瞬时数据。以逆时针为正，切向分量有正负，法向加速度给出大小。法向、切向和合加速度的长度均按每 1 m/s² 对应 300 个图形单位绘制。匀速时合矢量与法向分量重合。

- [OpenStax · Uniform and Nonuniform Circular Motion](https://openstax.org/books/university-physics-volume-1/pages/4-4-uniform-and-nonuniform-circular-motion) 用于核对矢量分解和正交关系。
- [UC San Diego · Uniform circular motion](https://ptsai.physics.ucsd.edu/Phys1_Sim_1A_CircularMotionBasic_SimCode01.html) 和 [唱盘演示实验](https://www.youtube.com/watch?v=rla0iIHEChs) 启发了沿轨迹拖动、分步揭示向心分量和比较转速变化的设计。
- [Guggenheim · Several Circles](https://www.guggenheim.org/artwork/1992) 用于研究暗色背景下圆面、边缘与亮色之间的层次。沿用本章自绘唱片，所有矢量和图示均为原创，未嵌入外部素材。

## P11 · 从面积读出角位移

吴百诗《大学物理》上册第 86 页表 5.1 式（5.7）至（5.10），第五章课件第 21 页。初始时刻为 0。图示依次取 ω = 2、ω = 2 + t、ω = 2 − t，数值均用国际单位制。最后一问复用 P08 的反转指针。时间轴以下的区域用斜线标明，避免仅靠颜色辨别正负。

- [OpenStax · Chapter 10 Key Equations](https://openstax.org/books/university-physics-volume-1/pages/10-key-equations) 用于对照恒角加速度公式及适用条件。
- [Angular Displacement vs Time and Angular Velocity vs Time](https://www.youtube.com/watch?v=-EIvABclXfA) 与 [oPhysics 交互图像](https://ophysics.com/k4b.html) 启发了移动时间截线、同步显示累积量的练习。
- [IMMA · Josef Albers, Homage to the Square](https://imma.ie/collection/homage-to-the-square/) 用于研究相邻色块与底色的关系。几何图由本页函数实时计算，未使用第三方图像、音视频或程序代码。

## P12 · 飞轮转了多少圈？

- 吴百诗《大学物理》上册，第 86 页例 5.1。沿用原题数据，加入按初、末转速估算圈数的选择题和中途读数。
- [Rotational Motion: Constant Angular Acceleration](https://www.youtube.com/watch?v=f839QLMo8EQ) 和 [Rotational Motion of a Rigid Body](https://joe-mccullough.com/physics/Physics/Rotation_Rigid_Body.html) 用于对照转动例题和匀加速演示。读数与阴影面积按同一时间计算。
- [Peterson Instrument Co · Design and Print](https://petersoninstrumentco.com/design-and-print/) 用于研究仪表分度、数字排列与指针的层次。表盘、动画和图线均为本页原创，无外部媒体依赖。

## P13 · 换一面看，转盘反转了吗？

- 随课资料《第五章 刚体力学基础 动量矩》第 22–23 页与 [MIT 8.01SC 第 16 章](https://www.ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/mit8_01scs22_chapter16.pdf) 用于核对角速度、右手定则及点速度的叉乘次序。
- [右手定则视频](https://www.youtube.com/watch?v=ESH46M49WC0)、[Rotation Axes](https://math.hws.edu/graphicsbook/demos/c3/rotation-axis.html) 和 [GeoGebra 三维叉乘](https://www.geogebra.org/m/d6n6rk9N) 启发了换面预测和反转验证。让学生在相同位置比较速度箭头。
- [Whitney · Calder, Object with Red Discs](https://whitney.org/collection/works/5977) 用于研究红色圆形与细线的视觉平衡。图形及视角变换由本页独立绘制与计算，不加载外部资源。
