<p align="center"><img src="macos/AppIcon.svg" width="108" alt="LinkMath"></p>
<h1 align="center">LinkMath</h1>
<p align="center">Edit equations and convert LaTeX ⇄ MathType in WPS Writer on Apple Silicon.</p>
<p align="center"><a href="README.md">简体中文</a> · <b>English</b>　/　<a href="https://whitemo0623.github.io/LinkMath/en/">Website</a> · <a href="https://github.com/whiteMo0623/LinkMath/releases/latest">Download</a> · <a href="https://whitemo0623.github.io/LinkMath/en/guide/">Guide</a></p>

<p align="center">
<img alt="Latest version" src="https://img.shields.io/github/v/release/whiteMo0623/LinkMath">
<img alt="All release downloads" src="https://img.shields.io/github/downloads/whiteMo0623/LinkMath/total">
<img alt="MIT" src="https://img.shields.io/badge/license-MIT-315261">
<img alt="macOS 13 or newer, Apple Silicon" src="https://img.shields.io/badge/macOS_13%2B-Apple_Silicon-black">
<img alt="Build" src="https://github.com/whiteMo0623/LinkMath/actions/workflows/build.yml/badge.svg">
<img alt="Stars" src="https://img.shields.io/github/stars/whiteMo0623/LinkMath">
</p>

<p align="center">
  <a href="https://whitemo0623.github.io/LinkMath/en/sponsor/"><img src="assets/branding/tip-en.svg" alt="Tip the developer" width="201" height="38"></a><br>
  <sub>If LinkMath saved you time, you can leave an optional tip via WeChat Pay or Alipay.</sub>
</p>

Paste a paragraph with LaTeX from your notes or an AI response. Select it and click **LinkMath → LaTeX ⇄ MathType**. Prose stays in place. Double-click an equation to revise it in the same document.

[![An animated example of batch conversion](assets/demos/convert.gif)](https://whitemo0623.github.io/LinkMath/en/#film)

[Watch the 90-second simulated workflow](https://whitemo0623.github.io/LinkMath/en/#film) · [Try the browser editor](https://whitemo0623.github.io/LinkMath/en/#playground)

**[What changed in v2.0.1](https://github.com/whiteMo0623/LinkMath/releases/tag/v2.0.1)** · This update fixes a single `x` turning into `×` in a radical, custom equation sizes reverting to the size of surrounding text, and ⌘ Return adding an unwanted matrix row on save.

## Installation

1. Use an **Apple Silicon Mac** with macOS 13+ and a desktop version of WPS Writer with JS add-ins. Open WPS once. LinkMath 2 does not ship an Intel build.
2. Download the [v2.0.1 arm64 ZIP](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.1/LinkMath-macOS-v2.0.1-arm64.zip) and its [SHA-256 file](https://github.com/whiteMo0623/LinkMath/releases/download/v2.0.1/LinkMath-macOS-v2.0.1-arm64.zip.sha256). In their folder run `shasum -a 256 -c LinkMath-macOS-v2.0.1-arm64.zip.sha256`. Check for OK.
3. Unzip, move LinkMath.app to Applications, launch it and click **安装或更新 WPS 加载项**. If prompted, select the indicated WPS folder. Save documents and quit WPS completely. Reopen a DOCX and check the add-in name **LaTeXToMathTypeSelection** and loopback URL **http://127.0.0.1:49265/** before trusting it.
4. The package uses an ad hoc signature and has no Apple notarization. If blocked, verify the download and follow [Apple's instructions](https://support.apple.com/en-us/102445) for this app only. Do not turn off system protections.

## Quick start

~~~text
For $n$ observations, define the mean as
\[\bar{x}=\frac{1}{n}\sum_{i=1}^{n} x_i\]
~~~

| Goal | In WPS Writer |
| --- | --- |
| Convert a selection | Select prose, table text or an embedded equation and choose **LaTeX ⇄ MathType**. |
| Edit an equation | Double-click an inline object. Edit visually or use the LaTeX pane without delimiters. Save with ⌘ Return. |
| Start from scratch | Place the cursor and click **插入公式**. Pick a template and use Tab to fill each slot. |
| Keep a separate copy | In the app choose **从文件转换 LaTeX → MathType**. A sibling file ends in _MathType7.docx. |

Inline delimiters are `$…$` and `\(…\)`. Display delimiters are `$$…$$` and `\[…\]`. **Mixed selections swap both directions.** Existing objects become LaTeX even when you select an entire document. Test on a copy first.

Choose inline or display style, and set the size from 6 to 72 pt in half-point increments. New equations store their size. For older equations without one, LinkMath tries to find a unique match using both preview dimensions. Check the size before saving a resized or unmatched object.

![LinkMath v2.0.1 editor with visual expression and LaTeX](assets/screenshots/editor.png)

## Compatibility and troubleshooting

- Tested in Mac WPS Writer on Apple Silicon, including WPS 12.1.30324. The add-in uses WordOpenXML and InsertXML. It writes Equation.DSMT4 OLE objects with MTEF v5. An independent editor is included. Windows Word and MathType compatibility varies by object and installation.
- Use editable DOCX files. Protected ranges, revisions, old objects, cross-paragraph expressions and unsupported macros may be skipped. Equivalent LaTeX can differ from the input. Custom styling may change.
- Missing tab? Check the add-in policy, reinstall from Applications and quit and reopen WPS. Some WPS builds also show a JS debugger command. If the service fails see [Privacy](PRIVACY.md) for its log location.
- To upgrade, save your documents, quit WPS and LinkMath, and back up the old app. Verify the ZIP, replace the app in Applications, open LinkMath and click **安装或更新 WPS 加载项**. Reopen WPS with a copy of a DOCX. Repeat setup after moving LinkMath. To remove it click **卸载 WPS 加载项**, restart WPS and then remove the app.

## Development and support

[Build from source](docs/MAINTAINING.md) · [Changelog](CHANGELOG.md) · [Contribute](CONTRIBUTING.md) · [Report a problem](https://github.com/whiteMo0623/LinkMath/issues/new/choose) · [Security](SECURITY.md)

## [Tip the developer](https://whitemo0623.github.io/LinkMath/en/sponsor/)

Optional tips via WeChat Pay or Alipay help fund WPS compatibility work and equation tests. All features are free.

## Credits and license

Original code is [MIT licensed](LICENSE). Thanks to MathLive, MathJax, KaTeX and docx-equation. See [third-party notices](THIRD_PARTY_NOTICES.md). LinkMath is independent of WPS, WIRIS and Apple.
