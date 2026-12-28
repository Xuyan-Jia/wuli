# §5.4 动量矩和动量矩守恒定律

## P01 · 沿直线飞过，也有角动量吗？

- 配套课件第 75–78 页。先从直线入手，后续再回到圆与椭圆。对照 [MIT 点粒子角动量](https://learn.mit.edu/video/9514/32-1-angular-momentum-for-a-point-particle?playlist=9328) 和 [Caltech 讲义](https://www.its.caltech.edu/~ph1a/2019sergi_notes/PH1a_10_angular_momentum.pdf)，区分大小和有符号的分量。借鉴[波士顿大学轨道交互](https://www.compadre.org/portal/items/detail.cfm?ID=6856)的同步观测思路，保留相同运动，单独改变参考点。
- 借鉴 [Berenice Abbott 的科学摄影](https://www.metmuseum.org/perspectives/from-the-vaults-berenice-abbott)和 [El Lissitzky 的 Proun](https://www.moma.org/collection/works/65155) 的光迹与几何构成。原创 SVG，无远程素材。背景星点不表示引力源。等间距亮点为质点等时间隔的位置。
- 圆环间距 90 画布单位对应 1 m。运动方向取 +x，屏幕向外为 +z。参考点在轨迹下方时位矢 y 分量为正，因此角动量 z 分量为负。箭长仅在同类物理量间比较。

## P02 · 行星的角动量，能直接用 rp 算吗？

- 配套课件第 75–76 页。对照 [PhET 开普勒定律](https://phet.colorado.edu/en/simulations/keplers-laws)、[NASA Kepler Orrery III](https://science.nasa.gov/resource/kepler-orrery-iii/) 和[双体轨道演示](https://xorpheous.itch.io/two-body-orbital-motion-demo)，用等时标点、时间滑块和同步读数观察一条轨道。固定太阳，行星视为质点，忽略其他天体，图中天体大小不按比例。
- 借鉴[丢勒天图](https://www.metmuseum.org/art/collection/search/358366)的边缘刻度和[莫霍利－纳吉摄影作品](https://www.moma.org/collection/works/54326)的明暗层次。图形均为原创 SVG，不加载外部媒体。
- 椭圆偏心率 0.6，长半轴在图中为 320。解开普勒方程后用切向速度单位向量投影求垂足。速度以平均角速度乘长半轴为单位。相对读数分别除以近日点动量、垂距及其乘积，色条满量程均为四倍。周期压缩为 14 秒。

## P03 · 角动量的方向，怎么看？

- 配套课件第 77–79 页。参考 [3Blue1Brown 的叉积几何解释](https://www.3blue1brown.com/lessons/cross-products/)、[GeoGebra 三维叉积](https://www.geogebra.org/m/d6n6rk9N)、[MIT TEAL 点积与叉积](https://web.mit.edu/viz/EM/visualizations/vectorfields/DotCrossProduct/CrossProduct/crossProd.htm) 和[右手定则](https://physicsbook.gatech.edu/Right-Hand_Rule)。先认面积，再翻转动量，最后保持两矢量垂直并同步转动。
- 参考 [Naum Gabo 的空间线构成](https://www.moma.org/collection/works/81917) 与 [Josef Albers 的几何作品](https://www.metmuseum.org/art/collection/search/373093)。用一组随向量变化的平行丝线表达面积，珊瑚红表示法向。原创 SVG，无外部素材依赖。
- 俯视时取屏外为正，斜视时正法向投向画面上方。位矢与动量使用各自的图示比例尺，斜视正交投影把平面纵坐标缩为 0.53 倍。圆周运动示意一周十秒。

## P04 · 开普勒第二定律

- 配套课件第 80–81 页。从 [NASA 等时区域示意](https://imagine.gsfc.nasa.gov/descriptions/kepler2.html)、[内布拉斯加大学课堂预测题](https://astro.unl.edu/classaction/questions/renaissance/ca_renaissance_kepler2nd.html)与 [PhET 开普勒定律](https://phet.colorado.edu/en/simulations/keplers-laws)提取等时比较、先猜再验证和可变时长的教学方法。第二幕切向位移为放大示意，其他扇形使用椭圆弧。
- 参考 [Kendall 星图集](https://www.metmuseum.org/art/collection/search/352440) 的刻线与星点。原创 SVG 用冷暖两色区分两段轨迹，内部细线等分时间。空心圆为起点，实心圆为终点。
- 沿用 P02 的轨道求解器。由扇形两端位置还原偏近点角，分别计算各自的焦点扇形面积占比 [ΔE − e Δ(sin E)] / (2π)。开普勒方程本身包含等面积关系，交互用于展示；物理推导由中心力矩为零和面积速度公式给出。

## P05 · 穿孔拉绳

- 原课件第 82–83 页。参考 [MIT 气垫桌演示 B106](https://www.youtube.com/watch?v=ALdcbZYlOs4) 的装置及 [oPhysics](https://ophysics.com/r9a.html) 的守恒量对照方法。这里用手控制绳长，张力随时间改变。小球质量为 1 kg，忽略摩擦。
- 参考 [MIT Museum 的 Berenice Abbott 物理摄影展](https://arts.mit.edu/wp-content/uploads/2014/07/ABBOTT-PRESS-RELEASE-MIT1.pdf) 和 [Duchamp 光学圆盘](https://www.moma.org/collection/works/69630)。用等时间隔的球影呈现变速，刻度环帮助比较转角。图与动画为原创 SVG，无联网依赖。
- 收绳历时 4 s。令 u=t/(4 s)，q=1+3u²(3−2u)，半径为 1/√q 米，角速度为 1.6q rad/s，积分得角位置。初末径向速度为零，过程中拉力大小 m(rω²−r″) 始终为正。箭头只表示方向。频闪图展示守恒模型，读数为模拟值。

## P06 · 质点的角动量定理

- 原课件第 84–86 页。参考 [MIT OCW 关于参考点的讲解](https://www.ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/resources/the-definition-of-the-angular-momentum-of-a-particle-with-respect-to-a-moving-reference-point/)、[GeoGebra Moment 2D](https://www.geogebra.org/m/Ewh5bfEE)、[PhET Torque](https://phet.colorado.edu/en/simulations/torque) 和 [The Physics Classroom 力矩活动](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Balance-and-Rotation/Torque-and-Rotation/Exercise/TorqueAndRotation.pdf?lang=en-US)。把控制变量、寻找零力矩、判断方向组合为一次课堂实验。
- 参考 [El Lissitzky 的 Proun 石版画](https://www.moma.org/collection/works/65155) 及[古根海姆博物馆《构图八号》教学材料](https://www.guggenheim.org/wp-content/uploads/2019/12/guggenheim-teaching-materials-permanent-collection.pdf)。以纸色、朱红和墨绿区分底面、力与动量，用排线表达叉积面积。原创 SVG，无外部资源请求。
- 末幕保持 r=2 m、F=3 N，改变力的方向。按数学正向计角，屏幕纵坐标反向。面积按两个比例尺换算，正负由方向决定。弧形刻线为方向参考。每次操作比较同一位置的瞬时力矩。

## P07 · 陨石掠过恒星

- 配套课件第 87–90 页。用 [Orbital Mechanics & Astrodynamics 的双曲轨道几何](https://orbital-mechanics.space/the-orbit-equation/hyperbolic-trajectories.html) 核对瞄准距离与近心距。参考 [PhET 引力与轨道](https://phet.colorado.edu/en/simulations/gravity-and-orbits) 的变量控制和 [ʻOumuamua 轨迹对照动画](https://www.youtube.com/watch?v=imKjVEVq_vs) 的双线比较。本页以虚线表示入射渐近线，实线表示仅受万有引力时的轨道。
- 参考 [Hubble 拍摄的 2I/Borisov](https://science.nasa.gov/asset/webb/interstellar-comet-2iborisov-hubble/) 的亮度层次与 [Burritt 星图集](https://www.loc.gov/static/classroom-materials/understanding-the-cosmos-changing-models-of-the-solar-system-and-the-universe/documents/stars.pdf) 的细线构图。原创 SVG，光迹表示刚经过的路径，星点为示意背景。无外部媒体依赖。
- 以 a=GM/v₀²、v₀ 和 a/v₀ 为单位，记 B=b/a，e=√(1+B²)。在近心方向与切向组成的正交基底内，位置为 (e−cosh H, B sinh H)。旋转至从左向右入射，按 t=e sinh H−H 求解双曲偏近点角 H。守恒量测试由位置差分求速度，包含全部 151 档瞄准距离。模型忽略恒星反冲和两者半径。

## P08 · 斜棒的角动量

- 原课件第 91–95 页。参考 [MIT 工程动力学例 3b](https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/resources/example-3b-computing-external-and-internal-structural-torques-using-dh-dt-angular-momentum-vector-not-aligned-with-the-axis-o/) 和 [Fowler 定轴转动](https://phys.libretexts.org/Bookshelves/Classical_Mechanics/Graduate_Classical_Mechanics_%28Fowler%29/24%3A_Motion_of_a_Rigid_Body_-_the_Inertia_Tensor/24.02%3A_Rotation_of_a_Body_about_a_Fixed_Axis)。借鉴 [oPhysics 转动惯量实验](https://www.ophysics.com/r5.html) 的控制变量方法，用半周前后的侧视图分离水平分量与轴向分量。
- 参考 [Calder 的 Red Gongs](https://calder.org/works/hanging-mobile/red-gongs-1951-2/) 与 [Gabo 的空间线构成](https://www.moma.org/collection/works/81917)，用暖色金属杆和细线呈现转动扫出的双锥面。原创 SVG，侧视正投影，无联网依赖。
- 设倾角 α 相对水平面，轴向角速度为正。以过中点且垂直于棒的轴的转动惯量乘角速度为单位，两个时刻的总角动量分量为 (∓sinα cosα, 0, cos²α)。单质元与全棒分别用独立的箭长比例尺。滑块切换安装倾角，不模拟改变倾角的瞬态过程。

## P09 · 反向力矩与冲量矩

- 原课件第 96–97 页。参考 [MIT OCW Angular Impulse](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-11-angular-momentum/34-3-angular-impulse/)、[Simistry 角动量交互](https://simistry.app/ap-physics-1/angular-momentum) 与 [Physics Classroom 转动活动](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Balance-and-Rotation/Torque-and-Rotation/Exercise/TorqueAndRotation.pdf?lang=en-US)。把预测、面积累积和转速读数放在同一时间轴上。
- 参考 [Cooper Hewitt 馆藏解读中的 Herbert Bayer 信息图](https://www.cooperhewitt.org/2019/11/25/herbert-bayer-master-of-the-universe/) 的几何构图。两种色块分别叠加斜线和网点，黑白投影也能区分符号。原创 SVG，无外部媒体依赖。
- 飞轮转动惯量为 1 kg·m²。时间用秒，令 u=max(t−2,0)，角位移为 t+t²−2u² 弧度。力矩在 2 s 时突变，虚线标示跳变。取样每隔 0.01 s，以梯形积分独立核对角位移。最终转过 12 rad，角速度恢复初值。

## P10 · 生熟鸡蛋的停转实验

- 配套课件第 98–100 页。参考 [Exploratorium 实验](https://annex.exploratorium.edu/cooking/eggs/activity-spin.html)、[Ingenium 课堂活动](https://ingeniumcanada.org/sites/default/files/2020-06/Try_this_out_eggsperiments_spin_test.pdf)、[按停与释放视频](https://www.youtube.com/watch?v=7LGi-Dlb8Vs) 与 [oPhysics 双转子模拟](https://ophysics.com/r9a.html)。借鉴先预测、按停后快速释放与改变耦合时间的观察方法。
- 参考 [MoMA《Still Life with Egg and Twine》](https://www.moma.org/slideshows/37/691) 的静物光影。用并列构图、红色壳标与白色内部标记对比运动。剖面为原创 SVG 教学示意，不按真实蛋内结构比例绘制。
- 理想化模型将生蛋分成同轴的壳和内部等效转子，惯量份额分别为 0.2 与 0.8，初角速度 3 rad/s。瞬时按停壳，保持期间液体角速度按 1 s 时间常量指数衰减。释放后忽略外力矩，以正比于相对角速度的黏滞力矩耦合，角速度差按 0.2 s 时间常量衰减。数值仅为教学示例。读数独立四舍五入，白点表示等效转子方位。演示在释放后 2 秒定格。

## P11 · 双配重转盘

- 原课件第 99–100 页。参考 [Weber State 双手持重物转台演示](https://physics.weber.edu/amiri/physicsvideos/part1/angular_momentum/default.asp)、[GeoGebra 转动惯量实验](https://www.geogebra.org/m/u3VWRUqy) 和 [oPhysics 角动量模拟](https://ophysics.com/r9a.html)，将半径控制、运动观察与总角动量读数联动。
- 沿用章首页配重转盘的设计。参考 [大都会艺术博物馆星盘教学图](https://www.metmuseum.org/-/media/files/learn/for%20educators/publications%20for%20educators/islamic%20teacher%20resource/unit4.pdf) 的黄铜刻度与 [MoMA 收藏的旋转圆盘影片](https://www.moma.org/collection/works/304633)，以刻度和单个红标对比转速。原创 SVG，无外部请求。
- 轴承无摩擦，忽略空气阻力。机构与转盘的转动惯量固定，两个配重视为质点。自动收拢或展开用两秒，静止端点之间按三次函数插值。利用角动量守恒得到瞬时角速度，再按时间积分绘制。转动动能只包含切向运动，比较的两个端点均无径向运动。

## P12 · 自由陀螺与唐代香囊

- 配套课件第 101–103 页。参考 [爱荷华大学陀螺演示](https://instructional-resources.physics.uiowa.edu/1q5070-gyroscopes)、[常平架演示视频](https://www.youtube.com/watch?v=oj7v3MXJL3M) 和 [Falstad 对称陀螺模拟](https://falstad.com/top/directions.html)。仅讨论固定质心、无合外力矩、初始绕对称轴纯自转的情形。模型只倾转外框的一条支承轴，慢放不代表实测速率。
- 对照 [大都会艺术博物馆唐代球形香炉](https://www.metmuseum.org/art/collection/search/49560) 与 [科学博物馆藏钢制黄铜陀螺仪](https://collection.sciencemuseumgroup.org.uk/objects/co56130/gyroscope-with-geared-rotation-mechanism)。借鉴金属光泽、同心结构和铆钉细节，采用原创 Canvas 正投影示意，未嵌入馆藏照片。香囊省略外壳，环架与香盂按教学需要简化。
- 仅比较结构及力学机制。未采用原课件中缺少确证的器物传承和人物归属。设香盂连同载荷的重心低于支点，静止平衡时盂口水平。偏斜图取正视剖面，重力作用线与支点的横向距离为力臂。末幕不模拟快速晃动、阻尼瞬态或框架锁定。

## P13 · 摩托车飞跃

- 配套课件第 104 页。参考 [普渡大学 Bike jumping and angular momentum](https://www.purdue.edu/freeform/me274/course-material/animations/bike-jumping/)、[MIT 车轮角动量演示](https://www.youtube.com/watch?v=iaauRiRX4do) 与[西北大学角动量机器人](https://hades.mech.northwestern.edu/index.php/Conservation_of_Angular_Momentum_Locomotion_Robot_%28Fluffbot%29)。将后轮自转和车身俯仰分开观察，同一时刻切换三种条件。
- 参考 [越野摩托腾空照片](https://commons.wikimedia.org/wiki/File:Motocross_jumper.jpg)、[Cooper Hewitt 运动图形设计](https://www.cooperhewitt.org/2017/12/29/faster-higher-stronger/) 和 [MoMA Automania](https://press.moma.org/wp-content/uploads/2021/06/2-MoMA_Automania_Checklist_FINAL.pdf) 的几何剪影、动势和斜线构图。原创矢量绘图，未嵌入外部媒体。
- 模型参数用于教学。侧视地面系中逆时针为正，初始前后轮角速度均为 −36 rad/s，后轮角加速度取 −20、0 或 +20 rad/s²，I/J=1/55，前轮自由转动。骑手姿势固定，忽略空气力矩、发动机内部转件和悬架运动。质心轨迹按 g=9.8 m/s² 绘制，车与人放大示意，播放速度为实际时间的四分之一。仅模拟 1.40 s 腾空片段，不推断落地结果。

## P14 · 从直线到转轴

- 原课件第 105 页。参照 [OpenStax 10.3](https://openstax.org/books/university-physics-volume-1/pages/10-3-relating-angular-and-translational-quantities)、[MIT 转动动能视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-10-rotational-motion/29-1-kinetic-energy-of-rotation/)、[PhET 旋转模拟](https://phet.colorado.edu/en/simulations/rotation) 和 [The Physics Classroom 力矩活动](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Balance-and-Rotation/Torque-and-Rotation/Exercise/TorqueAndRotation.pdf?lang=en-US)。以飞轮上的跟踪点显示转角，用同一时钟对照两个独立系统的运动。左侧标尺大格为 1 m。
- 构图参考 [El Lissitzky，Proun 1 A](https://www.moma.org/collection/works/165512) 中几何体与线条的组织。滑块、飞轮、刻度与版纹均为原创 SVG，动画由解析式驱动，不依赖外部素材。

## P15 · 细棒与滑块

- 配套课件第 106–109 页。区分题干的离地高度 H 与原解末式的上升量 Δh，明确碰撞时对轴的外力冲量矩近似为零。参考 [MIT 角冲量视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-11-angular-momentum/34-3-angular-impulse/)、[转杆模拟](https://osp.berry.edu/rodSimNoFriction.html) 和 [PhET 碰撞实验室](https://phet.colorado.edu/en/simulations/collision-lab)，把连续摆落与瞬时碰撞分开，设置三种滑行距离供课堂预测。
- 视觉研究参考大都会博物馆收藏的 [马雷连续摄影](https://www.metmuseum.org/art/collection/search/265094) 和 [飞鸟运动研究](https://www.metmuseum.org/art/collection/search/286544)。原创 SVG 使用深色底片与等时残影。摆落采用速度 Verlet 法积分，时间单位为 √(ℓ/g)，碰后端点位置按解析式绘制。图中滑块以右下角为质点位置，末两步的两个极值位置通常不同时出现。

## P16 · 冲击摆

- 原课件第 110–112 页。改用小球嵌入均匀细杆的模型。参考 [PASCO 冲击摆实验手册](https://cdn.pasco.com/product_document/Ballistic-Pendulum-Manual-ME-6830.pdf)、[GeoGebra 冲击摆](https://www.geogebra.org/m/cCjT8U5y)、[PraxiLabs 实验演示](https://www.youtube.com/watch?v=cpV3-prvd3o) 与 [PhET 碰撞实验室](https://phet.colorado.edu/en/simulations/collision-lab)。将实验改成固定最大摆角、移动撞击点的反推演示。碰撞前仅显示水平匀速入射的局部示意，碰后用速度 Verlet 积分计算首个摆动极值。
- 参考英国科学博物馆集团的[黄铜象限仪](https://collection.sciencemuseumgroup.org.uk/objects/co56804)和大都会博物馆的[平面星盘](https://www.metmuseum.org/art/collection/search/451699)，以黄铜、深绿和朱红区分杆、角刻度与质量点。原创建模与 SVG 绘制，无外部媒体依赖。

## P17 · 杆端的弹性碰撞

- 原课件第 113–115 页。与上一页的完全非弹性碰撞对照。参考 [MIT 碰撞课程视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/pages/week-9-collision-theory/26-1-momentum-in-collisions/)、[香港中文大学冲击问题](https://www.phy.cuhk.edu.hk/elearning/physproblems/Rotational_motion/Center_of_percussion/Solution.pdf) 与 [PhET 碰撞实验室](https://phet.colorado.edu/en/simulations/collision-lab)，将杆端切向等效质量作为判断球速度方向的依据。
- 视觉参考 [Moholy-Nagy 的摄影作品](https://www.moma.org/collection/works/54349) 与 [Edgerton 的频闪摄影](https://www.metmuseum.org/art/collection/search/281772)。从俯视球台的直线标记与轴心刻度辨认球路和杆端圆弧。原创 SVG，未引入在线依赖。
- 以半杆长 R 和入射速率为单位。三组分别取 M/m = 1、3、9，显示相同时长。球和杆的接触按瞬时正碰处理，忽略转轴摩擦、球的自旋与杆宽。

## P18 · 飞轮与摩擦离合器

- 原课件第 116–117 页。保留双飞轮的初始转速、惯量和同步转速问题。参考 [How a Car Works 离合器示意](https://www.howacarworks.com/basics/how-a-car-clutch-works)、[oPhysics 交互模拟](https://ophysics.com/r9a.html) 和 [EPFL 转动动能课程](https://graphsearch.epfl.ch/en/lecture/0_h76k0dsa)。用相同初态、两档滑动摩擦力矩对照同步时间和内能增量。
- 借鉴 [Charles Sheeler《Wheels》](https://www.moma.org/collection/works/44523) 与[英国科学博物馆的离合装置模型](https://collection.sciencemuseumgroup.org.uk/objects/co39375)的机械轮廓和轴向构图。原创 SVG，按各轮角速度积分驱动轮辐与标记点，无外部媒体依赖。
- 为演示接合过程，假定滑动摩擦力矩为常量，忽略轴承损耗、离合器自身惯量和对外传热。显示时间为物理时间，动画四倍慢放。总动能与内能增量之和不变。同步前后摩擦力矩分段计算。

## P19 · 在转盘上走一圈

- 采用人沿均匀圆盘上固定半径行走的模型。教学研究参考 [弗吉尼亚大学角动量讲义](https://galileoandeinstein.phys.virginia.edu/142E/10_1425_web_ppt_pdfs/10_1425_web_Lec_22_MoreAngularMomentum.pdf)、[转台演示](https://www.youtube.com/watch?v=fwAjPOR28J0) 和 [克拉科夫科技博物馆旋转体验](https://www.mit.krakow.pl/en/physics-merry-go-round/)。同一时刻切换地面与转盘视角，分别追踪盘上起点和地面基准。
- 参考 [Sonia Delaunay《Colored Rhythm》](https://www.moma.org/collection/works/38196) 的圆形色块节奏和 [George Bickham 的小步舞图解](https://www.metmuseum.org/art/collection/search/334060)。原创 SVG 与解析式动画，无外部运行依赖。
- 图示取 M=135 kg、m=60 kg、r/R=0.75。视角切换相当于对全图减去观察者转角。人按质点处理，步态示意不参与动力学计算。红、蓝弧线均为对地累计转角。

## P20 · 中子星的自转与脉冲

- 原课件第 122–123 页。沿用理想化内核参数，将频率与角速度分列。参照 [NASA 中子星介绍](https://science.nasa.gov/universe/stories/quick-reads/neutron-stars-are-weird/)、[NASA 脉冲动画](https://svs.gsfc.nasa.gov/10582)、[NASA 伽马射线可视化](https://svs.gsfc.nasa.gov/20136) 和 [Pulsar Lab](https://099c.co.uk/pulsar-lab/)，让学生切换视线，观察周期信号的出现与消失。
- 构图与冷暖配色参考 [Chandra 船帆座脉冲星图像](https://chandra.harvard.edu/photo/2013/vela/vela_hand.pdf) 和 [NASA X 射线灯塔动画](https://science.nasa.gov/photojournal/beacons-of-x-ray-light-animation/)。自主绘制星体、偶极场线和波束，图像与信号均为模型演示，不是观测数据。
- 磁倾角 48°，双极辐射，波束半角 12°。以三维磁轴和视线的夹角计算相对强度，平面投影重合不保证收到辐射。信号曲线略去传播时延与噪声。为便于观察，将示例周期放慢至 2.88 秒。

## P21 · 飞船怎样停止自转

- 配套课件第 124–128 页。参考 [NASA Dawn 导航与姿态控制](https://science.nasa.gov/mission/dawn/technology/navigating/)、[ESA 飞船姿态动画](https://www.esa.int/ESA_Multimedia/Videos/2023/06/Orion_dance_with_Esprit) 和 [Spacecraft Flight Simulator](https://paoloarguelles.com/space/index.htm)。把原题改为三档定时关机演示，比较关机后的转向、角速度与朝向。
- 视觉参考 [NASA Orion 资料图](https://www.nasa.gov/wp-content/uploads/2026/01/a2-reference-guide-012825.pdf#page=101) 与 [JPL Earth 海报](https://www.jpl.nasa.gov/images/earth-jpl-travel-poster/)。原创 SVG，采用轴向视图，喷流和推力随飞船转动，地球边缘及刻度提供固定方向参照。未嵌入第三方资源。
- 近似忽略排气导致的惯量变化与喷口随船运动的速度，不计外力矩和压差推力。总质量流量 2 kg/s。模型用 8/3 s 作为临界关机时间，2.67 s 仅为四舍五入后的读数。

## P22 · 陀螺的进动

- 配套课件第 129–131 页。参照 [OpenStax University Physics Vol. 1 §11.4](https://www.theexpertta.com/book-files/OpenStaxUniversityPhysicsVol1/UP1_Ch11.%20Angular%20Momentum.pdf#page=27)、[MIT 自行车轮陀螺实验](https://www.youtube.com/watch?v=8H98BgRzpOM) 与 [Falstad 对称陀螺模拟](https://falstad.com/top/directions.html)，将演示改为固定支点、等时比较的双速实验。
- 参考 [Die Neue Sammlung 收藏的 Hirschfeld-Mack 彩色陀螺](https://www.die-neue-sammlung.de/en/objekt/colour-spinning-top-2/?tpid=36721)，以同心色环和单根金色刻线辨认自转，轴端轨迹显示进动。程序原创绘制，未引入外部素材或脚本。
- 采用高速对称陀螺慢进动模型。无量纲进度为 t，自转倍率为 k，欧拉自转角增量为 32πkt，方位角增量为 πt/k。两次演示均为 8 秒。只比较相对角速度，不拟合实物；一般释放条件下还会发生章动。

## P23 · 骑车过弯与静摩擦

- 对应配套课件第 132 页。参考 [伊利诺伊大学 Physics Van 关于骑车内倾的讨论](https://van.physics.illinois.edu/ask/listing/14948)、[Cycling Canada 公路骑行教学手册](https://cyclingcanada.ca/wp-content/uploads/2014/11/EN_Road-Skills-and-Tactics_Final.pdf#page=140) 和 [双质量滑板自行车实验视频](https://www.youtube.com/watch?v=YdtE3aIUhbU)。区分过弯的横向受力与自行车的自稳定性，后者不在本页推导范围内。
- 构图取意于 [Poster House 装饰艺术海报图录中的 Cycles Brilliant](https://posterhouse.org/wp-content/uploads/2023/04/PH_Exh_Deco_Archive-1.pdf#page=5)。山脊、弯道、背视骑手及受力图均为原创 SVG，未嵌入第三方素材。
- 图中车身姿态按 PC 与竖直线的夹角旋转。直立对比时同一比例缩短全部力箭头，防止共线箭头重叠。末步按所需静摩擦力作图，超过极限后不模拟打滑轨迹。参数仅供课堂建模。

## P24 · 轮船转向时的轴承载荷

- 对应配套课件第 133 页船舶案例。参照 [MRCET 机械动力学讲义](https://mrcet.com/downloads/digital_notes/ME/II%20year/Dynamics%20of%20Machinery.pdf#page=30)、[船舶回转效应教学视频](https://www.youtube.com/watch?v=esrF3MY5c8o) 与 [Gyroscopic Precession Lab](https://www.azrscorp.com/quickfix/simulations/gyroscope-precession-lab/)，将左右转、直航与两种转子自转方向组合成六种可比较的工况。
- 造型参考 [格林尼治皇家博物馆 Parsons 船用汽轮机转子](https://www.rmg.co.uk/collections/objects/rmgc-object-534219) 与 [索菲亚王后博物馆收藏的 Cassandre 海报 Normandie](https://www.museoreinasofia.es/en/collections/artwork/normandie/)。原创 SVG 示意，不按实船比例，未复制馆藏图像。
- 船首为 x 正向，左舷为 y 正向，竖直向上为 z 正向。左转且自转角动量向前时，转子所受力矩指向左舷。轴承对转子施加前下后上的力偶，转子对轴承施加前上后下的力偶。俯视图始终以船首向右展示瞬时方向，各类矢量采用独立比例。

## P25 · 电子自旋的拉莫尔进动

- 配套课件第 133 页的微观延伸。参照 [得州大学量子力学讲义 Spin Precession](https://farside.ph.utexas.edu/teaching/qmech/Quantum/node91.html)、[MIT 8.05 第 16 讲](https://www.youtube.com/watch?v=TUenwZezzdk) 与 [Bloch 交互演示](https://mbolding.github.io/bloch/index.html)。用三组独立的静磁场实验比较相同初态、相同时间下的转角。
- 视觉参考 [Moholy-Nagy 的 Space Modulator](https://www.guggenheim.org/artwork/2987) 和 [Gjon Mili 的光绘摄影](https://artsandculture.google.com/asset/picasso-drawing-with-light/SwFEZ4qdWNdVlQ?hl=en)。球面、锥面、光迹与矢量均为原创 SVG，未嵌入外部资源。
- 纯态、均匀恒定磁场、无弛豫。只保留自旋塞曼项。取电子带符号的旋磁比为负，自旋期望值按右手规则绕正向磁场进动。以原场周期为单位，时间 t 对应的方位角增量为 2πt 乘以带符号的场强比。显示时间放慢到每个原场周期 8 秒。磁矩和角动量用不同标度。

## P26 · 第五章回顾：两种制动过程

- 原创等时制动对照实验。参考 [曼彻斯特大学转动讲义](https://personalpages.manchester.ac.uk/staff/david.d.apsley/lectures/mechanics/rotation.pdf#page=21)、[PhET Torque 模拟](https://clixplatform.tiss.ac.in/phet/en/simulation/torque.html) 和 [车轮角动量课堂演示](https://www.youtube.com/watch?v=BcjOxVJyu8w)，以同一时间轴比较制动力矩、角速度和动能。
- 视觉参考 [Smithsonian 馆藏 Müller-Brockmann 的贝多芬海报](https://collections.si.edu/search/detail/edanmdm%3Achndm_2019-22-6) 的同心弧线与 [瑞士相机博物馆的运动分解展](https://www.cameramuseum.ch/en/discover/permanent-exhibition/the-century-of-the-film/breaking-down-movement/) 的等时观察。轮缘累计弧、指针与曲线均由原创 SVG 和解析模型生成。
- 模型取初角速度 π rad/s、停车时间 3 s。以 u=t/T 表示进度，两轮制动力矩大小分别为峰值的 1−u 和 u 倍。回归测试对两种过程分别检验角速度、角加速度以及全程的角冲量和制动功。
