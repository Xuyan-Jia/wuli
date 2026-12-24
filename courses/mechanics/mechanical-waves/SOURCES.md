# 第七章 · 入口与目录

分节依据吴百诗《大学物理》彩色版修订本 B 上册，第七章，第 131–154 页。引入问题对应 §7.1 和参考课件第 5–7 页。各节待发布页为原创思考题。

封面与交互图由悟理原创。白线表示理想弦上的单向简谐横波，金点为固定平衡位置的质点，细线为版画式衬纹，不代表其他波。横纵比例为示意。拖动一个周期，波峰向右移动一个波长，金点完成一次振动。播放周期 6 秒供观察。

## 设计参考

- [Daniel Russell 的质点运动演示](https://www.acs.psu.edu/drussell/demos/waves/wavemotion.html)启发了跟踪单点的观察任务。
- [PhET 绳波](https://phet.colorado.edu/en/simulations/wave-on-a-string)和 [Wave Machine Demonstration](https://www.youtube.com/watch?v=VE520z_ugcU)用于比较连续弦与离散振子的表现。入口只保留播放、时间与复位。
- [Wave Master](https://www.youtube.com/watch?v=BD_EbpcTivo)的波形匹配思路用于拖动时间找到相同波形。
- [Reuben Margolin · Helio Curve](https://www.reubenmargolin.com/waves/helio-curve/)与[大都会艺术博物馆北斋版画研究](https://www.metmuseum.org/essays/hokusai-great-wave)启发了层叠线条、深蓝底色与浅色轮廓。

未嵌入第三方图像、视频、字体或代码。

## §7.1 P01　波峰与绳上的标记

吴百诗《大学物理》上册印刷第 132 页 §7.1.1，参考课件第 5–7 页。这里把周期波化为单个脉冲，用同一质点的运动引出传播。学校习题册第七章第 1–3 题涉及波函数，留到 §7.2。

- [Iowa State · Hand-Driven Waves](https://learning.physics.iastate.edu/hand-driven-waves) 和 [绳波实验录像](https://www.youtube.com/watch?v=QF9RpBMd6fg)提供了单脉冲观察场景。
- [Exploratorium 波动机](https://annex.exploratorium.edu/texnet/exhibits/motion/wave_machine/)与 [Desmos · Wave Pulses w/ Challenges](https://www.desmos.com/calculator/wib9tfyysx)启发了慢放、拖动和预测后验证。
- 参考[马雷的连续摄影](https://www.metmuseum.org/art/collection/search/265094)在同一空间记录先后位置的方式。白绳为当前时刻，淡青线为较早时刻的轮廓。

绳与标记均由程序原创绘制。模型为无色散理想长绳上的单个升余弦脉冲，忽略反射。复位恢复当前讲解步骤的观察时刻。

## §7.1 P02　振动怎样传到远处？

吴百诗《大学物理》彩色版修订本 B 上册第 132 页 §7.1.1，参考课件第 5 页。用同一驱动端运动比较两个独立实验。课堂问题为原创：预测 A、B 谁先达到第一个位移峰值。

- [Exploratorium · Wave Machine](https://annex.exploratorium.edu/texnet/exhibits/motion/wave_machine/) 与 [Bell Labs 演示录像](https://www.youtube.com/watch?v=YQHbRw_hyz4)提示把相邻单元间的弹性联系直接呈现出来。原装置是扭转波动机，本页另用张紧轻绳上的小球。
- [Berry College · Coupled Oscillators](https://osp.berry.edu/CoupledOscillatorsThreeSprings.html)、[Desmos 脉冲挑战](https://www.desmos.com/calculator/nzqrbmw6tu)用于设计控制变量和暂停比对。
- [Calder · Black Clouds](https://www.metmuseum.org/art/collection/search/499547)与 [Cooper Hewitt · A Harmony of Contrasts](https://www.cooperhewitt.org/2018/08/05/aharmonyofcontrasts/)启发了细线与实体、暖色单点与冷色序列的对照。画面和算法均原创。

用相邻绳段张力的竖直合力作小振幅近似，时间单位为 √(ma/T)，中央差分步长 1/60。初始各球静止，源端施加一次平滑脉冲。仅展示长链前段。灰色竖线为位置参考，不是悬线。控件用于切换同一时间的实验结果，不模拟动态接绳或剪绳。
