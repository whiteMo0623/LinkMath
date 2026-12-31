# 更新日志 · Changelog

## [2.0.1](https://github.com/whiteMo0623/LinkMath/releases/tag/v2.0.1) · 2026-12-31

- 修复输入法提交同一次按键时，根式空位里的变量 `x` 可能变为乘号 `×` 的问题。
- 保存公式时记录字号，重开后优先读取公式自己的字号。旧公式缺少该信息时，仅在预览宽高能唯一匹配时恢复。
- 修复可视化区中按 ⌘ + 回车保存可能插入矩阵行的问题。
- 官网、仓库和管理应用统一使用「[打赏开发者](https://whitemo0623.github.io/LinkMath/sponsor/)」。仅提供微信支付和支付宝，完全自愿。

### English

This patch fixes IME input for `x` in placeholders, saves equation sizes and prevents ⌘ Return from adding a matrix row. For older formulas, size recovery requires a unique match to the preview dimensions. Optional tips are available via WeChat Pay and Alipay.

## [2.0.0](https://github.com/whiteMo0623/LinkMath/releases/tag/v2.0.0) · 2026-12-31

- **兼容性**　应用正式更名为 LinkMath。仅发布适用于 macOS 13 及以上版本的 Apple 芯片安装包。应用使用 ad hoc 签名，尚未经过 Apple 公证。
- **插入和编辑**　在光标处新建公式，或双击已有的行内 MathType 公式。可视化编辑区与 LaTeX 源码同步，按 ⌘ + 回车保存。
- **公式互转**　选中正文或表格后点击「LaTeX ⇄ MathType」。同一选区内的源码和公式对象各转换一次。修复还原源码后的文字基线。
- **编辑体验**　提供十组模板和符号，可套用选中的表达式。预先生成模板预览，复用本机渲染进程。
- **已知限制**　自定义样式、宏、旧版对象及受保护区域可能无法转换或保留原格式。

### English

- **LinkMath for Apple Silicon**. The app is now called LinkMath. This release targets macOS 13+ on Apple Silicon only. No Intel package.
- **Insert or double-click**. Start at the cursor or reopen a supported inline MathType object. Edit the visual expression and LaTeX in one window. Save with ⌘ Return.
- **One conversion command**. Select text and objects together to swap their formats once, preserving surrounding prose. Restored LaTeX uses the text baseline.
- **Editing improvements**. Ten groups of templates and symbols, selection-aware insertion, live source sync, precompiled previews and a reusable local renderer.
- **Compatibility**. Tested with Mac WPS on Apple Silicon. This build is ad hoc signed and not notarized. Some custom styles, macros, old formats and protected regions are unsupported.

## [1.2.1](https://github.com/whiteMo0623/LinkMath/releases/tag/v1.2.1) · 2026-12-10

修复大写花体字母的双向转换。

Preserve calligraphic capitals through both conversion directions.

## [1.2.0](https://github.com/whiteMo0623/LinkMath/releases/tag/v1.2.0) · 2026-11-17

支持选区双向转换及文件副本转换。

Batch conversion of selections and conversion to a separate DOCX copy.
