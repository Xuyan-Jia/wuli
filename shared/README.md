# WULI 公共代码库

项目目标、L4 美学规范、开发与验收流程见 [根 README](../README.md)。本文件只维护公共库 API 和模型约定。

## 开发原则

- 优先读取并复用已有公共函数。
- 物理计算与绘图、DOM、交互控制分离。
- 不为简单的原生 HTML/SVG 操作重复建立封装。
- 仅沉淀成熟或明确具有复用价值的功能。
- 不引入不必要的第三方依赖。

## physics/waves.js

- waveField(x, t, {amplitude, k, omega, phase})
- interferenceIntensity(I1, I2, phase)
- resultantAmplitude(A1, A2, phase)
- phaseDifference(opticalPath, wavelength)

## physics/optics.js

- refractionAngle(i, n1, n2)
- fresnelNormal(n1, n2) -> {r, t, R, T}
- reflectionPhase(n1, n2)
- thinFilmOpticalPath(d, n1, n2, i)
- thinFilmIntensity(d, n1, n2, i, wavelength, reflectionPhaseDifference)
- wedgeFringeSpacing(wavelength, n, theta)
- newtonFilmThickness(rho, R)
- newtonDarkRadius(m, wavelength, R, n)

## visualization/curves.js

- sampleFunction(fn, min, max, samples)
- curvePath(fn, x, y, width, scale, samples)

## 统一约定

- 角度和相位采用弧度。
- 同一次物理计算中的长度使用统一单位。
- 光学模型默认透明、无吸收、各向同性、非磁性介质。
- 强度和振幅输入采用非负值。
- 波长、折射率、曲率半径采用正值。
- thinFilmIntensity 是等振幅双光束归一化强度，
  不是实际反射率。
- null 表示相应物理结果不存在或无定义。
- 牛顿环暗纹半径采用近轴近似，中心间隙为零。
- 曲线绘制采用 SVG 坐标，y 轴向下。
- samples 表示采样区间数，包含 samples+1 个采样点。

## 后续开发

experiments/ 在完整交互实验具有实际复用需求时建立。

## 课件中的局部文字排版

本机运行 `npm run dev`，从 `127.0.0.1` 打开任意正式课件。进入「编辑模式」，点击文字或读数。

- 在「文字与数字」中直接改写普通文本。遇到多行、嵌套标签或图组时，先用下拉菜单选取相应文字段落。
- 在输入框中拖选，也可以点击「画面选字」后在投影画面上拖选同一段里的几个字。蓝色高亮标出选区。选择字体、字号（画布 px）或颜色。选中数字时可以保留单位的原格式。
- 「清除选区格式」只清除选中部分的局部样式。「取消选区」回到原有的整框操作，局部格式优先于整框样式。支持撤销、重做和保存到项目。
- 动态读数由课件计算，只改样式。选择整段数字后，位数改变时格式跟随数值。KaTeX 公式仍整体排版。位图、视频和画布里的像素文字没有可编辑的文本节点。

新字体统一注册在 `shared/editor/schema.js` 的 `fonts`。网页字体需在所有相应课件加载。新动态读数使用 `output` 或为容器加 `data-live-value`，动画通过容器的 `textContent` 更新。局部样式保存为原文、文字段编号与不重叠的半开区间，写入各课件现有的 `layout.overrides.json`。文字按纯文本渲染，无需改动旧版排版文件。源码更改文案后，原文失配的记录不会套在新句子上。
