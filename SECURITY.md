# 安全说明 · Security

目前维护 Apple 芯片上的 LinkMath 2.x。请从本仓库的 [Releases](https://github.com/whiteMo0623/LinkMath/releases) 下载安装包并核对相应的 SHA-256。发行包使用 ad hoc 签名，未经 Apple 公证。请勿为安装应用而关闭系统级安全保护。

安全问题请优先使用 GitHub 的 **Security → Report a vulnerability** 私下报告。如果入口不可用，请在 Issue 中仅请求私下联系。请在私密报告中提供版本号和脱敏示例。请勿公开技术细节、凭据、文档、付款记录或包含个人信息的日志。本机服务应仅绑定 `127.0.0.1`。

## English

The supported release line is LinkMath 2.x on Apple Silicon. Download from this repository's Releases and verify the matching SHA-256 file. Packages are ad hoc signed, not Apple-notarized. Never disable system-wide security controls to install the app.

For a security concern use **Security → Report a vulnerability** on GitHub when available. Otherwise request a private contact channel in an issue without technical details. Do not post exploit details, credentials, documents, payment records or logs containing personal data. Include the affected version and a sanitized example in the private report. The loopback bridge must stay bound to 127.0.0.1.
