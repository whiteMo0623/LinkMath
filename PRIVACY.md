# Privacy · 隐私

**Desktop.** The WPS add-in sends selected text and embedded equation data to the local LinkMath process at 127.0.0.1:49265. The process runs as the current user and renders previews using a temporary directory. The cache is cleared after a request and the idle renderer is retired. File conversion creates a separate document and may write a report next to it. Startup and service errors go to ~/Library/Logs/LaTeXToMathType-WPS.log. Check the log for private details before sharing. Uninstall the add-in in LinkMath to remove the launch agent.

**Website.** The demo processes formulas in your browser. It does not call the desktop service or request your document. Copying puts text on your system clipboard. Theme preferences use local storage. The site has no project analytics or ad scripts. GitHub hosts the site and downloadable files and receives normal web requests. Visiting external links or using payment apps is subject to the respective services' policies. WPS cloud sync and other software operate independently of LinkMath.

**桌面端**只向本机回环地址发送选区和公式数据进行转换。预览使用临时文件，文件模式另存副本，未转换的内容可能写入同目录的报告。服务日志位于用户资源库的 Logs 目录，分享前请脱敏。卸载加载项可移除后台启动项。

**网页体验**在本地浏览器解析公式，不连接桌面服务。复制时会写入剪贴板，主题偏好存储在浏览器中。本站不添加广告或分析脚本。GitHub 托管服务会接收正常的网页请求。WPS 云同步、第三方网站及支付应用分别适用其自身的隐私政策。
