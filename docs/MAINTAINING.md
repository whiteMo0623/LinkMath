# LinkMath release guide · 发布维护

## Desktop

Build on Apple Silicon macOS 13+ with Xcode Command Line Tools. For source tests use Node 22+, npm, and Python 3.12. The packaging script fetches pinned runtimes, verifies hashes, builds the app and runs the Python tests inside an extracted copy. The bundled Python and Node executables are checked for arm64. Keep temporary and verification files under back_up/.

~~~sh
mkdir -p back_up
python3.12 -m venv back_up/venv
back_up/venv/bin/python -m pip install --only-binary=:all: --require-hashes -r requirements.lock
npm ci --ignore-scripts
node --test tests/*.test.cjs
back_up/venv/bin/python -B -m unittest discover -s tests -v
python3 scripts/build-release.py --arch arm64
(cd dist && shasum -a 256 -c LinkMath-macOS-v2.0.0-arm64.zip.sha256)
~~~

Run the file converter with a synthetic DOCX through the virtual environment's Python and src/convert.py. Test insertion, double-click editing, mixed conversions and reopening in WPS. Never use private test files in CI. To regenerate src/web/previews.js install playwright-core in your development environment and run node scripts/build-previews.cjs /path/to/chromium.

## 发布顺序

1. 在 main 的工作分支中核对代码、许可、文档、版本说明和保密扫描。用 npm version X.Y.Z --no-git-tag-version 同步两个根目录版本文件，填写 CHANGELOG.md。保留旧版本。
2. 检查 macOS CI 和网页预览。合并后推送对应的 vX.Y.Z 标签，构建工作流只生成 arm64 ZIP 和 SHA-256 文件，在验证后创建草稿。不要改写已发布的标签。
3. 在下载目录用 shasum -a 256 -c 加校验文件名验证草稿包，实机测试安装、升级、卸载和 WPS 操作。写清系统要求及公证状态。附上正式视频与字幕后再发布。官网引用 v2.0.0 的影片，不要删除对应附件。
4. 发布稳定版后 Pages 工作流会同步最新稳定版的 GitHub 元数据和校验值。核对下载地址、文档、赞助、播放器及移动版。失败时保留旧网站，修复后手动运行 Pages。不要替换已经公开的下载文件。
5. 赞助渠道在 website/src/config/sponsors.ts 中配置。更换收款码前核对所有权与公开权限，禁止提交商户密钥。仅使用外部支付应用扫码。分叉后移除收款码、.github/FUNDING.yml 和项目专属外链。

## Website

From website/ run npm ci, npm run dev, npm run build and npm test. The base path is /LinkMath/. For release builds the Pages workflow fetches verified public release metadata and the 1080p film. Local preview uses local files when available. Only the website output is deployed. Screenshots must use synthetic examples. No analytics, external font services or credentials are needed.
