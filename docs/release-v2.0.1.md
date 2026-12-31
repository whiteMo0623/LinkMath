# LinkMath 2.0.1

在 Mac 版 WPS 文字中选中含 LaTeX 的段落，点击 **LinkMath → LaTeX ⇄ MathType** 批量转换。双击支持的公式可原位编辑，也可以从光标处插入新公式。

**仅适用于 Apple 芯片 Mac · macOS 13 或更高版本 · 需要支持 JS 加载项的 WPS 文字。**

[下载 arm64 安装包](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.1/LinkMath-macOS-v2.0.1-arm64.zip) · [SHA-256 校验文件](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.1/LinkMath-macOS-v2.0.1-arm64.zip.sha256) · [使用指南](https://whitemo0623.github.io/LinkMath/guide/) · [观看 90 秒操作演示](https://whitemo0623.github.io/LinkMath/#film)

### 本次修复

- 在根号空位输入一次 `x`，输入法提交后仍保留变量。需要乘号时，可在「键盘」中选择 `×`。
- 保存时记录公式字号。例如正文为 13 pt 时，重新编辑 16 pt 矩阵仍可读到 16 pt。旧公式缺少字号信息时，仅在预览宽高能唯一匹配时恢复。手动缩放过的旧公式请在保存前核对字号。
- 在可视化区按 **⌘ + 回车** 保存时，不再同时触发添加矩阵行的命令。

### 安装与升级

1. 将 ZIP 和校验文件放在同一目录。在终端进入该目录，运行 `shasum -a 256 -c LinkMath-macOS-v2.0.1-arm64.zip.sha256`，确认显示 `OK` 后再解压。
2. 首次使用前请先打开一次 WPS。升级时请保存文档、退出 WPS 与 LinkMath 并备份旧版。将新的 LinkMath.app 拖到「应用程序」中。
3. 启动 LinkMath，点 **安装或更新 WPS 加载项**。重新打开 WPS，用一份文档副本试用。信任加载项前核对名称 `LaTeXToMathTypeSelection` 和本地地址 `http://127.0.0.1:49265/`。

应用采用 ad hoc 签名，尚未经过 Apple 公证。此版未发布 Intel 安装包。混合选区内的源码和已有公式会同时互换，若只想转换新粘贴的内容，请仅选中该部分。

### [打赏开发者](https://whitemo0623.github.io/LinkMath/sponsor/)

如果 LinkMath 帮你省下了排版时间，欢迎用微信支付或支付宝请我喝杯咖啡。所有功能免费，打赏完全自愿。

### English

LinkMath 2.0.1 fixes IME input of `x`, custom font sizes on reopening equations, and an extra matrix row on ⌘ Return. For older equations without a stored size, recovery requires a unique match to the preview dimensions.

Apple Silicon only, macOS 13+ and WPS Writer with JS add-ins. Verify the arm64 ZIP using the matching SHA-256 file. Quit WPS and LinkMath, back up the previous app, replace it in Applications and click **安装或更新 WPS 加载项** before reopening WPS. The app uses an ad hoc signature and has no Apple notarization.

[Installation guide](https://whitemo0623.github.io/LinkMath/en/guide/) · [Tip the developer](https://whitemo0623.github.io/LinkMath/en/sponsor/)
