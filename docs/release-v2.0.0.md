# LinkMath 2.0.0

在 Mac 版 WPS 文字里，把带 LaTeX 的整段论文转成可编辑的 MathType 公式。现在可以在光标处新建，也可以双击已有公式直接修改。

**仅支持 Apple Silicon（M 系列） · macOS 13 或更高版本 · 需自行安装支持 JS 加载项的 WPS Office。**

[下载安装包](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.0/LinkMath-macOS-v2.0.0-arm64.zip) · [校验文件](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.0/LinkMath-macOS-v2.0.0-arm64.zip.sha256) · [官网与在线体验](https://whitemo0623.github.io/LinkMath/) · [4K 发布视频](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.0/LinkMath-4K60.mp4)

### 新功能

- 双击行内 MathType 对象，用可视化编辑器修改分式、上下标或矩阵。下方 LaTeX 源码实时同步。
- 点击「插入公式」，用十组模板和符号从零开始。Tab 切换空位，⌘ + 回车保存。
- 选中正文或表格，点击「LaTeX ⇄ MathType」。混合选区中的两种格式会各自互换一次，全选时已有公式也会变成源码。
- 减少重复加载和输入时的解析，修正花体与希腊字母、模板套用和反向转换的基线问题。

### 安装与升级

1. 将 ZIP 和 `.sha256` 下载到同一目录。在终端进入该目录后，运行 `shasum -a 256 -c LinkMath-macOS-v2.0.0-arm64.zip.sha256`。确认结果为 `OK` 后再继续。
2. 解压 arm64 ZIP，把 LinkMath.app 拖到「应用程序」。首次使用前打开一次 WPS。
3. 启动 LinkMath，点「安装或更新 WPS 加载项」。旧版升级也要执行此步骤。
4. 保存文档，完全退出并重开 WPS。核对加载项名称 `LaTeXToMathTypeSelection` 和本机地址 `http://127.0.0.1:49265/`。建议先用文档副本试用。

### 已知限制

安装包采用 ad hoc 签名，未经 Apple 公证。请参阅[安装说明](https://github.com/whiteMo0623/LinkMath/blob/main/README.md)。旧 MTEF、特殊样式、自定义宏及受保护内容可能无法转换或无法原样保留。此版未发布 Intel 包。视频中的界面和转换动画为操作演示。

### English

Download the **arm64 ZIP** for Apple Silicon only. Verify its SHA-256, move LinkMath.app into Applications, install or update the add-in, then restart WPS. The build uses an ad hoc signature and is not Apple-notarized. [Setup, editing and limitations](https://github.com/whiteMo0623/LinkMath/blob/main/README.en.md#installation).
