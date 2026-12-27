# 第四章　冲量和动量

本章入口已登记。§4.1 已有 P01–P06，§4.2 已有 P01–P08，§4.3 已有 P01–P06，§4.4 已有 P01–P12（选学），P12 为全章小结。全章 32 页，153 步。教材印刷页 65–80，分节起页依次为 66、69、71、76。课件目录沿用教材题名。参考课件和校习题册保留在私有资料空间。

## 入口演示

先问两盘的中点会不会转弯，再点“显示质心”，重播时观察连心线。用时间轴在接触时刻前后比较。盘心残影每隔一个模拟时间单位采样，时间轴中点为接触瞬间。画面是理想模型，配色和圆形刻度为视觉设计，不表示真实实验的测量值。

水平面上等质量光滑圆盘，合外力为零，完全弹性碰撞。按屏幕坐标，碰前速度为 (60, 0) 与 (0, 0)，沿连心线交换法向分量，碰后为 (30, 30) 与 (30, −30)。速度单位为图中长度单位除以模拟时间单位。质心速度保持 (30, 0)。弹性决定本例的出射角，质心匀速运动只需要合外力为零。盘心间距在接触时为 78，与两盘半径之和一致。

## 图像与设计参考

封面与交互图共用原创矢量图 assets/impact.svg。下列资源供教学与构图研究，未嵌入外部图片、代码或视频。

