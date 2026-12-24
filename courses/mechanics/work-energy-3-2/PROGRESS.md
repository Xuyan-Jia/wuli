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

## P03 弹性力的功

原课件第 18–19 页。引入跨越原长位置的例题，沿用课件的轻弹簧模型，水平面光滑，整个区间满足胡克定律。滑块可从压缩 10 cm 处由静止释放。本页按位置取样，拖动用于选取向右行程的终点，往回拖是回看，不代表一次新的反向运动。

1. 先问弹力方向。这里画的是弹簧对滑块的力，不能用外力的符号。位置刻度 25 px/cm，原点对应弹簧原长，向右为正。
2. 回到原长的过程中弹力逐渐减小到零。图上横轴为厘米，积分换成米。面积为 1 J。此刻弹力为零，累计功却最大。
3. 直接拖动图中滑块，或用右侧控件取样。绿色实心表示正功，橙红斜线表示负功。两种符号对应本题向右运动；若反向积分，功也反号。到 +6 cm 时，1.00 − 0.36 = 0.64 J。到 +10 cm 时，位移为 20 cm，弹力总功为零。
4. 推广至任意始末位置。联系重力和万有引力，说明保守力沿闭合路径做功为零。反问反过来是否成立：一次做功为零并不要求路径闭合。下一页比较滑动摩擦力。

### 素材与设计

- [OpenStax §7.1](https://openstax.org/books/university-physics-volume-1/pages/7-1-work)、[Khan Academy 面积法视频](https://www.youtube.com/watch?v=z01om-Qk2xM)、[PhET Hooke’s Law](https://phet.colorado.edu/en/simulations/hookes-law) 和 [GeoGebra Work Diagram](https://www.geogebra.org/m/KJDZXzVt) 提供弹力方向、面积法和拖动终点的教学参考。
- [Cooper Hewitt · Braun 唱臂秤](https://www.cooperhewitt.org/2018/02/28/pleasing-the-eye-and-the-ear/)、[Science Museum Group · 弹簧秤](https://collection.sciencemuseumgroup.org.uk/objects/co58041/fishermans-spring-balance-no-15-to-weigh-up-to-40lb-by-1-2lb) 提供仪器、指针与刻度设计参考。滑块、弹簧和图线均为原创 SVG，无外部媒体依赖。

## P04 滑动摩擦力的功

对应原课件第 20 页。区分固定地面上的路径问题和运动接触面上的功的符号。前三步俯视，货箱按质点处理，外力引导货箱沿指定路线滑行，保证途中有速率，接触面的滑动摩擦力大小恒为 2 N。仅求摩擦力做的功。两段交界可停下后再出发，不计转向过程的额外路程。

1. 直线和半圆弧都从 a 到 b。先预测，再区分路程和位移。
2. 地面固定，每一段摩擦力都与速度反向。路程元 ds 为正，沿路累加负功。
3. 直道长 6 m，半圆弧长 3π m。直道反向时摩擦力也反向，功仍为 −12 J。沿闭合路线一周摩擦力做功为 −(6π + 12) J，承接上一页的保守力。
4. 换成侧视图，在地面参考系比较两次独立实验。上带瞬间只作为水平运动的初态。在 0 到 1 s 内箱速始终向右，两个带速设置下均未达到共速。切换带速会在同一时刻对照两个实验，拖动时间查看每次实验。速度箭头同尺度，红色为货箱所受摩擦力。带面静止时，箱速从 2 降到 1 m/s，位移 1.5 m，功 −3 J；带面向右 4 m/s 时，箱速从 2 升到 3 m/s，位移 2.5 m，功 +5 J。可追问这两个功与货箱速度变化的关系，引出 §3.3 动能定理。

### 素材与设计

- [OpenStax 非保守力](https://openstax.org/books/college-physics-2e/pages/7-5-nonconservative-forces)、[PhET 力与运动](https://phet.colorado.edu/en/simulations/forces-and-motion-basics) 及[传送带功的例题视频](https://www.youtube.com/watch?v=hBPUELSzEJ4) 提供路径比较、控制变量和参考系问题的设计线索。
- [MoMA · Kauffer 交通海报](https://www.moma.org/collection/works/6554)、[美国国会图书馆 · 装运货箱照片](https://www.loc.gov/item/2017743799/) 用于路线配色与包装结构参考。货箱、路线、传送带与数据联动均为原创，无外部媒体依赖。
