# §1.4 用自然坐标表示位移、速度和加速度

## P01 沿着弯道，怎样量位置？（mk-1-4-01）

衔接 §1.1 的沿轨道定位与 §1.3 的矢量速度。依据吴百诗《大学物理》上册印刷页 12–13，图 1.12、式（1.30）至（1.32），对照《第一章 质点运动学》65–69 页相关内容。

1. 让学生为调度员选择读数。圆弧上到圆心的距离不变，沿指定方向量出的弧长可以区分位置。
2. 拖过原点，比较 −60、0、120 m。负号说明在哪一侧，无法据此判断行进方向。
3. 播放从 P 到 Q 的行程。半径 120 m，圆心角 120°，弧长 80π m，弦长 120√3 m。若中途折返，路程还等于坐标变化量的绝对值吗？
4. 先预测，再缩小圆心角。虚线延长弦的方向。3° 时弧长约 6.2832 m，弦长约 6.2825 m，弦弧比趋于 1。动画只取正向，课堂补问从另一侧逼近时分子和分母的符号。
5. 在 P 固定切向正方向，切换行驶方向。比较速度与单位切向量，区分有符号的坐标变化率和非负速率。收束问题：若速率不变，速度矢量还会变吗？

后续待讲：切向和法向加速度大小的推导、曲率半径、圆周运动、想想看 1.12–1.13 及配套习题第 3、4 题。

## 素材与取舍

- [GeoGebra 弧长交互](https://www.geogebra.org/m/e2akDj7E) 与 [弧长参数化视频](https://www.youtube.com/watch?v=Eg4uLR_pv9U) 用于设计两点靠近、观察弦弧比、过渡到单位切向量的步骤。
- [The Physics Classroom 圆周运动动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm) 与 [交互活动单](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf?lang=en-US) 启发了先猜箭头、再切换方向的挑战。
- [兰德瓦瑟高架桥](https://www.myswitzerland.com/en-us/experiences/rhaetian-railways-landwasser-viaduct) 与 [雷蒂亚铁路海报档案](https://plakatarchiv.com/verkehr/GR_Raethische_Bahn/documents/doc1/pdf/full.pdf) 提供山谷铁路、红车与深绿林地的视觉参考。改用正投影俯视，避免透视缩短弦长。地形和车辆由本页 SVG 绘制，示意轨道无地理对应。未嵌入第三方影音或远程脚本。

## 复核

在仓库根目录运行 `node courses/mechanics/kinematics-1-4/check-natural.mjs`。检查两种视口、五步往返、原点两侧、列车动画、弦弧比、反向读数与编辑器排版接口。目录进出由 `npm run test:slides` 覆盖。

## P02 匀速过弯，也有加速度吗？（mk-1-4-02）

吴百诗上册第 13–14 页，图 1.13–1.15、式（1.33）至（1.34），衔接原课件第 66–70 页的局部切线、法线与速度投影。接续 P01 的圆轨道，取顺行方向为正。本页解决方向和分解问题，分量大小及曲率半径留到后续。

1. 播放过弯，判断两个速度是否相同。车速 12 m/s，圆弧半径 120 m，起止切线相差 36°。放映时间经过压缩，车头白点代表质点。
2. 平移两支速度箭头到共同起点。粉色箭头从初速度末端指向末速度末端。切换末速率 12、18、6 m/s，比较方向和长度。
3. 让初速度等长转到末速度方向，得到中间点 E。青色箭头是转向增量，橙色箭头是沿末速度方向的变速增量。减速时橙色箭头反向。此处下标表示增量的来源，有限时间内通常不是正交投影。
4. 拖动或播放 Q 靠近 P。令圆心角 θ 由 36° 减到 2°，按恒定切向加速度计算末速率平方 144 + 180 θ/36°。每帧对两个增量同比放大，虚线沿转向增量延长，标出两矢量的夹角 90° + θ/2。请学生辨别图中 91° 与极限值 90°。不要从放大图读取实际增量大小。
5. 另取三列车经过同一个 P 的瞬间，速率都为 12 m/s，法向加速度 1.2 m/s²，切向加速度分别为 0、+1.6、−1.6 m/s²。合加速度按平行四边形绘制。追问制动时合加速度与速度的夹角是锐角还是钝角。

### 设计参考与复核

- [MIT 圆周运动加速度方向视频](https://www.youtube.com/watch?v=l_NW5pPXhg4)、[GeoGebra 圆周运动加速度](https://www.geogebra.org/m/qVFcfY4W) 和 [切向与向心分量演示](https://www.geogebra.org/m/B5avFf98) 用于比较速度三角形和轨道上的分量图。先对齐起点，再展示矢量差。
- [UCSD 圆周运动模拟](https://ptsai.physics.ucsd.edu/Phys1_Sim_1A_CircularMotionBasic_SimCode01.html) 与 [The Physics Classroom 动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm) 启发了先猜测再切换运动状态的课堂活动。
- [瑞士铁路海报](https://vintageposterarchives.com/products/zermatt-alpine-railway-matterhorn-1930s) 和 [MoMA 海报图录](https://www.moma.org/documents/moma_catalogue_2753_300299007.pdf#page=85) 提供几何山形和铁路构图参考。夜景、列车、桥梁、矢量及动画均由本页代码绘制，无外部资源请求。
- 从仓库根目录运行 `node courses/mechanics/kinematics-1-4/check-turn.mjs`，覆盖开发与构建预览、两种视口、五步往返、变速控制、夹角极限、跨页返回。P01 独立脚本继续保留。
