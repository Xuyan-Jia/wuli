# 悟理 · 外部视觉素材技能（试运行 v0.1）

## 目标

按完整教学单元分批重构，2–3 页只是常见粒度，不是限制。长期目标、美学规范和协作流程以 [根 README](../README.md) 为准；本文件仅维护外部素材的具体操作。先围绕内容筛选高水平科学摄影、专业科学插画和艺术图像，再下载实际原图、审视画质和构图、用于页面制作。优先视觉质量，不在初筛阶段以开放许可为必要条件；保留出处，正式发布前核实授权。不得把模拟图冒充真实摄影，不得以排版通过替代艺术验收。

## 输入

每批 1–6 张原图。使用 JSON，不加 Markdown 代码围栏：

```json
{"assets":[{"name":"soap_film.jpg","url":"https://upload.wikimedia.org/wikipedia/commons/1/1e/Soap_Film_3.jpg","source":"https://commons.wikimedia.org/wiki/File:Soap_Film_3.jpg","purpose":"薄膜干涉开篇的真实科学摄影"}]}
```

`name` 为简单英文文件名，支持 jpg/jpeg/png/webp/gif/tif/tiff。`url` 是直接 HTTPS 原图地址，不是文章页面。可附 source、credit、purpose。无需 API key。禁止提交私有链接、带凭据的 URL 或个人信息。仓库公开，Issue 和 Actions artifact 可能被其他用户访问。

## ChatGPT 调用流程（已通过单图端到端试验）

1. 检查最新仓库树与本说明。搜索、比较真实作品，确认原图地址。
2. 调用 GitHub 创建 Issue 接口，目标仓库（原项目为 `Xuyan-Jia/wuli`，复用者使用自己的仓库），标题 `wuli-assets: <批次主题>`，正文为原始 JSON。仅在获得用户授权后执行这一远程写操作。工作流仅接受仓库所有者创建的请求；不接受公众提交的任务，不执行 Issue 中的命令。
3. 查找由该 Issue 触发的 Actions run（事件 `issues`，run-name 为 `Wuli assets issue #<编号>`）。可用 GitHub workflow run 列表/查询接口。检查运行是否成功，再列出 artifact，获取 `wuli-assets-<run_id>` 的 ZIP。
4. 验证能否把实际 ZIP 文件交给当前课件制作环境。只有原始字节实际到达并可解码后，才算素材获取成功。核对 `sources.json` 中的文件名、长度、SHA-256、来源；检查图像完整解码、像素尺寸、清晰度和内容。
5. 仅选择真正需要的素材，进行构图、裁剪、色彩处理、浏览器渲染与美学自审。不自动提交图像或修改课件。未经授权不正式公开使用未获许可作品。
6. 若 Issue、Actions、artifact 或原图交接失败，明确报告失败环节；使用下面的本地备选方式。不能声称已经自动下载或使用未取得的图像。

## 本地备选（macOS）

把素材清单保存为 JSON，然后在 website 根目录运行：

```bash
python3 tools/fetch_assets.py /path/to/manifest.json --output ".cache/visual-assets/batch-01"
```

已有终端代理优先；没有代理环境变量时自动读取 macOS 系统 HTTPS/SOCKS 代理（例如 127.0.0.1:6789），不修改系统设置。无第三方 Python 依赖。每张图片上限 40 MiB，连接超时 10 秒、下载超时 90 秒；只接受 HTTPS 与匹配的图像 MIME 签名；不会覆盖已有输出目录。原始图像不压缩。`file` 类型识别不是完整图像解码验证，制作时仍需打开核查。任一下载失败则整批不发布输出目录。

GitHub 手动备选：Actions → Wuli visual assets → Run workflow，粘贴 JSON manifest。工作流只打包临时 artifact，3 天保留，不自动改 main、不提交图片、不读取自定义 secret。

## 状态

v0.1 已于 2026-12-05 完成单张 Wikimedia 高清图像的端到端测试：[Issue #2](https://github.com/Xuyan-Jia/wuli/issues/2) → [Actions 成功运行](https://github.com/Xuyan-Jia/wuli/actions/runs/47525945534) → artifact 15935133082 → 原图 ZIP 回传、完整性检查与图像解码。测试图片为 Soap Film 3.jpg（5184 × 2916）。其他网站与多图批次仍需按实际结果核验。

GitHub 里的 Markdown 是工作约定，不是自动注册到 ChatGPT 的可执行技能。ChatGPT 必须实际读取本说明并调用可用 GitHub 工具。若直传失败，用户可从 Actions 下载 ZIP 后上传到对话。

## 素材存放规范

- 禁止将悟理素材下载到桌面。
- 候选原图统一存放在 website/.cache/visual-assets/。
- 正式课件素材存放在对应课程的 assets/。
- 跨课程公共素材存放在 shared/assets/。
- 安装包默认从 ~/Downloads/ 读取，自动解压安装。
