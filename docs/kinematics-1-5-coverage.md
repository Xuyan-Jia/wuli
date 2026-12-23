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
