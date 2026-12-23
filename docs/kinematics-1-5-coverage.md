# §1.5 圆周运动的角量表示与角量、线量的关系

## P01 同一张唱片，谁转得多？（mk-1-5-01）

教材第 17 页图 1.18 与式（1.45）、第 18 页图 1.19，配合《第一章 质点运动学》第 89 页。唱片是可双向转动的演示盘，唱臂停放。标记固定在同一半径上，距轴分别为 6 cm 和 12 cm。演示时长是教学设定。

1. 先问“转得多”指路程还是角度。重播四分之一圈，比较内外两条彩色圆弧。
2. 两段弧长分别为 3π、6π 厘米。分别除以半径，都得到 π/2。角度相同，半径加倍时弧长加倍。补充：弧长等于半径时所对圆心角为 1 rad。
3. 固定参考射线 Ox，逆时针为正。拖动角坐标，比较 ±90° 与 ±180°。相同位置可以对应不同的连续角坐标。
4. 由 350° 逆时针跨过零刻度到 10° 刻度，连续记角从 350° 到 370°，角位移为 +20°。−340° 对应另一条顺时针路径。角位移取决于实际转过的有向角。
5. 从 Ox 开始完整转一圈，回到原位置，角位移仍为 2π rad。切换 2 s 与 4 s，平均角速度为 π 与 π/2 rad/s。收束问题：如果唱片转速发生变化，怎样定义瞬时角速度？

后续按知识点安排瞬时角速度、角加速度、线量与角量关系和应用。习题按是否引入新的判断或方法选用，避免把题库逐题搬进放映页。

### 教学与视觉参考

