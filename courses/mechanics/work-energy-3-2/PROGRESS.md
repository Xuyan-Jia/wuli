# §3.2 几种常见力的功

## P01 重力的功

对应原课件第 11–13 页。延续原待发布页的两条滑道问题。近地匀强重力场，地面参考系，小球按质点处理。两条滑道是相同端点的侧视示意，纵向每米 80 px，画中的山水不表示真实地形尺度。只求重力功。可设滑道光滑且小球初速度足够，避免把到达条件与功的计算混淆。

1. 先投票。沿弯道滑行的路程更长，重力做功是否更多？注意 h 是相对同一水平面的高度。
2. 取向上为正，小球重 20 N。dA_G = −mg dh。课件中的“下降高度”相当于这里的 −dh。水平位移的贡献为零。下降段 dh < 0，上升段 dh > 0。
3. 先预测，再拖动。弯道的两段功分别是 mg(h_a − h_c) 和 mg(h_c − h_b)。谷底从 1 m 降到 0 m，第一段由 100 J 变为 120 J，第二段由 −20 J 变为 −40 J。中间高度相消。直道和弯道的重力功都为 80 J。
4. 沿任意路径积分。弯道去、直道回，+80 J 与 −80 J 抵消。闭合路径结论仅针对重力，不能推广到任意力。下一页比较万有引力大小随距离改变时怎样积分。

### 素材与设计

- [OpenStax 第七章](https://openstax.org/books/university-physics-volume-1/pages/7-summary)、[Khan Academy 重力功视频](https://www.youtube.com/watch?v=5xNVxec4cME) 核对路径无关的表述。[PhET Energy Skate Park](https://phet.colorado.edu/en/simulations/energy-skate-park) 启发固定两端、调整中间轨道的交互。
- [克利夫兰艺术博物馆 · Mountains of the Immortals](https://www.clevelandart.org/art/1997.95) 和 [Cooper Hewitt · Topographies](https://www.cooperhewitt.org/2015/05/29/topographies/) 提供青绿背景、层叠轮廓和地形线条的参考。山水、松林与轨迹为原创 SVG，无第三方媒体依赖。

## P02 万有引力的功

原课件第 14–17 页。固定均匀球体，质点在球外运动，只求球体引力做的功。金线为给定路径，可有其他力参与，未假定只受引力。球纹为插图，圆心和半径才是模型参数。

1. 上页的重力大小不变，这里大小与方向都变。虚线圆标出端点所在的等距圆，R 是球半径，端点距离均从球心量起。
2. 青色元位移沿切线，金色为沿向外径向的有符号投影（局部放大）。也可从 r² = **r**·**r** 两边微分，得到 r dr = **r**·d**r**。不要把 dr 当作路程元。
3. −1/r 是 1/r² 的原函数；积分后先代终点再代起点。沿路 r 多次折返时，可分段积分，中间端点的贡献成对相消。
4. 以 G₀Mm/R 为功的单位，从 2R 到 1.5R、2R、4R 分别得到 1/6、0、−1/4。两条路径的极角变化相同，绕远时在基准半径上叠加 R sin²(πt)，t 为从 0 到 1 的路径参数。选 2R，基准为圆弧，逐段零功；绕远先到 3R，再回到 2R，两段分别为 −1/6、+1/6。下一页讲弹性力的功。

### 素材与设计

- [OpenStax §13.3](https://openstax.org/books/university-physics-volume-1/pages/13-3-gravitational-potential-energy-and-total-energy)、[Path Independence – Gravity](https://www.youtube.com/watch?v=fLuyZ7ayDog) 和 [PhET Gravity and Orbits](https://phet.colorado.edu/en/simulations/gravity-and-orbits) 提供径向投影、力矢量及参数对照参考。
- [NASA 木星云带](https://science.nasa.gov/photojournal/jupiters-bands/)、[旅行者金唱片](https://science.nasa.gov/resource/voyager-golden-record/) 与 [约翰斯·霍普金斯大学手绘星图集](https://sterncenter.library.jhu.edu/early-book-collections/hand-colored-celestial-atlases/) 提供球面条纹和刻度参考。图形与交互为原创，运行时无需外部资源。
