# §1.4 用自然坐标表示位移、速度和加速度

## P01 沿着弯道，怎样量位置？（mk-1-4-01）

衔接 §1.1 的沿轨道定位与 §1.3 的矢量速度。依据吴百诗《大学物理》上册印刷页 12–13，图 1.12、式（1.30）至（1.32），对照《第一章 质点运动学》65–69 页相关内容。

1. 让学生为调度员选择读数。圆弧上到圆心的距离不变，沿指定方向量出的弧长可以区分位置。
2. 拖过原点，比较 −60、0、120 m。负号说明在哪一侧，无法据此判断行进方向。
3. 播放从 P 到 Q 的行程。半径 120 m，圆心角 120°，弧长 80π m，弦长 120√3 m。若中途折返，路程还等于坐标变化量的绝对值吗？
4. 先预测，再缩小圆心角。虚线延长弦的方向。3° 时弧长约 6.2832 m，弦长约 6.2825 m，弦弧比趋于 1。动画只取正向，课堂补问从另一侧逼近时分子和分母的符号。
5. 在 P 固定切向正方向，切换行驶方向。比较速度与单位切向量，区分有符号的坐标变化率和非负速率。收束问题：若速率不变，速度矢量还会变吗？

后续待讲：切向和法向加速度、曲率半径、圆周运动、想想看 1.12–1.13 及配套习题第 3、4 题。

## 素材与取舍

- [GeoGebra 弧长交互](https://www.geogebra.org/m/e2akDj7E) 与 [弧长参数化视频](https://www.youtube.com/watch?v=Eg4uLR_pv9U) 用于设计两点靠近、观察弦弧比、过渡到单位切向量的步骤。
- [The Physics Classroom 圆周运动动画](https://www.physicsclassroom.com/mmedia/circmot/ucm.cfm) 与 [交互活动单](https://www.physicsclassroom.com/getattachment/Physics-Interactives/Circular-and-Satellite-Motion/Uniform-Circular-Motion/Uniform-Circular-Motion-Exercise/CircMotionActivity.pdf?lang=en-US) 启发了先猜箭头、再切换方向的挑战。
- [兰德瓦瑟高架桥](https://www.myswitzerland.com/en-us/experiences/rhaetian-railways-landwasser-viaduct) 与 [雷蒂亚铁路海报档案](https://plakatarchiv.com/verkehr/GR_Raethische_Bahn/documents/doc1/pdf/full.pdf) 提供山谷铁路、红车与深绿林地的视觉参考。改用正投影俯视，避免透视缩短弦长。地形和车辆由本页 SVG 绘制，示意轨道无地理对应。未嵌入第三方影音或远程脚本。

## 复核

在仓库根目录运行 `node courses/mechanics/kinematics-1-4/check-natural.mjs`。检查两种视口、五步往返、原点两侧、列车动画、弦弧比、反向读数与编辑器排版接口。目录进出由 `npm run test:slides` 覆盖。