- [GeoGebra 弧度和弧长动画](https://www.geogebra.org/m/m4QYJGch)、[MIT 角速度视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/8-2/) 与 [Physics Classroom 圆周运动活动](https://www.physicsclassroom.com/teacher-toolkits/circular-motion/circular-motion-complete-toolkit) 用于设计同盘双点比较、角度滑块、跨零判断和整圈计时。
- 参考 [英国科学博物馆唱机](https://collection.sciencemuseumgroup.org.uk/objects/co8405044/record-player)、[Dieter Rams 的 PS 2](https://www.moma.org/collection/works/1164) 和 [Reid Miles 的 Blue Note 唱片封面](https://www.moma.org/collection/works/185718)。用朱红机身、金属边缘、唱片刻纹和双色标点区分机械结构与物理标注。原创 SVG，无网络依赖。
- 仓库根目录运行 `node courses/mechanics/kinematics-1-5/check-vinyl.mjs`。检查目录进入和返回、编辑器开关、弧长比例、标记角位置、跨零、两种用时、暂停复位、正反翻步和显示边界。

## P02 飞轮何时换向？（mk-1-5-02）

教材第 17–18 页式（1.46）至（1.47），参考课件第 89–90 页。取例 1.9 的角坐标方程 θ = 4t − t²（SI），结合想想看 1.19，选取 0 至 4 秒。只做这一个情境，半径和轮缘线量留到后续。

1. 先看两端，再投票。平均角速度为零，但中间角坐标达到 4 rad，飞轮转过再返回。可拖动时间条比对 1 s 和 3 s 的相同角位置。
2. 固定 t = 1 s，取右侧间隔 1、0.5、0.1 s。割线斜率分别为 1、1.5、1.9 rad/s。
3. 取极限得到切线斜率，ω = 4 − 2t，第 1 秒末为 2 rad/s。
4. 纵坐标改为 ω，直线斜率 α = −2 rad/s²。问转速是否一直减小。
5. 定位到 2 s，角速度为零，角加速度仍为负。向前、向后拖动，观察箭头和 |ω|，辨认逆时针减速与顺时针加速。

### 教学与视觉参考

- [MIT 角加速度视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/10-1/)、[GeoGebra 平均变化率与瞬时变化率](https://www.geogebra.org/m/GnaVnqgn)、[Physics Classroom 图像配对活动](https://www.physicsclassroom.com/getattachment/Concept-Builders/Kinematics/Match-That-Graph/Video/Video-Notes/VideoNotes.pdf) 分别用于组织角量求导、割线逼近和运动与图像互证。
- 参考[科学博物馆的示波器](https://collection.sciencemuseumgroup.org.uk/objects/co30975)与 [Reid Miles 的唱片封面](https://www.moma.org/collection/works/185422)，以荧光刻度和铜色轮缘衔接上页唱片。图形和交互均为本页自绘，无外部媒体请求。
- 仓库根目录运行 `node courses/mechanics/kinematics-1-5/check-scope.mjs`。在开发和构建预览中检查两种视口、投票、斜率读数、换向、播放暂停、复位、控件边界和跨页回退。

## P03 加速度指向圆心吗？（mk-1-5-03）

教材第 18 页式（1.48）至（1.50）与例 1.9，参考课件第 92–93 页。沿用 P02 的飞轮，半径 0.20 m，逆时针为正。只选一道方向判断题，按学生的选择提示还应考虑哪一种变化。

1. 第 1 秒末，ω = 2 rad/s、α = −2 rad/s²。分别预测切向、向心、斜向内侧三种方向。
2. 由带符号的弧坐标变化 Δs = rΔθ 得到 vτ = rω = 0.40 m/s。强调速率取绝对值。
3. 由 aτ = rα 得到 −0.40 m/s²，红色箭头沿顺时针切向。
4. 由 an = v²/r = rω² 得到 0.80 m/s²，蓝色箭头指向圆心。
5. 黑色合矢量大小约 0.89 m/s²。拖动 1–3 s 或半速播放，换向处停留 0.9 秒。左侧保留第 1 秒末的计算，右侧随时间更新。第 2 秒末法向分量消失，红色箭头即合矢量。比较第 1、3 秒末，角位置相同，速度反向，加速度相同。

### 教学与视觉参考

- [MIT 圆周运动加速度视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/10/)、[Physics Classroom 匀速圆周运动动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm)和[课堂互动活动](https://www.physicsclassroom.com/teacher-toolkits/circular-motion/circular-motion-complete-toolkit)。从匀速的向心箭头出发，改为先预测、再逐层显示变速情形，最后用换向时刻检验。
- [科学博物馆蒸汽机模型](https://collection.sciencemuseumgroup.org.uk/objects/co8559302/model-model-steam-engine)、[El Lissitzky 的 Proun 19D](https://www.moma.org/collection/works/79040/) 和 [Robert Delaunay 的 Windows](https://www.moma.org/collection/works/80024)。用轮辐、偏心色块和分色轮缘识别转动，叠加等比例加速度矢量。SVG 自绘，离线可用。
- 在根目录运行 `node courses/mechanics/kinematics-1-5/check-rim.mjs`。覆盖两种视口、开发与构建预览、选项反馈、动画、换向点、矢量正交及合成、内容边界、正反翻步和跨页。

## P04 哪座城市转得更快？（mk-1-5-04）

参考课件第 94–96 页，联系教材第 18 页式（1.48）、（1.50）与复习思考题 1.18。只比较自转，不展开重力修正。把地球近似为球体，在地心非旋转系中研究地面点。三城纬度取整，R = 6370 km，T ≈ 86400 s，按未舍入的 2π/T 计算，和原课件的近似值略有差别。

1. 投票选择北京、上海、广州或一样快，区分相同的角速度和不同的路程。
2. 经线剖面内从北京向地轴作垂线，垂足 C 是纬线圆圆心。纬线圆侧视呈线段，r = R cos φ。
3. 比较北京（40°）、上海（31°）、广州（23°），自转速率约为 355、397、426 m/s，速度均指向当地正东。
4. 北京的向心加速度约 0.0258 m/s²，沿 PC 指向地轴。仅在赤道上 C 和地心重合。
5. 先预测再拖动。北纬 60° 的速率和向心加速度大小均为赤道的一半。北极处二者为零。时间压缩至每 12 秒一转，金色点绕入背面时会被遮挡，纬线始终显示。经纬网是固定的观察参照。

### 教学与视觉参考

- [GeoGebra 角速度和线速度](https://www.geogebra.org/m/ns8c4cpw)、[NASA 地球影像竞猜](https://science.nasa.gov/earth/earth-observatory/where-on-earth-misr-mystery-image-quiz-12-3051/) 用于构思地图选择与即时反馈。[NASA 发射轨道教学](https://science.nasa.gov/learn/basics-of-space-flight/chapter14-1/) 用于教师追问低纬度向东发射的初速度优势。
- [NASA Rotating Blue Marble 动画](https://svs.gsfc.nasa.gov/3639) 和 [MoMA 地理设计展 Airways to Peace](https://assets.moma.org/documents/moma_catalogue_3138_300174104.pdf) 启发了球面投影、地表明暗与剖面叠绘。
- 地表陆地取自 [Natural Earth 1:110m Land](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/)，经 world-atlas 2.0.2、topojson-client 和 d3-geo 离线投影成 1440 × 720 等距圆柱路径。land.js 保留许可。浏览器端以正射投影反算经纬度，绘制球面，未添加项目依赖或外部请求。
- 仓库根目录运行 `node courses/mechanics/kinematics-1-5/check-latitude.mjs`，检查开发和构建预览、两种视口、答题、六处纬度、动画暂停复位、布局边界、跨页回退。

## P05 停下前还会转几圈？（mk-1-5-05）

教材第 18 页式（1.51）至（1.53），参考课件第 91、97–99 页。用一道胶片盘制动题串起三个关系式。选取便于心算的演示参数，不代表真实放映机的工作转速。取逆时针为正，恒定的负角加速度持续到盘面第一次停止，随后保持静止。

1. 初始转速每秒 1 圈，α = −π/2 rad/s²。等时间隔的四帧标记由同一运动方程计算。先请学生投票，讨论能否直接用初始角速度乘时间。
2. 角速度随时间线性减小。用 ω = ω₀ + αt 求出停止时间 4 s。
3. 从梯形面积得到 Δθ = ω₀t + αt²/2。停止时三角形面积为 4π rad，对应 2 圈。拖到第 2 秒末，已转 1.5 圈。
4. 消去时间，得到 ω² − ω₀² = 2αΔθ，进而 N = ω₀²/(4π|α|)。没有换向，才可以直接用正的角位移计算经过的总圈数。
5. 初始转速加倍，制动强度取原来的 1、2、4 倍，分别在 8、4、2 s 后停止，转过 8、4、2 圈。选项展示最终结果，重播可观察全过程。实线为新实验，虚线为初始实验，横纵轴量程均扩大到原来的两倍。

### 教学与视觉参考

- [OpenStax 恒角加速度转动](https://openstax.org/books/university-physics-volume-1/pages/10-2-rotation-with-constant-angular-acceleration)、[MIT 由角加速度求角位置的视频](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/resources/10-2/)、[GeoGebra 转动实验](https://www.geogebra.org/m/u3VWRUqy)用于设计公式顺序及联动读数。借鉴 [Stop on the Line](https://phisicos.com/games/motion/stop-on-the-line/) 的定点制动目标，改成限定停止圈数。
- [胶片盘照片](https://commons.wikimedia.org/wiki/File:Film_reel.jpg)、[美国国会图书馆胶片规格图解](https://blogs.loc.gov/now-see-hear/2023/10/for-your-consideration-all-about-film-formats/)、[Saul Bass 电影海报](https://www.moma.org/collection/works/4824)及[维尔托夫《持摄影机的人》](https://www.moma.org/collection/works/303131)启发了开孔盘面、齿孔胶片、橙黑配色和连续分镜。原生 SVG 自绘，无外部资源请求。
- 仓库根目录运行 `node courses/mechanics/kinematics-1-5/check-reel.mjs`。测试两种视口和两种运行模式，验证盘面转角、圈数、图形面积、制动选项、播放暂停、复位、版面和往返翻页。

## P06 平均速率一样吗？（mk-1-5-06）

取参考课件第 102 页及第 103 页 c 项，配合教材第 18 页式（1.48）至（1.49）。第 104–106 页的飞轮例题已在 P02–03 讲过。这里只用一道判断题，辨析匀变速圆周运动的条件以及首末速率平均法的适用范围。

1. 同一辆模型车在半径 1 m 的圆轨道上做两次独立试跑。都逆时针前进，2 s 内速率从 1 增至 3 m/s。投票后再给出完整速率图。
2. 甲的速率为 1 + t，乙为 1 + t²/2（SI）。第 1 秒末，甲速率较大，两条图线的斜率却相等。时间条可在 0–2 s 内拖动，按半速播放。
3. 取逆时针为正，切向加速度分量等于速率对时间的导数。甲的分量恒定，箭头随切线转动；乙的分量从 0 增至 2 m/s²。两次只有甲的角加速度恒定。
4. 两条轨迹的累计弧长分别为 t + t²/2、t + t³/6（SI）。图中斜纹面积为 2/3 m，正好等于终点的路程差。
5. 平均速率分别是 2 和 5/3 m/s。速率随时间线性变化足以保证首末平均公式成立。非线性情形仍需按总路程除以总时间计算，不能仅凭首末值断定。

### 教学与视觉参考

- [OpenStax 匀加速运动](https://openstax.org/books/university-physics-volume-1/pages/3-4-motion-with-constant-acceleration)、[Khan Academy 图像视频](https://www.khanacademy.org/science/physics/one-dimensional-motion/displacement-velocity-time/v/velocity-time-graphs)、[GeoGebra 速度随时间变化](https://www.geogebra.org/m/pe7ucHNr)用于组织端点、斜率和面积的逐步比较。[Physics Classroom Pace Tracer 2](https://www.physicsclassroom.com/Physics-Interactives/1-D-Kinematics/Pace-Tracer-2)启发同步回放和预测反馈。
- [北京环形试车场影像](https://commons.wikimedia.org/wiki/File%3ACircular_Test_Track%2C_Beijing_-_satellite_image_%281967-09-20%29.jpg)、[MoMA 汽车设计展图录](https://assets.moma.org/documents/moma_catalogue_411_300063104.pdf)、[Formula 1 计时界面](https://www.formula1.com/nl-NL/latest/article/f1-live-timing-bigger-and-better-than-ever.3wTlvar6VFvyDbm8GWnyMM)用于俯视构图、车身简化与双色数据比较。SVG 自绘，离线可用。
- 从仓库根目录运行 `node courses/mechanics/kinematics-1-5/check-pace.mjs`，检查两种视口、开发和构建预览、投票反馈、五个时刻的角位置与速率图坐标、切向箭头、终点路程、播放暂停、版面边界和跨页往返。
