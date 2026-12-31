# LinkMath ｜让公式，回归简单。

90 秒简体中文发布片，16∶9，60 fps，无旁白。叙事从一段带定界符的 AI 回答开始，经过 WPS 批量转换、逆向还原、双击编辑，最后在文章中加入一个新矩阵。

## 公开仓库说明

这里保留影片的界面、分镜、字幕、矢量图形与制作脚本。完整成片在 [v2.0.0 发布页](https://github.com/whiteMo0623/LinkMath/releases/tag/v2.0.0)。以下交付清单描述原制作环境。音频分轨、原始拟音、渲染中间文件和视频母版未提交到 Git。可在 public/audio/ 下放置自己拥有使用权的 90 秒、48 kHz 立体声 Mix.wav 后预览，重新混音还需要自行提供相应源轨。

## 交付文件

| 文件 | 用途 |
| --- | --- |
| [LinkMath-4K60.mp4](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.0/LinkMath-4K60.mp4) | 正式发布，3840 × 2160，H.264 High，BT.709，AAC 立体声 |
| [LinkMath-1080p60.mp4](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.0/LinkMath-1080p60.mp4) | 预览，1920 × 1080，Lanczos 缩小，沿用母版音轨 |
| [JPG 封面](release/LinkMath-Cover.jpg) | 两张均为 3840 × 2160 |
| [简体中文字幕](release/LinkMath.zh-Hans.srt) | 可选的屏幕主文案时间码。成片已含动态文案，通常无需叠加 |

两个 MP4 通过 Releases 单独提供。

## 预览与渲染

建议用 macOS，项目在 Apple 芯片、Node.js 26 和 npm 11 下验证。使用系统的苹方、Helvetica Neue、Menlo 和宋体。换平台或替换字体时请复查换行和光标落点。所有命令在包含本文件的 film 目录运行。

```sh
npm ci
npm run studio
```

在 Remotion Studio 选择 `Launch` 查看完整时间轴，`Poster` 查看封面，或按下表中的英文名切换单场。声音来自 `public/audio/Mix.wav`，单场会从对应的全片时间开始。按帧定位即可复核同一动作。

```sh
# 快速导出 960 × 540、60 fps 的完整预览
npm run render -- quick

# 从完整时间轴逐场各取一帧
npm run render -- sample

# 提取第 4 场的多张关键帧，时间参数以场内秒计
npm run render -- check 4 1.6,4.95,7.9,9.6,11.2,13.8

# 重建公式、声音、字幕、封面和两个 MP4，并进行解码检查
npm run release
```

默认缓存和检查文件在 `../back_up/linkmath-film/`，快速视频在其 `check/quick.mp4`。可以用 `WORK` 改缓存路径，`JOBS` 调并发，`CHROME` 指定 Chrome Headless Shell 可执行文件。优先检测本地 Playwright 的 macOS 浏览器，没有时使用 Remotion 的浏览器管理。首次安装依赖或取得浏览器可能需要联网。FFmpeg 和 FFprobe 由 npm 包提供，也可设置 `FFMPEG` 和 `FFPROBE`。

正式渲染逐帧生成 4K PNG 画面，分场编码为 H.264 CRF 14，再按原始帧顺序无损拼接视频流并封装 AAC。渲染命令会覆盖同名导出文件。按需重做可节约时间。

```sh
# 只修改了第 4、5 场时，复用其他场次已有的 4K 分段
npm run render -- scenes 4,5
npm run render -- join
npm run render -- preview
npm run verify

# 只更新封面
npm run render -- cover
```

分场缓存是无声视频，`join` 会统一装入混音。第一次在新目录工作先运行 `npm run release` 生成全套分段。若只需要一个带声场景，在 Studio 中选中该场并渲染即可。

## 剪辑与文案

[分镜与时间轴](src/timeline.json) 中的 `seconds` 控制场长，`base` 是动画编排时的基准秒数，通常保持原值。修改时长以整帧为单位。`copy`、`prompt` 和 `heading` 分别对应屏幕文案、提问和章节名。主文案直接参与排版。外部字幕由 `npm run captions` 生成，时间点在 [captions.mjs](scripts/captions.mjs) 中。调整场长后运行 `npm run mix` 和 `npm run captions`，再渲染变动的场次及合成。更换过长的句子时先抽帧检查行宽。

| 时间 | 场景 | 关键动作 |
| --- | --- | --- |
| 00:00–00:06 | Opening | 变量、上下标、分数和求和依次入画，拆回源码 |
| 00:06–00:13 | Introducing | 字符收拢，图标、英文名和副标题揭晓 |
| 00:13–00:25 | FromAI | 输入虚拟请求，流式显示纯文本并复制 |
| 00:25–00:41 | OneClick | 粘贴、拖选、切换功能区。32.90 秒点击，6 处公式相隔 5 帧开始重排 |
| 00:41–00:51 | BothWays | 还原独立公式源码，重新拖选并再次转换 |
| 00:51–01:05 | DoubleClick | 双击，修改 λ 的下标，增加辅助项，再把 aux 换成 con 并原位保存 |
| 01:05–01:17 | Create | 放置光标，依次查看四类模板，返回矩阵，输入 A= 和四个元素 |
| 01:17–01:24 | Research | 微积分、概率、交叉熵与向量空间的四次匹配剪辑 |
| 01:24–01:30 | EndCard | 标志、标语和平台说明，最后 2.5 秒画面稳定 |

[镜头与指针](src/kit.tsx) 共享 1920 × 1080 的逻辑坐标，以 2 倍 CSS 比例渲染至 4K。指针路径由场内秒数、横纵坐标和弧度偏移构成。动画依赖帧号、缓动和弹簧参数，无实时录屏和随机播放时钟。主画面的实现见 [品牌](src/Brand.tsx)、[对话](src/Chat.tsx)、[WPS](src/Workspace.tsx)、[转换](src/Convert.tsx)、[编辑器](src/Editor.tsx) 和 [编辑镜头](src/EditShots.tsx)。

## 公式与界面

- [公式生成脚本](scripts/art.cjs) 使用与插件一致的 MathJax 3.2.2，把每个字形、分数线和根号提取为独立 SVG 几何数据。[Formula.tsx](src/Formula.tsx) 负责将 TeX 中可见的原子映射到排版坐标。改公式后用 `npm run prepare-art` 重建数据。新增转换公式时需在映射函数中处理新增的命令。
- 源文件 `src/palette.js`、`src/previews.js`、`src/mathlive-static.css` 和 `src/fonts/` 取自本地 LinkMath。分类与模板使用原版预生成的 MathLive 内容，编辑状态逐帧模拟。品牌图标复用 `public/brand/LinkMath.svg`。按钮、标题、警示词和快捷键依照本地功能区及编辑器。
- ChatGPT、WPS 和编辑器是可控的 React 界面。为镜头可读性调整了窗口比例、字号和局部控件，省略了转换统计弹窗。源码拆合、聚焦和颜色变化是演示动画。实际插件可用等价 LaTeX 表示公式，逆向镜头使用本地解码得到的 `\operatorname` 和 `\[ ... \]`。
- 文稿、文件名和对话均为本片虚构。渲染无需打开 WPS、访问账号或读取任何个人文档。

## 替换音轨

[声音配置](src/cues.json) 按场次排列，每个条目包含场内时刻、音效名和可选音量系数。[混音脚本](scripts/sound.mjs) 以帧为单位定位，48 kHz 下每帧 800 个采样。`Music.wav` 和 `Foley.wav` 是本片通过 Sound 制作的原创音乐和拟音源。约 108 BPM，无旁白。`Score` 是整理后的配乐，`Effects` 是单独交互音轨。调整原版场长时，脚本对相应乐段做保调变速。

1. 把替换用的音频放入 `public/audio/`，使用新的文件名，长度至少覆盖全片。
2. 改 `src/timeline.json` 的 `music` 为新文件名。运行 `npm run mix` 生成新混音，可在 Studio 检查。
3. 如果两个原 MP4 已在 `release/`，运行 `npm run rescore` 输出两个带 `-NewAudio` 后缀的副本，直接拷贝原视频流。若修改了画面或时长，则按分场流程重合成。

## 文件与许可

运行 `npm run verify` 会检查两版视频的流信息、每一帧的时间戳、完整解码、最后 150 帧稳定性、AAC 与混音对齐、MP3 时长以及关键公式的几何一致性。验证过程不修改视频。

[licenses](licenses/) 内保留 LinkMath、MathJax、MathLive、KaTeX、Lucide 和 Remotion 的许可信息。macOS 系统字体仅在本机调用。其余工程依赖及确切版本见 `package-lock.json`。产品名称用于说明相应的软件操作。
