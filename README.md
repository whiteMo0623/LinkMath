<p align="center"><img src="macos/AppIcon.svg" width="108" alt="LinkMath"></p>
<h1 align="center">LinkMath</h1>
<p align="center">让公式，回归简单。</p>
<p align="center"><b>简体中文</b> · <a href="README.en.md">English</a>　/　<a href="https://whitemo0623.github.io/LinkMath/">官网</a> · <a href="https://github.com/whiteMo0623/LinkMath/releases/latest">下载</a> · <a href="https://whitemo0623.github.io/LinkMath/guide/">使用指南</a></p>

<p align="center">
<img alt="正式版本" src="https://img.shields.io/github/v/release/whiteMo0623/LinkMath">
<img alt="下载量" src="https://img.shields.io/github/downloads/whiteMo0623/LinkMath/total">
<img alt="MIT" src="https://img.shields.io/badge/license-MIT-315261">
<img alt="macOS 13 or newer, Apple Silicon" src="https://img.shields.io/badge/macOS_13%2B-Apple_Silicon-black">
<img alt="构建" src="https://github.com/whiteMo0623/LinkMath/actions/workflows/build.yml/badge.svg">
<img alt="Stars" src="https://img.shields.io/github/stars/whiteMo0623/LinkMath">
</p>

<p align="center">
  <a href="https://whitemo0623.github.io/LinkMath/sponsor/"><img src="assets/branding/tip-zh.svg" alt="打赏开发者" width="147" height="38"></a><br>
  <sub>如果 LinkMath 帮你省下了排版时间，欢迎请我喝杯咖啡。微信支付 · 支付宝</sub>
</p>

