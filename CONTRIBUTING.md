# 参与开发 · Contributing

请先搜索已有的 Issue，再用虚构公式说明使用场景、复现步骤和预期结果。每个 PR 聚焦一项修改，附测试结果。界面有变化时，请附示意截图并说明原因。更新依赖时同步更新许可和锁文件。请勿公开真实文档、凭据或构建缓存。自行部署前请移除原作者的收款码和赞助链接。

构建桌面应用请参阅[发布维护手册](docs/MAINTAINING.md)，运行 JavaScript 和 Python 测试，并用文档副本检查 WPS 中受影响的操作。新平台还需要实机测试。修改官网时，在 `website/` 目录依次运行 `npm ci`、`npm run build`、`npm test`。

提交原创代码即表示同意按本项目的 MIT 许可证分发这些代码。请遵循[社区约定](CODE_OF_CONDUCT.md)。

## English

Start with a small synthetic example and the expected output. Search existing issues first. Submit focused pull requests with reproduction steps, tests, and a short explanation of any visible UI changes. Keep bundled dependency versions and licenses together. Do not publish real documents, credentials or build caches. Do not redistribute the maintainers’ personal payment codes in your fork.

For the app, follow [the build guide](docs/MAINTAINING.md). Run the JavaScript tests and the Python suite. For the website use npm ci, npm run build and npm test under website/. Use a copy of a document when testing WPS changes. A passing build alone does not establish compatibility with a new platform.

By contributing original code you agree to its distribution under the project's MIT license. Follow the [code of conduct](CODE_OF_CONDUCT.md).
