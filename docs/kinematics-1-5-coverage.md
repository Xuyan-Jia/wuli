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