[![批量转换演示](assets/demos/convert.gif)](https://whitemo0623.github.io/LinkMath/#film)

[观看 90 秒模拟操作演示](https://whitemo0623.github.io/LinkMath/#film) · [网页体验](https://whitemo0623.github.io/LinkMath/#playground) · [更新日志](CHANGELOG.md)

在 Mac 版 WPS 文字中，粘贴一段带 LaTeX 的 AI 回答，选中这段文字，点 **LinkMath → LaTeX ⇄ MathType**。加载项会直接修改当前 `.docx`，将公式转为可双击编辑的 MathType 对象，保留周围的文字。再次选中对象使用同一命令，可还原 LaTeX。需要保留原件时，可在管理应用里转换文件副本。

**[v2.0.1 更新说明](https://github.com/whiteMo0623/LinkMath/releases/tag/v2.0.1)**　修复了根式空位中输入 `x` 可能变成 `×`、重开公式时字号变成正文字号，以及按 ⌘ + 回车保存时意外添加矩阵行的问题。

## 安装

需要搭载 **Apple 芯片** 的 Mac、macOS 13 或更高版本，以及支持 JS 加载项的桌面版 WPS 文字。v2.0.1 只提供 arm64 安装包，不提供 Intel 版本。

1. 下载 [v2.0.1 安装包](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.1/LinkMath-macOS-v2.0.1-arm64.zip) 和 [SHA-256 校验文件](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.1/LinkMath-macOS-v2.0.1-arm64.zip.sha256)。在终端进入下载目录，执行 `shasum -a 256 -c LinkMath-macOS-v2.0.1-arm64.zip.sha256`，确认显示 `OK` 后再解压。
2. 解压后将 **LinkMath.app** 拖入「应用程序」。首次使用前先打开一次 WPS Office。
3. 打开应用，点 **安装或更新 WPS 加载项**。如果 macOS 弹出文件夹选择窗口，在已定位的目录点 **选择此文件夹**。
4. 保存工作并彻底退出 WPS，再打开一份 `.docx`。按提示信任名称为 `LaTeXToMathTypeSelection`、地址为 `http://127.0.0.1:49265/` 的加载项。

ZIP 内含 Python、Node.js 及转换依赖。安装和转换均可离线进行。WPS Office 由用户自行安装。

当前发行包使用 ad hoc 签名，尚未经过 Apple 公证。若 macOS 拦截首次运行，确认下载来源和校验值后，可在「系统设置 → 隐私与安全性」为该应用选择「仍要打开」。[Apple 的说明](https://support.apple.com/en-us/102445)

## 在 WPS 中使用

### 将一段文字里的公式批量转换

请 AI 以纯文本或代码块返回带定界符的 LaTeX。将下面的示例粘贴到正文或表格，选中这几行，点击 **LinkMath → LaTeX ⇄ MathType**。

~~~text
给定 $n$ 个观测值，样本均值为
\[\bar{x}=\frac{1}{n}\sum_{i=1}^{n} x_i\]
~~~

行内公式使用 `$…$` 或 `\(…\)`，独立公式使用 `$$…$$` 或 `\[…\]`。同一公式请写在同一段内。

**混合选区会同时互换两种格式。** 如果按 ⌘ + A 全选，已有的 MathType 对象也会转回 LaTeX。只想处理新粘贴的文字时，请仅选中这部分。

### 插入和编辑

- 单击放置光标，点 **LinkMath → 插入公式**。若选中了文字，插件会提示先放置光标，避免覆盖正文。
- 双击支持的行内 MathType 对象，在 LinkMath 编辑器里修改分子、上下标或矩阵。下方 LaTeX 源码与可视化区双向同步。源码区无需输入外层定界符。
- 选中表达式后点根式模板，可将它放到根号里。也可插入空模板，再按 **Tab** 依次填写空位。上标和下标默认附加到前一项。选中复合表达式后应用乘方会加括号。
- 选择行内或独立样式，字号可设为 6–72 pt，步长 0.5 pt。点 **插入公式** 或 **保存公式**，也可按 **⌘ + 回车**。按 **Esc** 取消本次修改。
- 新版保存的公式会记录字号。双击未记录字号的旧公式时，只有预览宽高能唯一匹配某个字号，才会按该值恢复。旧公式被缩放或尺寸无法匹配时，请检查字号再保存。

![LinkMath v2.0.1 可视化公式与 LaTeX 源码](assets/screenshots/editor.png)

### 保留原文件

在 LinkMath.app 中点 **从文件转换 LaTeX → MathType**，选择一份或多份 `.docx`。应用会在各源文件旁保存以 `_MathType7.docx` 结尾的副本。

### 兼容性

- 已在 Apple 芯片 Mac 的 WPS 文字 12.1.30324 实测。依赖 JS 加载项支持以及 WordOpenXML 与 InsertXML。部分版本会额外显示「打开 JS 调试器」，日常使用无需点击。
- 输出对象为 `Equation.DSMT4` OLE，内含 **Equation Native** 数据。已验证的 Mac WPS 版本无法双击启动 MathType 7 桌面编辑器。在 Mac 上双击会打开 LinkMath 自带的公式编辑器。在安装了 MathType 7 的 Windows Word 中可使用桌面编辑器处理兼容对象。[WIRIS 的 MathType 7 系统要求](https://docs.wiris.com/installing-mathtype-7-for-windows-and-mac)
- 反向转换读取 MTEF v5，生成的 LaTeX 可能采用等价写法。选区内跨段的公式、旧版 MTEF、修订或域等无法安全替换的内容会保留。失败项和原因由加载项报告。

### 更新与卸载

更新前请保存文档、退出 WPS 和 LinkMath 并备份旧版。按上方步骤校验新包，在原位置替换应用，启动新版 LinkMath，点 **安装或更新 WPS 加载项**，再打开 WPS 和一份文档副本。移动应用后也需重新安装加载项，因为后台服务记录应用的新路径。卸载时先点 **卸载 WPS 加载项**，然后重启 WPS，再删除应用。

本地转换服务由当前用户的 LaunchAgent 启动，仅监听 `127.0.0.1:49265`。启动日志位于 `~/Library/Logs/LaTeXToMathType-WPS.log`。若 WPS 的组织策略禁止 JS 加载项，需在允许加载项的 WPS 环境中使用编辑器集成。

## 开发与支持

[从源码构建](docs/MAINTAINING.md) · [参与贡献](CONTRIBUTING.md) · [提交反馈](https://github.com/whiteMo0623/LinkMath/issues/new/choose) · [隐私说明](PRIVACY.md) · [安全报告](SECURITY.md)

## [打赏开发者](https://whitemo0623.github.io/LinkMath/sponsor/)

你的打赏会用于适配 WPS 更新和测试更多公式。所有功能免费，打赏完全自愿。[微信支付或支付宝扫码 →](https://whitemo0623.github.io/LinkMath/sponsor/)

## 许可与致谢

源码使用 [MIT 许可证](LICENSE)。感谢 MathLive、MathJax、KaTeX 与 docx-equation。详见[第三方声明](THIRD_PARTY_NOTICES.md)。本项目独立开发，与金山办公、WIRIS 和 Apple 无隶属关系。
