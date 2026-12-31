# LinkMath 官网

Astro 静态站，默认简体中文，英文版在 /LinkMath/en/。本地预览使用 Node.js 24、npm ci 和 npm run dev。npm run build 后可使用 npm test 检查本地链接。仓库根目录包含内置编辑器、字体和授权文件，构建时只复制演示需要的资源，不会连接 WPS 或本机插件服务。

正式部署使用 GitHub Actions 和 Pages。设置 LINKMATH_PUBLISH=true 后，准备脚本使用已登录的 GitHub CLI 读取最新正式版，校验 ZIP 摘要和发布片摘要。影片通过 GitHub Release 单独分发。开发环境如果未下载影片，会显示静态演示。

维护说明见 [发布手册](../docs/MAINTAINING.md)。分叉部署前请替换站点地址、仓库地址并移除原收款码、赞助配置与 FUNDING.yml。二维码和品牌素材不属于软件 MIT 授权范围。
