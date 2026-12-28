# Miru

🎉 一个基于 Flutter 的跨平台影视聚合播放器，通过 JavaScript 扩展脚本解析第三方影视站点，支持本地收藏、内置播放器与多平台运行。

> 本项目是上游 [miru-project/miru-app](https://github.com/miru-project/miru-app) 的社区维护分支，遵循 **GPL-3.0** 协议。

## 仓库导航

| 仓库 | 说明 |
| --- | --- |
| [miru-app](https://github.com/miru-community/miru-app) | 主应用（Flutter / Dart） |
| [repo](https://github.com/miru-community/repo) | 扩展仓库：扩展脚本与 `index.json` |
| [.github](https://github.com/miru-community/.github) | 组织资料、文档与项目网站 |

## 文档与网站

- **项目网站**：<https://miru-community.github.io/.github/>
- **文档目录**：[docs/](https://github.com/miru-community/.github/tree/main/docs) —— 快速开始、扩展系统、播放器、开发指南、常见问题、参与贡献与免责声明

## 功能特性

- **扩展机制**：以 JavaScript 脚本为插件，运行时通过 QuickJS 解析，覆盖列表 / 搜索 / 详情 / 播放
- **收藏夹**：本地收藏影视条目（`shared_preferences` 持久化）
- **内置播放器**：基于 `media_kit`（libmpv/MSVPw），支持进度记忆与拖动
- **多平台**：Android、iOS、Windows、macOS、Linux

## 下载

前往 [miru-app Releases](https://github.com/miru-community/miru-app/releases) 下载各平台产物：

- Windows：`miru-windows-x64.zip`
- Android：`miru-android-*.apk`
- macOS：`miru-macos.zip`
- Linux：`miru-linux-x64.tar.gz`
- iOS：`miru-ios.zip`（未签名）

## 参与贡献

欢迎任何形式的贡献——修 Bug、加功能、优化界面、完善文档、编写扩展脚本都可以。请先阅读 [miru-app 的贡献指南](https://github.com/miru-community/miru-app/blob/master/CONTRIBUTING.md)。

## 开源协议

- 主应用 [miru-app](https://github.com/miru-community/miru-app)：**GPL-3.0**
- 扩展仓库 [repo](https://github.com/miru-community/repo)：**MIT**

---

### English

Miru is a free, open-source cross-platform media player built with Flutter, using JavaScript extensions to parse third-party streaming sites. This is a community-maintained fork of [miru-project/miru-app](https://github.com/miru-project/miru-app) (GPL-3.0). See the [miru-app repository](https://github.com/miru-community/miru-app) for downloads and contribution guidelines.
