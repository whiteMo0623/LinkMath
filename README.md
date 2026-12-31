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

[观看 90 秒发布片](https://whitemo0623.github.io/LinkMath/#film) · [网页体验](https://whitemo0623.github.io/LinkMath/#playground) · [更新日志](CHANGELOG.md)


在 macOS 版 WPS 文字里，批量将选区中的 LaTeX 转为 MathType 公式对象，也能把选中的 MathType 对象转回 LaTeX。转换直接修改打开的 `.docx`。应用还支持逐文件将 LaTeX 转为 MathType，结果保存为副本。

## 安装

1. 从 [Releases](https://github.com/whiteMo0623/LinkMath/releases/latest) 下载 arm64 ZIP 和 SHA-256 文件。在同目录执行 `shasum -a 256 -c LinkMath-macOS-v2.0.0-arm64.zip.sha256` 并确认 OK。2.0 仅发布 Apple 芯片版本，目标系统为 macOS 13 及以上。
2. 解压后将 **LinkMath.app** 拖入「应用程序」。首次使用前先打开一次 WPS Office。
3. 打开应用，点 **安装或更新 WPS 加载项**。如果 macOS 弹出文件夹选择窗口，在已定位的目录点 **选择此文件夹**。
4. 保存工作并彻底退出 WPS，再打开一份 `.docx`。按提示信任名称为 `LaTeXToMathTypeSelection`、地址为 `http://127.0.0.1:49265/` 的加载项。

ZIP 内含 Python、Node.js 及转换依赖。安装和转换均可离线进行。WPS Office 由用户自行安装。

当前发行包使用 ad hoc 签名，尚未经过 Apple 公证。若 macOS 拦截首次运行，确认下载来源和校验值后，可在「系统设置 → 隐私与安全性」为该应用选择「仍要打开」。[Apple 的说明](https://support.apple.com/en-us/102445)

## 在 WPS 中使用

- 在正文或表格中单击放置光标，选择 **LinkMath → 插入公式**，通过模板或 LaTeX 输入公式，再按 **⌘ + 回车** 插入。选中正文时不会覆盖文字。修改已有公式时直接双击该公式。
- 使用分式、根式等模板时，先选中要套用的表达式，或直接在光标处插入空模板。用 Tab 跳到下一个空位。上标和下标默认附加到前一项，选中复合表达式后应用乘方会加括号。
- 编辑器不提供文字和背景加色菜单。已保存的彩色公式仍可读取。

- 选中公式、正文或表格，点击 **LaTeX ⇄ MathType**。带定界符的 LaTeX 转为 MathType，MathType 对象转回 LaTeX。混合选区内每条公式只转换一次。用 **Command+A** 全选时，已有公式也会反向转换。
- 双击正文中的行内 MathType 公式打开编辑器。顶部分类面板可插入分式、根式、积分、矩阵和符号。点「键盘」输入数字与运算符，点「字母」输入英文字母。可视化区直接编辑分子、下标等内容，下方编辑不含定界符的 LaTeX，两处实时同步。点击 **保存公式** 或按 ⌘ + 回车 原位更新。取消会丢弃本次修改。支持的公式范围取决于 MTEF 读取和写入引擎，重新生成时自定义样式可能变化。可视化编辑器随附 MathLive 0.112.1 和本地字体。
- 逐文件转换可在应用中点 **从文件转换 LaTeX → MathType**。选择一份或多份 `.docx`，转换后的文件以 `_MathType7.docx` 为后缀，保存在源文件旁。

可以在正文或表格内测试下面两种公式。也支持 `\(…\)` 和 `$$…$$`。

```text
行内公式 $E=mc^2$ 位于段落中。
\[\frac{a+b}{c}\]
```

![LinkMath 公式编辑面板](assets/screenshots/editor.png)

### 兼容性

- 已在 Apple 芯片 Mac 的 WPS 文字 12.1.30324 实测。依赖 JS 加载项支持以及 WordOpenXML 与 InsertXML。部分版本会额外显示「打开 JS 调试器」，日常使用无需点击。
- 输出对象为 `Equation.DSMT4` OLE，内含 **Equation Native** 数据。已验证的 Mac WPS 版本无法双击启动 MathType 7 桌面编辑器。在 Mac 上可使用加载项的 **编辑公式** 窗口。在安装了 MathType 7 的 Windows Word 中可使用桌面编辑器处理兼容对象。[WIRIS 的 MathType 7 系统要求](https://docs.wiris.com/installing-mathtype-7-for-windows-and-mac)
- 反向转换读取 MTEF v5，生成的 LaTeX 可能采用等价写法。选区内跨段的公式、旧版 MTEF、修订或域等无法安全替换的内容会保留。失败项和原因由加载项报告。

### 更新与卸载

更新时在原位置替换应用，再点 **安装或更新 WPS 加载项**。移动应用后也需重新安装加载项，因为后台服务记录应用的新路径。卸载时先点 **卸载 WPS 加载项**，然后重启 WPS，再删除应用。

本地转换服务由当前用户的 LaunchAgent 启动，仅监听 `127.0.0.1:49265`。启动日志位于 `~/Library/Logs/LaTeXToMathType-WPS.log`。若 WPS 的组织策略禁止 JS 加载项，需在允许加载项的 WPS 环境中使用编辑器集成。

## 开发与支持

[从源码构建](docs/MAINTAINING.md) · [参与贡献](CONTRIBUTING.md) · [提交反馈](https://github.com/whiteMo0623/LinkMath/issues/new/choose) · [隐私说明](PRIVACY.md) · [安全报告](SECURITY.md)

## [打赏开发者](https://whitemo0623.github.io/LinkMath/sponsor/)

你的打赏会用于适配 WPS 更新和测试更多公式。所有功能免费，打赏完全自愿。[微信支付或支付宝扫码 →](https://whitemo0623.github.io/LinkMath/sponsor/)

## 许可与致谢

源码使用 [MIT 许可证](LICENSE)。感谢 MathLive、MathJax、KaTeX 与 docx-equation。详见[第三方声明](THIRD_PARTY_NOTICES.md)。本项目独立开发，与金山办公、WIRIS 和 Apple 无隶属关系。