- [OpenStax，二维碰撞](https://openstax.org/books/college-physics-2e/pages/8-6-collisions-of-point-masses-in-two-dimensions)　核对等质量斜碰的速度关系。
- [PhET，Collision Lab](https://phet.colorado.edu/en/simulations/collision-lab)　参考分离显示观测量的交互，先观察两盘，再显示质心。
- [气垫桌上的双盘碰撞](https://www.youtube.com/watch?v=HoxuSNvO7Fc)　采用俯视观察。
- [Harold Edgerton，Bouncing Golf Ball, Multiflash](https://spencerart.ku.edu/art/collections-online/object/15675)　以等时间隔的残影表现速度。
- [Vasily Kandinsky，Several Circles](https://www.guggenheim.org/artwork/1992)　参考深色画面上冷暖圆形的叠置与明度关系。

## §4.1 P01　峰值力越大，球的末速越大吗？

教材印刷第 66 页式（4.1）至（4.4）及图 4.2，参考课件第 2、4–7 页。借用校习题第四章第 2 题的抛物线力模型，另设两次击球条件。这里只比较速度，原题的时间原点、质量、峰值和初速度条件留给后面的练习，不能用这里的数值作为原题答案。

- 先选甲、乙或一样快。请学生给出理由，特别是他们读了横轴上的哪些信息。
- 播放或拖动时间轴，两次独立的击球都从接触开始计时。2 ms 时甲已得到 4.00 N·s，乙约为 1.04 N·s。这时谁更快？6 ms 时再比较。显示保留两位小数，接近终点可能提前显示相同的舍入值。
- 取惯性系。球质量不变，两次初速度均为零，比较的是合力沿 x 轴的冲量。最后一步给出标量关系，追问若初速度不同还能否断言末速相同。后续推导矢量式、分量式和平均力时需强调负面积及方向。

图线为原创解析模型。时间 t 用 ms，峰值 P 用 kN，接触时长 T 用 ms。接触期间令 u=t/T，则 Fₓ=4Pu(1−u)，冲量 Iₓ=PT(2u²−4u³/3)。接触后力为零，冲量保持在 2PT/3。甲的 (P,T) 为 (3,2)，乙为 (1,6)。同样的峰值与时长乘积仅在本例相似波形下足以判断面积。图中 1 kN·ms = 1 N·s。

### 教学与美术参考

- [验证动量定理（变力）](https://enjoyphysics.cn/Article3047) 与 [Vernier 实验视频](https://www.vernier.com/video/impulse-and-momentum-with-guided-inquiry/) 提供传感器图线、选区积分和先预测再验证的思路。
- [Impulse Lab](https://thephysicsaviary.com/Physics/Programs/Labs/ImpulseLab/index.html) 与 [Egg Drop](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Momentum-and-Collisions/Egg-Drop/Egg-Drop-Exercise/EggDropInteractive.pdf?lang=en-US) 启发将峰值与作用时长分开观察。[OpenStax §8.2](https://openstax.org/books/college-physics-2e/pages/8-2-impulse) 供对照冲量与动量变化。
- [科学博物馆的示波器摄影装置](https://collection.sciencemuseumgroup.org.uk/objects/co8776604/oscilloscope-camera) 和 [杉本博司摄影展](https://hirshhorn.si.edu/exhibitions/hiroshi-sugimoto/) 启发双迹光线与统一水平基准的构图。未复制第三方素材。

## §4.1 P02　速率不变，冲量就为零吗？

教材第 66 页式（4.1）至（4.3），原课件第 2、4–7 页。把圆周运动简化为匀速转过四分之一圈，单独考察方向变化。

1. 先让学生判断。圆弧是动量矢量端点的轨迹，原点是动量零点。请学生用手比出从初动量端点到末动量端点的方向。
2. 拖动白色动量箭头的角度，观察橙色切向箭头。橙色只标合力方向，不能用它的长度读力值。
3. 依次选 2、4、8 段。每条弦对应一段时间的准确冲量。追问为什么增加分段数也不改变总冲量，引导学生指出相邻两段共享的中间动量在求和时抵消。
4. 显示总冲量。初末动量垂直，故大小为 √2 mv。追问若转过完整一圈，合力始终不为零，总冲量又是多少？末动量回到初动量，总冲量为零。

### 教学与美术参考

- [MIT 经典力学课程](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/15/) 与 [OpenStax §9.2](https://openstax.org/books/university-physics-volume-1/pages/9-2-impulse-and-collisions) 供对照矢量积分。[PhET 矢量加法](https://phet.colorado.edu/en/simulations/vector-addition) 启发把首尾相接的操作与合矢量的显示分开。
- [莫霍利－纳吉](https://www.guggenheim.org/artwork/2983) 的几何构图和 [加博的雕塑](https://www.moma.org/documents/moma_catalogue_3228_300062058.pdf) 启发用细线形成半透明扇面，让弧、弦和切线各有用途。图形和动画均由本节代码绘制，无远程素材依赖。

## §4.1 P03　合力反向，物体就掉头吗？

承接教材第 66 页和原课件第 4–7 页。沿固定坐标轴取合力分量，区分带符号面积与几何面积。原创理想模型，按 SI 制代入数值，0 ≤ t ≤ 4，Fₓ = 4 − 2t，Iₓ = 4t − t²，pₓ = 1 − (t − 2)²。质量恒定。

1. 请学生投票判断第 2 秒末的运动方向，并预报掉头次数。
2. 两个三角形分别给出 +4 和 −4 N·s。四秒后速度复原，能否据此判断中途一直向左？
3. 先看第 2 秒末，再复位播放。拖到 1、2、3 秒逐个读数。力变号时动量取极大值，动量过零并变号时小车掉头。时间步长 0.1 s，两图使用同一时刻。
4. 将两个过零点与力图对照。追问整个时段的平均合力，以及仅知道平均合力能否判断掉头次数。

### 教学与美术参考

- [力与时间图像习题视频](https://www.youtube.com/watch?v=Bv9ry123zck) 和 [GeoGebra 积分与面积](https://www.geogebra.org/m/bnKJTM3Z) 启发分区计算并对照有向面积。
- [oPhysics 一维碰撞](https://www.ophysics.com/e2.html) 与 [Egg Drop](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Momentum-and-Collisions/Egg-Drop/Egg-Drop-Exercise/EggDropInteractive.pdf?lang=en-US) 启发先预测再暂停检验。
- [阿尔伯斯色彩实验](https://www.albersfoundation.org/news/new-book-interacting-with-color-a-practical-guide-to-josef-alberss-color-experiments) 启发以同面积、不同颜色和纹理的三角形表现符号差异。所有图形和动画均为本节原创。

## §4.1 P04　用恒力替代变力，能保留什么？

承接原课件第 12 页的平均力概念。以三角形合力脉冲建立模型，再进入第 12–15 页重锤例题。比较同一地面惯性系中初动量相同的两次实验。

1. 读横纵轴，利用 1 kN·ms = 1 N·s，求出 6 ms 内冲量 9 N·s。
2. 将恒力从 0 调至 3 kN，寻找等面积位置。请学生说明为什么不能把首末两个力值直接平均。
3. 让学生指出金色两角如何补足青色上部。相同时间内保持冲量的恒力为平均力。1.5 kN 恰为本例峰值的一半，这个比例取决于波形。
4. 固定底边和高度，切换峰值时刻。预测在第 3 ms 末哪个球动量的 x 分量更大。设峰值时刻数值为 a，时间按 ms，力按 kN。若 a ≥ 3，前半段冲量数值为 13.5/a，否则为 9 − 13.5/(6 − a)。三个选项依次给出 6.3、4.5、2.7 N·s。恒力前半段冲量为 4.5 N·s。比较全程和半程，追问中点相同是否足以说明全过程相同。

### 教学与美术参考

- [力平台演示视频](https://www.youtube.com/watch?v=WhntV3539Do) 和 [马里兰大学物理讲义](https://physics.umd.edu/courses/Phys121/Roberts/F06/Lectures/061016.pdf) 启发用面积说明冲量和时间平均力。
- [Impulse Lab](https://thephysicsaviary.com/Physics/Programs/Labs/ImpulseLab/index.html) 与 [Egg Drop](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Momentum-and-Collisions/Egg-Drop/Egg-Drop-Exercise/EggDropInteractive.pdf?lang=en-US) 启发将恒力大小设为可调量，先预测再核对冲量。
- [Richard Anuszkiewicz 版画](https://www.moma.org/collection/works/68735) 和 [Sarah Crowner 的几何拼接](https://whitney.org/exhibitions/2010-biennial/sarah-crowner) 启发以方向不同的线纹区分面积。放射线是填充纹理，不表示受力方向或测量数据。图形和交互均为原创，无外部资源依赖。

## §4.1 P05　落锤的一击

原课件第 12–15 页。保留原题两种时间区间的解法，明确地面惯性系、自由下落、忽略导轨摩擦、锤停下且不反弹。接触时间取初接触至锤停下。受力箭头只表方向。

1. 先预测接触时间缩至十分之一时，锤对工件的平均作用力是否变为十倍。
2. 慢放到初接触即停止。归一化时间 u=t/t_f，下降距离 h u²，速度 −gt。横杆、导轨和热色均为示意，未假定材料变形规律。
3. 接触阶段，锤受工件支持力和重力。上为正，(N̄−Mg)τ=M√(2gh)。再用牛顿第三定律回答工件所受的力。
4. 切换 0.10 s 与 0.01 s。平均合力大小为 162.7 和 1626.7 kN，须分别加上 29.4 kN 才得到平均接触力大小。以未舍入数值计算，二者比为 8.62234。原课件第 15 页写作 1.9×10⁶ N，依题设复算为 1.656053×10⁶ N。
5. 从释放到停止，初末动量均为零。两条横线长度分别对应重力与支持力的作用时间。重力作用 t_f+τ，支持力只作用 τ。两种区间得出相同结论。

### 教学与美术参考

- [GeoGebra 自由落体](https://www.geogebra.org/m/v4ewvbcz) 与 [Egg Drop](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Momentum-and-Collisions/Egg-Drop/Egg-Drop-Exercise/EggDropInteractive.pdf?lang=en-US) 启发分开操作下落进度和接触时长。[OpenStax 第八章](https://openstax.org/books/physics/pages/8-section-summary) 供对照平均合力与冲量。
- [科学博物馆锻锤藏品](https://collection.sciencemuseumgroup.org.uk/objects/co46229/nasmyths-steam-hammer) 和 [锻造工业影片](https://www.youtube.com/watch?v=A7ayuF4v_EU) 提供构图与设备形态参考。只取竖直导向结构，模型无蒸汽驱动力。[约瑟夫·赖特的铁匠铺](https://shop.artuk.org/the-blacksmiths-shop-61206.html) 启发用工件照亮锤底。插图、时间线和动画由本节代码绘制，无远程依赖。

## §4.1 P06　逆风行舟

原课件第 16 页。把风对帆的冲量、船的受力和对岸航线分开讲。固定真风，静水，普通单体帆船。海图不是操作指南，角度只作几何示例。

1. 先在岸系看灯塔和真风。请学生预测上风目标能否到达，指出普通帆船不能正迎风持续直驶。
2. 选一段向左上方的匀速直航，改用船系，船头朝上。取右、前为正。举例让真风在船轴坐标中的分量为 (−3,−3)，船速为 (0,1)，相对来流即 (−3,−4)。理想化为等速转向至 (0,−5)。忽略周围空气等的其他水平冲量。切换显示动量差，注意箭头从初动量端点指向末动量端点。
3. 空气的动量增量与 (3,−1) 同向，空气给帆的冲量与 (−3,1) 同向。力的时间平均取同一相互作用时段。此处仅为等效气束模型，不预测真实帆面压力或流场。
4. 分解风对帆的力，再点击显示水的侧向力。匀速直航时，总横向水动力平衡横向分力，航行阻力平衡前向分力。实际产生水动力常伴有少量侧滑，图中略去侧滑角和力矩。
5. 返回岸系。先给完整航线，点“分段试航”，任选一侧起步，交替换舷三次。每段横移 90 图示单位，向上风推进 90 单位。忽略转弯半径与转弯期间的变速。可追问把船和空气合看时哪些冲量成为内力冲量，衔接 §4.2。

### 教学与美术参考

- [新南威尔士大学帆船物理](https://phys.unsw.edu.au/~jw/sailing.html) 和 [Physics Today](https://physicstoday.aip.org/features/the-physics-of-sailing) 用于校核相对风、龙骨与阻力的关系。
- [换舷动画](https://www.youtube.com/watch?v=-RONAnidOlA) 和 [American Sailing 航行挑战](https://americansailing.com/apps/sailing-challenge-app/) 启发把选择首段方向和逐段换舷做成课堂操作。
- [美国国会图书馆航海图](https://guides.loc.gov/nautical-charts/portolan-charts)、[广重的琵琶湖帆船版画](https://www.metmuseum.org/art/collection/search/36534) 和 [霍默的水彩](https://archive.artic.edu/homer_exhb/artwork/16831) 启发罗盘刻线、海面留白与帆面色调。图形均由本节代码原创绘制，无远程依赖。

## §4.2 P01　两车弹开，谁的动量变化更大？

对应原课件第 17–19 页的两质点推导。固定地面惯性系，两车静止起步，甲车含质量可忽略的弹簧推杆。释放机构不提供额外水平冲量。

1. 先让学生投票。甲车速度变化更大，它的动量变化量是否也更大？
2. 先给分离后的读数，再重播或拖动。甲、乙质量分别为 1 和 2 kg，速度分别达到 −2 和 +1 m/s。两车水平动量始终等大反向，图上的箭头都是动量。速度、动量各自保留两位小数。
3. 切换虚线框。弹开时乙对甲的作用力对甲车系统而言是外力，对两车系统而言是内力。作用力与反作用力作用在不同物体上，各自都能产生冲量。
4. 放宽水平外力为零的条件，写出同一时段内的两个矢量方程。内力冲量相加为零，所以系统总动量变化量等于外力冲量的矢量和。追问给乙额外向右 1 N·s 会怎样，注意区分系统总动量变化量与乙车动量变化量。

模型按国际单位制取弹簧劲度系数 6 N/m，初始压缩 1 m。约化质量为 2/3 kg，接触中压缩量为 cos(3t) m，分离时刻 π/6 s。分离后两车匀速。动量大小为 2 sin(3t) kg·m/s，分离后保持 2 kg·m/s。初始弹性势能与末态总动能都是 3 J。器材为示意，车轮转动惯量忽略。

### 教学与美术参考

- [Vernier 弹簧推杆车](https://www.vernier.com/product/plunger-cart/) 与 [Exploding Carts](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Momentum-and-Collisions/Exploding-Carts/Exploding-Carts-Activity/ExplodingCarts.pdf?lang=en-US) 启发两车互推的预测问题。[PhET 碰撞实验](https://phet.colorado.edu/en/simulations/collision-lab) 启发同标度动量箭头。[OpenStax §9.3](https://openstax.org/books/university-physics-volume-1/pages/9-3-conservation-of-linear-momentum) 用于核对系统边界和内力抵消。
- [工业系列版画](https://www.metmuseum.org/art/collection/search/389969) 与 [Proun](https://www.moma.org/collection/works/65155) 启发机械轮廓、暖纸色和相对色块。车辆、弹簧和轨道均由本节 SVG 代码绘制，无第三方素材依赖。

## §4.2 P02　拔河时，谁改变了总动量？

对应原课件第 18–20 页。地面惯性系，系统成员不变，绳不接触地面，忽略空气阻力。画面为受力示意，人物姿态不用于推断速度或静力平衡。

1. 设两队和绳在理想光滑冰面上，初始总动量为零。先投票。各人可以运动，水平总动量仍为零。
2. 回到粗糙地面。仅取甲队，绳对甲队的拉力和地面对甲队的摩擦力均为外力。取两队及绳，人和绳的相互作用为内力。注意每一对相互作用力分别作用在人和绳上，不能将绳对两队的力直接配成作用与反作用。此步箭头只标方向。
3. 将同一时段内 n 个质点的动量方程相加，成对的内力冲量抵消。沿 x 轴投影后只计地面给两队的水平冲量。
4. 数值为教学设定，力箭头长度为每牛顿 0.44 个逻辑像素。0.50 s 内，甲、乙所受平均摩擦力大小分别取 (800,600)、(700,700)、(600,800)、(0,0) N，水平总动量增量依次为 −100、0、+100、0 N·s。请比较两种零增量的成因，再点“能判断胜负吗？”。

纠偏：实际静摩擦力受上限约束，并不总取最大值。总动量增量不能单独决定绳标位置或比赛胜负。不可仅据质量推断哪队获胜。

### 教学与美术参考

- [MIT 无胜负拔河演示](https://www.youtube.com/watch?v=gPDjaMsG_rg) 启发光滑冰面设问。[PhET 力与运动](https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_zh_TW.html?screens=1) 启发切换左右作用的比较，本页绘制地面对两队的力。[OpenStax 牛顿第三定律](https://openstax.org/books/university-physics-volume-1/pages/5-5-newtons-third-law) 供核对系统边界。
- [美国国会图书馆拔河照片](https://tile.loc.gov/storage-services/service/gdc/gdclccn/06/00/34/79/06003479/06003479.pdf#page=176) 和 [MoMA 慕尼黑奥运海报](https://www.moma.org/collection/works/4898) 启发后倾姿态、色块和对称构图。六名运动员、绳标和箭头均以本节 SVG 代码原创绘制。

## §4.2 P03　分子斜着撞墙，压强怎么变？

对应原课件第 21–22 页。图中壁面转为水平，入射角从法线量起。假定入射束均匀、稳定，分子同向等速，忽略分子间碰撞。n 仅指入射束的数密度。对平衡气体还须对各入射方向与速率求和或积分。

先投票，保留“一半”这个只考虑单次冲量的选项。分解速度后，问在相同时间内撞上同一块壁面的分子数是否也变了。慢放或拖动时间轴，观察斜柱体内的 48 个示意点依次反射。柱体底面积为 S，高为 vΔt cos α。取这批分子为系统，法向总动量增量等于壁的冲量，反向取其大小再除以 SΔt 即得平均压强。与正入射相比，单次冲量和单位时间碰壁数各带一个 cos α。让学生用正方形的边长和面积解释 60° 的结果，再拖动角度检验。90° 表示平行于壁面的极限，此时没有碰撞。各显示量独立取舍至百分数小数点后两位。

### 教学与美术参考

- [得州大学气体压强推导](https://farside.ph.utexas.edu/teaching/355/Surveyhtml/node214.html)与 [MIT 统计力学课程视频](https://ocw.mit.edu/courses/8-333-statistical-mechanics-of-particles-fall-2013/resources/lecture-videos/)供核对计数思路。[PhET 气体性质](https://phet.colorado.edu/en/simulations/gas-properties)与 [Exploratorium 气体模型](https://www.exploratorium.edu/exhibits/gas-model)启发可暂停的粒子演示。
- [MoMA 线构成](https://www.moma.org/slideshows/310/3510)和 [NGA 摄影作品](https://www.nga.gov/artworks/107574-untitled-positive)启发入射与反射的叠线及壁面光斑。分子、轨迹和面积图全部用本节 SVG 原创绘制，无外部媒体依赖。

## §4.2 P04　绳子绷紧的一瞬

对应参考课件第 23–24 页。两物体从静止开始，B 在地面，A 下落 h。以绳绷紧的瞬间为界，分清自由落体、短时冲量、绷紧后匀减速上升三段。假设轻绳不可伸长且无回弹，轻质定滑轮无摩擦，行程充足。B 离地时地面无冲量。张力相等依赖理想绳和滑轮，速度大小相等依赖绷紧后持续满足绳长约束。

先切换起点与绷紧前，再隔离两物体看力。取向上为正，两端张力冲量都向上，A 的动量从 −mu 变为 −mV，B 从零变为 MV。绳在系统之外，两冲量相加为 2J。两式相减消去 J，不可把它们解释为一对内力。绷紧前后动能之比 K后/K前 = m/(M+m)。随后用牛顿第二定律求加速度大小。图上 h 为 210 个绘图单位，比较速度时 M=2m，u 与 V 的箭长为 150 和 50。末步质量比 2、3、4 分别对应 H/h 为 1/3、1/8、1/15。松绳只示意形状，受力图箭头仅表方向。

### 教学与美术参考

- [MIT 低摩擦阿特伍德机实验](https://www.youtube.com/watch?v=4ovhEkSIqV0)、[阿特伍德机交互模型](https://www.acsu.buffalo.edu/~bwharrer/app/am.html)用于思考绷紧后的运动和切换质量对照。松绳与绷紧阶段按原题另行构造。
- [科学博物馆藏仪器](https://collection.sciencemuseumgroup.org.uk/objects/co145680)启发黄铜色滑轮与细刻线。[利西茨基《Proun 19D》](https://www.moma.org/collection/works/79040)与[考尔德《Big Red》](https://whitney.org/collection/works/2826)启发圆、直线与悬置色块的布局。图形由本节 SVG 原创绘制，无外部媒体依赖。

## §4.2 P05　雨落进车里，车会减速吗？（选讲）

承接教材印刷页 70 式（4.10）和参考课件第 25–27 页。先投票，再让学生切换并入前后，指出金色雨滴的水平动量从哪里来。选同一批物质推导，车和车内水的质量 m 在变，所选系统的质量在这段时间内不变。雨滴竖直下落时，车与车内水的水平动量保持不变，车速却在减小。忽略车轮转动惯量、滚阻、风力和飞溅。

原课件中推力的表述容易混淆参考系。地面系速度 u 乘带符号的质量变化率，出现在动量变化率式中。展开乘积后，加速度式中的修正项为 (u−v) dm/dt。单股流出时，末态应计入正质量 −dm 的流出物，u 取其离开时的对地速度。校习题第四章第 4 题的 u 是相对排气速率，留到火箭例题再解。

末步各个滑块位置是独立的瞬时比较。固定接雨率 2 kg/s，质量 10 kg，车速 4 m/s，雨滴竖直分速率 6 m/s。每 1 m/s 对应 26 个绘图单位。向右为正，雨滴水平速度分别为 0、4、8 m/s 时，加速度分别为 −0.8、0、0.8 m/s²。前几步示意系统边界、速度方向与质量交换，不用于量取位移或质量。

### 教学与美术参考

- [IIT Guwahati 变质量讲义](https://fac.iitg.ac.in/saurabh/ph101/Lecture6.pdf)、[接雨车教学视频](https://www.youtube.com/watch?v=7fIVL8yHMXU)、[雨落车厢练习](https://www.youtube.com/watch?v=xBaTbUYm7p8)、[SimPHY 变质量模拟](https://www.simphy.org/simulation/variable-mass-systems-jets-rockets-and-falling-chains)供核对推导、设问和参数实验。
- [歌川广重《大桥安宅骤雨》](https://www.metmuseum.org/art/collection/search/55433)启发层叠远景与线状雨幕，[卡桑德尔《北方快车》](https://www.moma.org/collection/works/105963/)启发几何车身和轮轨构图。画面由本节 SVG 原创绘制，无外部媒体依赖。

## §4.2 P06　提起一条柔软的链条（选讲）

参考课件第 28、29、31–32 页。保留匀速演示中的物理情形作为第 4 步的追问。教材印刷页 70 式（4.10）用于整条链，印刷页 68–69 例 4.2 留给下一页比较。校习题第四章未另列链条题。

先让学生判断为什么不能只写 F = λx(g+a)。在理想柔链模型中，地面上的链节初速为零，无额外竖直冲量。系统质量恒定，竖直动量为 λxv。乘积求导保留两项，已运动部分加速贡献 λxa，新加入链节的动量变化率为 λv²。由静止匀加速时两项之比为 1∶2。若已进入匀速上提阶段，后者仍在，不能把 a=0 直接代入从静止匀加速的结果。真实链条的刚度和堆叠方式可能改变拾取处受力。

慢放和末步使用同一参数。长度 4 m，线密度 1 kg/m，加速度 2 m/s²，取 g=10 m/s²。计时从 0 到 1.90 s，每格 0.01 s，悬起高度按 100 绘图单位每米表示。底部链堆仅为示意。为防止跨过完全离地的时刻，时间轴止于 2 s 之前。末步各项用同一比例绘制。t=1.50 s 时提力 36 N，其中 22.5 N 平衡重力，4.5 N 对应悬起段加速，9 N 对应新链节加入。

### 教学与美术参考

- [SimPHY 变质量模拟](https://www.simphy.org/simulation/variable-mass-systems-jets-rockets-and-falling-chains)、[OSP 链条模型](https://www.compadre.org/OSP/items/detail.cfm?ID=11056)启发逐时观察与复位。[链条喷泉视频](https://www.youtube.com/watch?v=S5a8wUu1YjQ)作为讨论真实链节与理想柔链差别的延伸，勿把喷泉的支承条件套入本题。
- [大都会博物馆藏链条](https://www.metmuseum.org/art/collection/search/471614)、[理查德·塞拉《Equal》](https://www.moma.org/collection/works/193590)、[赫伯特·拜耶的平面设计](https://www.moma.org/collection/works/7437)分别启发金属环的侧向交替、深色背景里的重量感和按比例排列的色条。图形由本节 SVG 绘制，不引用外部媒体。

## §4.2 P07　链条落在秤上，读数有多大？（选讲）

教材印刷页 68–69 例 4.2 取 h=0。原课件第 30、33–35 页把初始间隙推广为 h。统一用整条链作系统，向下为正。已停下的链段动量为零，空中段长度 L−ℓ，P=λ(L−ℓ)v。以 mg−F 表示合外力，求导得到 F=λℓg+λv²。提醒学生区分支持力与压力，两者大小相等，方向相反。力箭头只标方向。

演示采用去皮理想秤，忽略堆积高度、反弹、弯折张力和响应延迟。先让学生猜测压力会不会超过自重，再比较刚接触后与落完前两个单侧极限。末步滑块按长度分格，慢放以自由落体时间推进并在落完前停住。横轴 ℓ/L，纵轴 F/(mg)，斜率为 3。h 从 0 切换到 L/2 时截距从 0 变到 1，落完前极限从 3 变到 4。空心点表示落完前的极限，实心青点表示全部静止。虚线只作引导。问学生两种高度各在何时开始超过自重。

### 教学与美术参考

- [落链实验视频](https://www.youtube.com/watch?v=bG7oOWfndpo)、[交互实验](https://sandboxphysics.com/labs/falling-chain-scale/)、[Wesleyan 演示](https://physicsdemos.site.wesleyan.edu/home/mechanics/1q/1q20-60-falling-chain/)启发先预测再读秤、让示数与曲线联动的设计。[Hamm 与 Géminard 的实验](https://arxiv.org/abs/1005.2887)提醒区分理想模型和实际链节的弯曲效应。
- [Dieter Rams 的 HW1 秤](https://www.moma.org/collection/works/3850)、[Ladislav Sutnar 的目录设计](https://www.moma.org/collection/works/129024)和 [Marey 连续摄影](https://www.metmuseum.org/art/collection/search/265892)启发独立读数窗、同轴比较和释放位置标记。链条、秤和图像均为本节原创矢量绘制。

## §4.2 P08　列车匀速装煤，需要多大牵引力？（选讲）

对应参考课件第 36–37 页，承接教材印刷页 70 的质点系动量定理。此例兼顾水平动量输入和竖直冲击，故本页只选这一题。与 P05 的接雨车比较，先问去掉阻力后能否不牵引。记被牵引车列和已装煤总质量为 M，机车不在系统内。每次比较都把即将加入的同一小份煤包括在初末态内。向下、向左分别取正。理想化处理煤的入车过程，忽略飞溅和车内相对运动。竖直动量变化率是 −αv₁，轨道支持力比 Mg 多 αv₁。水平动量变化率为 αv₂，故牵引力为 αv₂ + μ(Mg + αv₁)。μ 是题设等效阻力系数。动量和力的箭头均只示方向。

末步固定 M=5000 kg、α=1000 kg/s、v₂=1 m/s 和 g=10 m/s²，比较 v₁ 从 1 到 10 m/s 的瞬时工况。用两段同尺度色条分别编码 αv₂ 和 μN。μ=0 时无论落速如何都需要 1000 N。恢复 μ=0.02 后，每增加 1 m/s 的竖直入车速率，所需牵引力增加 20 N。默认 v₁=5 m/s 时，N=55 kN，f=1100 N，F=2100 N。

### 教学与美术参考

- [IIT Guwahati 变质量讲义](https://www.iitg.ac.in/physics/fac/saurabh/ph101/Lecture6.pdf)、[Glidepath Science 输送带交互模型](https://glidepathscience.org/simulations/variable-mass-systems/)与[矿区列车装煤视频](https://www.youtube.com/watch?v=9ObLkRVFGTg)启发装入前后切换和控制变量实验。
- [美国国会图书馆装煤塔照片](https://www.loc.gov/item/2018652543/)、[芝加哥艺术博物馆 Charles Sheeler 专题](https://archive.artic.edu/sheeler/overview.html)与 [MoMA 卡桑德尔铁路海报](https://www.moma.org/collection/works/105963/)用于研究工业剪影、斜向桁架与连续车列。装煤场景、受力图和力的色条均用本节 SVG 原创绘制，无外部媒体依赖。

## §4.3 P01　双星在转，什么没有变？

教材印刷页 71 式（4.15）、（4.16），原课件第 38–39 页。开场只做一个判断，后面通过暂停和切换外场检验，不另加计算题。两颗星各自的动量都在改变，整体有非零的平动速度。先看分量相加，再由质点系动量定理给出合外力始终为零时的结论。最后只改变竖直方向的受力，让学生说出哪一分量仍然守恒。取固定惯性系，金蓝按星体区分，白点表示质心。轨迹细线展示一周期内的完整路径，亮线为已经过的部分。末步按钮比较从同一初态出发的两种情况。

以每颗星的质量、绕质心轨道半径和圆周运动角速度为单位。每星质量为 1，间距为 2，取 G=4，彼此引力恰好提供单位向心加速度。相对质心位置为 ±(cos t, sin t)。质心位置为 (0.75t, −at²/2)，其中 a=0 或 0.08。两动量分别为 (0.75 ∓ sin t, −at ± cos t)，相加为 (1.50, −2at)。总动量以未舍入数值计算。切换后只改变共同加速度，理想均匀外场无梯度。光晕与星体大小不作测量。下一页需区分全过程严格守恒、首末动量相等和短时近似守恒。

### 教学与美术参考

- [ESO 双星轨道视频](https://www.eso.org/public/videos/cs0007c/)、[Mount Royal 双星交互模型](https://modularphysics.mtroyal.ca/map/Classes/info/energy/OrbitApplet/normal/showme.html)、[PhET 碰撞实验室](https://phet.colorado.edu/en/simulations/collision-lab)启发相对绕转、动量箭头与分量表的同步对照。
- [康定斯基《几个圆》](https://www.guggenheim.org/artwork/1992)和 [Marey 飞鸟连续摄影](https://www.metmuseum.org/art/collection/search/286544)启发明暗、冷暖与等时采样点。轨迹、箭头和星空均由本节 SVG 绘制，无外部依赖媒体。

## §4.3 P02　碰撞只有一毫秒，重力可以忽略吗？

原课件第 40 页。以两球初始总动量为零的特例区分方向守恒、近似守恒和误差尺度。第四步调节接触时间，白线为 1% 容差，非普适常数。最后回到惯性系和高速、微观适用范围。

参考 [PhET 碰撞实验室](https://phet.colorado.edu/en/simulations/collision-lab) 的矢量对照、[冲量近似视频](https://www.youtube.com/watch?v=Zz96Q0KeIOo) 的量级讨论、[Edgerton 高速摄影](https://smarthistory.org/edgerton-milk/) 的瞬时定格和 [MoMA 现代海报图录](https://www.moma.org/documents/moma_catalogue_1804_300074240.pdf) 的几何构图。离线原创 SVG 和交互，不引入第三方媒体。

## §4.3 P03　弹簧最短时，小球停下来了吗？

原课件第 41 页。由等速条件推得共同速度，再求弹簧最大压缩量。末步按两体相对运动解析解慢放，速度、弹簧长度与能量条同步，播放到脱离即止。

参考 [双车压缩弹簧视频](https://www.youtube.com/watch?v=5kekD9016I4)、[Walter Fendt 碰撞模拟](https://www.walter-fendt.de/html5/phen/collision_en.htm)、[MoMA 收藏的 SK 4/10](https://www.moma.org/collection/works/2649) 与 [Kinetismus 动态艺术展](https://www.kunsthallepraha.org/files/kinetismus-eng.pdf)。取仪器刻度、线材形变与可暂停观察的设计思路，图形与动画均原创，离线运行。

## §4.3 P04　摆球向左落，小车往哪走？

原课件第 42 页。先判断方向，再在最低点联立水平动量与机械能方程，最后改变车球质量比，对比位移。地面系中球心走椭圆弧。各次实验对齐系统初始质心的水平坐标。时间由能量积分反解，非匀速扫角。

参照 [摆车实验视频](https://www.youtube.com/watch?v=KDUqxEVM4uQ)、[myPhysicsLab 车摆模拟](https://www.myphysicslab.com/pendulum/cart-pendulum-en.html)、[Cartpole Balance](https://cuyo.ai/engineering/cartpole) 的运动观察与交互方式，取 [Calder《Spider》](https://www.moma.org/collection/works/81431) 的悬挂线条和 [施莱默舞台造型](https://germanhistorydocs.org/en/weimar-germany-1918-1933/oskar-schlemmer-triadic-ballet-costumes-from-the-revue-wieder-metropol-1926.pdf) 的几何色块。无驱动、无阻尼，离线原创图形。

## §4.3 P05　球斜着抛出，车退得多快？

原课件第 43–44 页。用光滑轨道上的抛球车讲解反冲，区分速度矢量与速率。最后固定质量比和相对速率，改变仰角，核对三项水平分量和竖直抛出极限。

参考 [马里兰大学小车演示](https://lecdem.physics.umd.edu/tools-and-resources/lecdem-blog/550-demo-highlight-funnel-cart-1-blog.html)、[抛物反冲视频](https://www.youtube.com/watch?v=OgKsuWl3b08)、[相对速度交互模拟](https://www.newtonsplayground.com/relative-motion) 的观察方法，结合 [Lissitzky 图形分析](https://www.museothyssen.org/sites/default/files/document/2023-02/03_El%20Lissitzky_OpenWindows_12.pdf) 与 [NASA 图形手册](https://www.nasa.gov/image-article/nasa-graphics-standards-manual/) 的方向构图和色彩区分。原创矢量图，无外部依赖。

## §4.3 P06　沿圆槽下滑，速度一定沿切线吗？

原课件第 45–46 页。先用速度三角形分清对槽与对地速度，再联立水平动量、机械能方程。末步等质量，角度从右侧水平半径向下量取，时间由相对速率积分得到。仅演示首次下降。与 P04 的可动悬点对照。

参考 [滑碗教学视频](https://www.youtube.com/watch?v=VhH_Wc2mTOA)、[移动斜面演示讲解](https://www.youtube.com/watch?v=-NtG9cY5YHg) 与 [PhET 能量滑板公园](https://phet.colorado.edu/en/simulation/energy-skate-park)。借鉴 [莫霍利-纳吉的圆弧构成](https://www.museothyssen.org/en/collection/artists/moholy-nagy-laszlo/circle-segments) 和 [杉本博司的水平线构图](https://hirshhorn.si.edu/explore/in-depth-hiroshi-sugimoto/)，原创图形，离线计算。

## §4.4 P01　翻转的双球，哪一点沿抛物线飞行？

教材印刷页 76 图 4.4，原课件第 48–49 页。以不等质量的两球区分杆中点与质心。前四步展示 2 秒内转一圈半的连续曝光，末步改变自转并保持质心初态相同。无外部资源依赖。

参考 [MIT 质心轨迹演示](https://www.youtube.com/watch?v=DY3LYQv22qY)、[Baton Throw Model](https://www.compadre.org/Portal/items/detail.cfm?ID=8245) 和 [PhET 平衡实验](https://phet.colorado.edu/en/simulations/balancing-act)。借鉴 [连续摄影装置](https://collection.sciencemuseumgroup.org.uk/objects/co18358/chronophotographic-camera) 的等时曝光与 [Calder 动态雕塑](https://www.moma.org/collection/works/81431) 的轻重对照，原创矢量图按运动方程绘制。

## §4.4 P02　质心的位置，怎样算出来？

教材印刷页 76，原课件第 50 页。从双球的分点关系过渡到按质量加权，合并前两球后加入第三个质点，最后比较质量比对质心位置的影响。

参考 [MIT 三物体质心例题](https://learn.mit.edu/video/9421/17-2-worked-example-center-of-mass-of-3-objects?playlist=9328)、[PhET 平衡实验](https://phet.colorado.edu/en/simulations/balancing-act) 的预测与验证环节。圆的面积编码与色彩层次参考 [康定斯基《几个圆》](https://www.guggenheim.org/artwork/1992) 和 [Albers 的色彩研究](https://yalebooks.yale.edu/book/9780300146936/interaction-of-color/)。图形、滑杆与坐标计算均为本节原创，离线使用。

## §4.4 P03　从求和到积分，怎样找到细杆的质心？

教材印刷页 77，原课件第 52 页。用线密度正比于 x 的细杆演示中点近似，再与教材例 4.7 的均匀杆比较。分段数为 1 至 64 的二次幂，面积表示质量。独立校验式为 xₙ/L = 2/3 − 1/(6n²)。

参考 [非均匀物体质心教学视频](https://www.flippingphysics.com/center-mass-nonuniform.html)、[Desmos 黎曼和演示](https://www.desmos.com/calculator/xgigegf6uy) 与 [PhET 平衡实验](https://phet.colorado.edu/en/simulations/balancing-act)。色阶和分割节奏参考 [Klee 的渐变研究](https://www.metmuseum.org/art/collection/search/484862) 与 [Riley 的 Elysium](https://www.metmuseum.org/art/collection/search/679069)。图形按公式本地绘制。

### §4.4 P04　质心一定在物体上吗？

教材第 77 页、原课件第 53 页。先预测半转结果，再看相对质量元、换原点、匀强场双球、平行重力对照。重力比 1、2、3 对应合力作用线距左端 L/2、2L/3、3L/4。模型固定姿态，只取当前合力作用线与杆的交点。青色质心不随重力改变。课堂不另加计算题。

- [费曼讲义第 19 章](https://www.feynmanlectures.caltech.edu/I_19.html) 与 [MIT 质心轨迹演示](https://www.compadre.org/precollege/items/detail.cfm?ID=12213) 启发先找空间中的点，再讨论物质所在之处。
- [GeoGebra 平衡演示](https://www.geogebra.org/m/uaX2mVYf) 的预测与验证改作固定质量、只变重力的三档比较。
- [赫普沃斯雕塑图录](https://s3-eu-west-1.amazonaws.com/hepworth-wakefield-live/wp-content/uploads/2020/08/25124532/BH-Image-Sheet.pdf) 与 [杉本博司展览](https://www.singaporeartmuseum.sg/Art-Events/Exhibitions/Hiroshi-Sugimoto) 启发以金属边缘的明暗包围中央留白。图形均为本页原创 SVG，无外链运行依赖。

### §4.4 P05　薄板的质心在哪里？

原课件第 54 页。保留一道均匀等腰直角三角形薄板例题，把 P04 的对称性与 P03 的变密度杆相连。沿对称轴量 x，取垂直于轴的窄条。拖动位置，观察条长与质量权重同时改变。线密度为 2σx，质心距直角顶点 2h/3。末步用三条中线作几何复核。

- [三角形质心视频](https://www.youtube.com/watch?v=SWDDj0qpQcw)、[GeoGebra Centroid Challenge](https://www.geogebra.org/m/hD4a6EuT)、[Centre of Mass 教学图解](https://www.fmng.uk/media/other/33623/Centre_of_Mass_Part2_050817.pdf) 提供积分取元、预测和几何验证的思路。
- [嘉博的线构成](https://chazen.wisc.edu/collection/21692/linear-construction-in-space-number-2/) 与 [莫霍利-纳吉的摄影作品](https://www.metmuseum.org/art/collection/search/265200) 启发等间距丝线和透光边缘。原创 SVG 与交互均在本节内，无需联网。

### §4.4 P06　把铁丝弯成半圆

原课件第 55 页。只取均匀半圆弧一例。由左右配对得到横坐标，再将等角度分段与等质量联系起来。上图显示位置，下图以角度为横轴，同步记录高度。末步用等面积矩形解释质心高度 2R/π。直径是辅助线，弧元为放大示意。

- [半圆弧质心推导视频](https://www.youtube.com/watch?v=NSNERpOFh0Q)、[Engineering Mechanics 1](https://ndl.ethernet.edu.et/bitstream/123456789/37476/1/Engineering%20Mechanics%201%20Statics.pdf#page=120)、[GeoGebra 单位圆与正弦函数](https://www.geogebra.org/m/nTSe8P8U) 和 [PhysicsLAB 平衡实验](https://physicslab.org/lessons/rotarymotion-centermass) 启发先预测、再沿弧取样、最后读平均高度的演示。
- [The weather project](https://olafureliasson.net/artwork/the-weather-project-2003/image/7560) 的半圆光源和[象限仪刻度](https://artsandculture.google.com/asset/astrolabic-quadrant-made-by-muhammad-ibn-ahmad-al-mizzi/0wE22M1PxQIvaA) 用于构思弧线、光晕与角度标尺。图形与交互为本页独立实现，不加载外部资源。

### §4.4 P07　半球的质心有多高？

原课件第 56–57 页合并为一道例题。以底面圆心为原点，纵轴向上。先在轴上预测，随后用水平薄圆盘建立体积微元，比较等厚切片质量，求出 3R/8 后以关于半高对称的两层复核方向。对照 P06 的等弧长等质量，强调本页等厚并不等质量。切片图采用正投影，竖直方向缩放 0.96，圆盘短半轴为长半轴的 0.28，厚度为放大示意。

- [半球质心推导视频](https://www.youtube.com/watch?v=Vme88hf5ErU)、[GeoGebra 球体截面](https://www.geogebra.org/m/thtsfj7w)、[PhET 平衡游戏](https://clixplatform.tiss.ac.in/phet/en/simulation/legacy/balancing-act.html) 启发先标记、再移动切面、最后检验的课堂活动。
- [杉本博司的数学模型摄影](https://www.phillipscollection.org/event/2015-02-06-hiroshi-sugimoto-conceptual-forms-and-mathematical-models) 与 [James Turrell 的 Aural](https://www.jmberlin.de/en/exhibition-james-turrell-aural) 启发实体轮廓和色光分层。图形均为独立实现，无外部运行依赖。

### §4.4 P08　两球都在动，质心呢？

原课件第 58 页。先观察两条平行轨迹，再显示两球连线与质心。质量不变时对位置求导，得到总动量等于总质量乘质心速度。上球、下球的有向速度分别为 3v、−v，等时位移之比为 −3。末步在三个独立实验中比较速度相同而质量比不同的系统。演示进度归一化，球按质点处理，尺寸仅用于辨认。

- [质心速度与加速度视频](https://www.youtube.com/watch?v=QPV-DmpGXeQ)、[质点系演示](https://www.youtube.com/watch?v=Jo1exKB35NI)、[PhET Collision Lab](https://phet.colorado.edu/en/simulations/collision-lab) 启发隐藏质心先预测、单独改变质量再检验的实验。
- [MIT 频闪摄影教学资料](https://ocw.mit.edu/courses/ec-050-recreate-experiments-from-history-inform-the-future-from-the-past-galileo-january-iap-2010/3cb4bd1fdb1a2429a1024722922dd3f0_MITEC_050IAP10_lec01.pdf) 与 [康定斯基《几个圆》](https://www.guggenheim.org/artwork/1992) 启发暗底上两组等时圆迹。轨迹、矢量和质心均由本页独立实现，无外部资源依赖。

### §4.4 P09　质心运动定理

原课件第 59–60 页。用两个质量相等的球和理想轻弹簧，先从单球的牛顿方程解释内力为何相消，再对总动量求导，推广到质量不变的质点系。末步保持时间进度，分别切换初始压缩与匀强重力场。时间归一化为半个振动周期，两球的半间距为 326 − 90 cos(πt)，下落距离为 200t²（画布单位）。两种力的箭头按同一比例绘制。关闭压缩时取原长，关闭重力时竖直位移为零。

- [MIT Push Me, Pull You](https://www.youtube.com/watch?v=amfw2nABke4)、[弹簧双质点视频](https://www.youtube.com/watch?v=P9J3cJx_HiU) 和 [PhET 力与运动](https://phet.colorado.edu/en/simulations/forces-and-motion-basics) 启发控制变量和成对力箭头。
- [嘉博的空间线构成](https://collections.lacma.org/object/37133) 与 [JPL 旅行者金唱片图像](https://www.jpl.nasa.gov/images/pia14113-voyagers-special-cargo-the-golden-record/) 启发金属线圈与标尺。全部为本页 SVG 与解析运动演示，无外链运行依赖。

### §4.4 P10　团身能跳得更高吗？

原课件第 61 页。用同一次模拟跳水对比质心、头部中心和髋部。金点间隔 0.24 s。侧视分段模型合并左右肢体，给定各关节收展过程，在质心系中由角动量守恒数值求出整体朝向。离台质心速度分量取 4.3、4.1 m/s，重力加速度取 9.8 m/s²，演示 1.20 s，按四分之一速度回放。参数为教学设定，不代表实测成绩。身体轮廓仅示意，忽略阻力，不模拟入水。

- [跳水运动的视频分析](https://iopscience.iop.org/article/10.1088/1361-6552/ad9fcb) 和 [PhET 抛体运动](https://phet.colorado.edu/en/simulations/projectile-motion) 启发对比同一帧内的不同观察点。
- [马雷的连续摄影](https://collection.sciencemuseumgroup.org.uk/objects/co18358/chronophotographic-camera)、[频闪跳水摄影](https://static.patek.com/pdf/ppmagazine/en/PP_Magazine_V3_N11_Science_Illustrated.pdf#page=2) 与 [慕尼黑奥运图形设计](https://www.si.edu/object/munich-olympics%3Achndm_1997-19-167) 启发用等时人形序列呈现运动。原创矢量模型，无外部运行依赖。

### §4.4 P11　冰面相拉，在哪里相遇？

原课件第 62–64 页。以左侧起点为原点，左、右依次编号 1、2。先让学生预测，再用水平合外力为零和初始静止确定质心不动。轴上两段彩线显示各自滑过的距离，比较左、右质量比 1∶2、1∶1、2∶1。人视为质点，人物靠近后淡出，最终以轴上色点重合为准。模拟取每次实验内绳张力恒定，距离随时间平方变化。相遇位置的证明不要求恒定张力，教师备注另给动量积分法。

- [MIT 拉绳演示](https://www.youtube.com/watch?v=gPDjaMsG_rg) 和 [PhET 平衡游戏](https://www.compadre.org/portal/items/detail.cfm?ID=11823) 启发先猜位置、再换质量的互动。
- [广重的木曾路山川](https://www.clevelandart.org/art/1930.180.c) 和 [瑞士冰场海报](https://plakatarchiv.com/gestalter/Ernst_Otto1/documents/doc1/pdf/full.pdf#page=35) 启发分层雪景与人物色块。背景与人物均为原创 SVG，无外部运行依赖。

### §4.4 P12　第四章小结

教材第 79 页。回到本章入口的双盘碰撞。先看白盘，再看整体，最后追踪质心。末步拖动时间轴，在同一时刻对照法向恢复系数 1 与 0.4。两盘光滑、等质量，碰撞瞬时完成。

- [MIT 二维碰撞演示](https://www.youtube.com/watch?v=mqlJDPo5N-E)、[PhET 碰撞实验室](https://phet.colorado.edu/en/simulations/collision-lab)、[冲量演示](https://www.youtube.com/watch?v=WhntV3539Do) 提供对照实验与冲量图示思路。
- 参考 [MIT 频闪摄影](https://ocw.mit.edu/courses/ec-050-recreate-experiments-from-history-inform-the-future-from-the-past-galileo-january-iap-2010/3cb4bd1fdb1a2429a1024722922dd3f0_MITEC_050IAP10_lec01.pdf) 的等时曝光与 [Herbert Matter 平面设计展](https://www.moma.org/calendar/exhibitions/340) 的图文构成。独立绘制 SVG，无外链媒体依赖。
