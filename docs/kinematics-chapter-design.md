# 第一章分节页：从运动影像到物理量

目录不是一张课件。它先给出一个短观察，再让人快速找到各节课件。观察可以跳过，不是作业。§1.2 的课件未发布，入口状态和之后几节保持原样。

## 参考与采用

| 来源 | 在页面中的用途 |
| --- | --- |
| [Étienne-Jules Marey，《飞鸟》，Met 藏品 2005.100.820](https://www.metmuseum.org/art/collection/search/286544)；[Marey 的 Scientific American Supplement 文章](https://www.scientificamerican.com/article/photography-of-moving-objects-and-the-study-of-animal-movement-by-chrono-photography/) | 在页末展示馆方公开的原图，说明如何从一连串姿态读出运动。图标明作者、馆藏，按馆方 Public Domain 原图缩至 1600 px 并转为 WebP，不裁去照片内容。 |
| [Norman McLaren，《双人舞》，加拿大国家电影局](https://www.nfb.ca/film/pas_de_deux_en/) | 借暗场上留住先前动作轮廓的处理。同屏的亮点、浅色旧点、空心未来点是原创矢量图，不复制影片片段；页末链接到片方，不嵌入第三方播放器。 |
| [Josef Müller-Brockmann，《Musica Viva》，MoMA](https://www.moma.org/collection/works/4885/) | 借有限色彩、反复几何和清晰的左侧信息轴；不复刻海报。章名、动图、分节索引各有自己的阅读层次，删除上一版六个边框卡片。 |
| [PhET: The Moving Man](https://phet.colorado.edu/en/simulations/moving-man)；[Open Source Physics 的 Tracker](https://www.compadre.org/osp/webdocs/Tools.cfm?t=Tracker) | 手动拖动时刻，查看对应位置；按等时间间隔留点。Tracker 作为由真实拍摄影像进入测量的延伸链接。 |
| [The Physics Aviary：Velocity Graph Matching Challenge](https://www.thephysicsaviary.com/Physics/Curriculum/singlepage.php?ID=289) | 借鉴“先预测，再用可见反馈检验”的教学节奏。目录中只做无评分的二选一观察：同样一秒，哪段沿曲线走得更远？反馈直接高亮相应路程。 |

本页动图是模型示意，不是飞鸟实拍数据。令 (u=t/6)，曲线弧长占比为 (s/L=(u+2u^2)/3)。以实际 SVG 路径弧长采样，不用 Bézier 参数代替路程。0–1 s 走过总弧长的 (2/27)，5–6 s 走过 (7/27)。时间步长相同，用弧长比较平均速率，不把弦长当路程。动画默认静止，可拖动、播放、暂停、重播；页面切走就暂停。互动与馆藏图片均在本地提供，无需联网加载外部播放器。
