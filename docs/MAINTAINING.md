# 发布维护手册 · LinkMath release guide

## 桌面端构建与测试

使用搭载 Apple 芯片、系统为 macOS 13 或更高版本的 Mac。安装 Xcode 命令行工具、Node.js 22 或更高版本、npm 和 Python 3.12。打包脚本会验证固定版本的运行时，构建应用，再从解压副本中检查 arm64 架构和运行测试。临时文件和验证产物放在 `back_up/` 下。

~~~sh
mkdir -p back_up
python3.12 -m venv back_up/venv
back_up/venv/bin/python -m pip install --only-binary=:all: --require-hashes -r requirements.lock
npm ci --ignore-scripts
node --test tests/*.test.cjs
back_up/venv/bin/python -B -m unittest discover -s tests -v
python3 scripts/build-release.py --arch arm64
(cd dist && shasum -a 256 -c LinkMath-macOS-v2.0.1-arm64.zip.sha256)
~~~

上方校验文件名以 v2.0.1 为例，发布新版时请替换版本号。用虚构内容制作测试文档，用虚拟环境中的 Python 运行 `src/convert.py`。在 WPS 中检查公式插入、双击编辑、混合互转，以及保存后再次打开文档。复测根号内输入 x、显式乘号和 ⌘ + 回车保存，检查是否多出矩阵行。以 13 pt 的正文测试 16 pt 独立矩阵和 17.5 pt 行内公式，保存、关闭、重开后核对字号。不要把私人文档用于 CI。若需要重新生成模板预览，请在开发环境安装 `playwright-core`，运行 `node scripts/build-previews.cjs /path/to/chromium`。

## 发布顺序

1. 在 main 的工作分支中核对代码、许可、文档、版本说明和保密扫描。用 npm version X.Y.Z --no-git-tag-version 同步两个根目录版本文件，填写 CHANGELOG.md。保留旧版本。
2. 检查 macOS CI 和网页预览。合并后推送对应的 vX.Y.Z 标签，构建工作流只生成 arm64 ZIP 和 SHA-256 文件，在验证后创建草稿。不要改写已发布的标签。
3. 在下载目录用 shasum -a 256 -c 加校验文件名验证草稿包，实机测试安装、升级、卸载和 WPS 操作。写清系统要求及公证状态。核对 `docs/release-vX.Y.Z.md` 中的下载、校验和打赏链接后再发布。补丁版本可直接链接[官网演示](https://whitemo0623.github.io/LinkMath/#film)，官网引用 v2.0.0 的影片，不要删除对应附件。
4. 发布稳定版后，`Stable release published` 仅发出构建信号。`Website` 工作流在 main 上读取最新正式版的元数据和校验值并部署。核对下载地址、文档、打赏、播放器及移动版。失败时保留旧网站，修复后在 main 运行 `gh workflow run pages.yml --ref main`。不要替换已经公开的下载文件。
5. 打赏渠道在 website/src/config/sponsors.ts 中配置。更换收款码前核对所有权与公开权限，禁止提交商户密钥。仅使用外部支付应用扫码。分叉后移除收款码、.github/FUNDING.yml 和项目专属外链。

## 官网

在 `website/` 目录使用 Node.js 24。运行 `npm ci` 安装依赖，运行 `npm run dev` 预览，再用 `npm run build` 和 `npm test` 检查站点。站点根路径为 `/LinkMath/`，默认简体中文。正式部署会校验公开发行包的元数据和 1080p 影片。只有构建结果会上传到 Pages。截图请用虚构示例。

## English

Build on Apple Silicon macOS 13+ with Xcode Command Line Tools. For source tests use Node 22+, npm, and Python 3.12. The packaging script fetches pinned runtimes, verifies hashes, builds the app and runs the Python tests inside an extracted copy. The bundled Python and Node executables are checked for arm64. Keep temporary and verification files under back_up/.

Use the commands in the [build section](#桌面端构建与测试). Run the file converter with a synthetic DOCX through the virtual environment's Python and src/convert.py. Test insertion, double-click editing, mixed conversions and reopening in WPS. Never use private test files in CI. To regenerate src/web/previews.js install playwright-core in your development environment and run node scripts/build-previews.cjs /path/to/chromium.

For each version, update both package files and the changelog. After checks pass, tag the reviewed commit. Verify the draft ZIP and checksum, test in WPS, verify the release notes and publish. Patch releases can link to the existing film on the website. Keep older assets and tags intact. Check Pages, downloads, support links and film playback. Remove the maintainer’s payment images and funding links before deploying a fork.

From website/ run npm ci, npm run dev, npm run build and npm test. The base path is /LinkMath/. For release builds the Pages workflow fetches verified public release metadata and the 1080p film. Local preview uses local files when available. Only the website output is deployed. Screenshots must use synthetic examples. No analytics, external font services or credentials are needed.
