# 隐私说明 · Privacy

**桌面端**将选区文字和内嵌公式交给当前用户的本机进程 `127.0.0.1:49265` 处理。预览使用临时目录。请求结束后清空公式缓存，渲染进程空闲后退出。逐文件转换会另存副本，并可能在原文件旁保存报告。启动和服务错误日志位于 `~/Library/Logs/LaTeXToMathType-WPS.log`，分享前请移除私人信息。在 LinkMath 中卸载加载项可移除后台启动项。

**网页体验**在浏览器内解析公式，不连接桌面服务，也不请求你的文档。复制时会写入系统剪贴板，主题偏好保存在浏览器中。本站没有加入广告或分析脚本。GitHub 托管官网和发行文件，接收正常的网页请求。WPS 云同步、外部网站及支付应用各自适用其服务提供方的隐私政策。

## English

**Desktop.** The WPS add-in sends selected text and embedded equation data to the local LinkMath process at 127.0.0.1:49265. The process runs as the current user and renders previews using a temporary directory. The cache is cleared after a request and the idle renderer is retired. File conversion creates a separate document and may write a report next to it. Startup and service errors go to ~/Library/Logs/LaTeXToMathType-WPS.log. Check the log for private details before sharing. Uninstall the add-in in LinkMath to remove the launch agent.

**Website.** The demo processes formulas in your browser. It does not call the desktop service or request your document. Copying puts text on your system clipboard. Theme preferences use local storage. The site has no project analytics or ad scripts. GitHub hosts the site and downloadable files and receives normal web requests. Visiting external links or using payment apps is subject to the respective services' policies. WPS cloud sync and other software operate independently of LinkMath.
