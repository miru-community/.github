# 开发指南

## 技术栈

| 领域 | 方案 |
| --- | --- |
| 应用框架 | Flutter / Dart |
| 扩展运行时 | QuickJS（`flutter_js` 原生 FFI） |
| 视频播放 | `media_kit` / `media_kit_video`（libmpv、MSVPw） |
| 本地持久化 | `shared_preferences` |
| 主题与配色 | Material 3、`dynamic_color`（Material You 动态取色） |
| 国际化 | Flutter `gen-l10n`（ARB，简体中文 / English） |
| 播放器系统能力 | `screen_brightness`、`flutter_volume_controller`、`wakelock_plus` |

Web 平台不支持：QuickJS 原生 FFI 无法在纯 Web 环境运行。

## 本地环境

- 安装 Flutter 3.x（Dart SDK 版本以 `pubspec.yaml` 为准）。
- 按目标平台准备对应工具链（Android SDK / Xcode / Visual Studio / Linux 桌面依赖）。

```bash
git clone https://github.com/miru-community/miru-app.git
cd miru-app
flutter pub get
flutter run -d windows
```

## 项目结构

```text
lib/
├── app/
│   ├── app.dart               # 应用入口、路由、DynamicColorBuilder、本地化
│   ├── l10n/                  # LanguageService 与 l10n 扩展
│   ├── theme/                 # ThemeService、深色模式 / 动态配色
│   └── widgets/               # 全局通用组件（EmptyStateWidget 等）
├── core/
│   ├── constants/             # 全局常量（仓库地址、应用信息）
│   └── utils/                 # 版本管理、URL 唤起等工具
├── l10n/                      # ARB 资源（app_zh.arb / app_en.arb）与生成代码
└── features/
    ├── extension/             # 扩展运行时、管理器、仓库、安装与详情
    ├── home/                  # 首页（推荐列表 + 收藏）
    ├── search/                # 聚合搜索与扩展内检索
    ├── media_detail/          # 详情页与详情数据解析契约
    ├── player/                # 全屏播放器（presentation/ 与 widgets/）
    ├── favorite/              # 收藏数据服务
    ├── settings/              # 设置主页与各子设置页
    └── main_navigation/       # 底部主导航
assets/
├── js/                        # 内置扩展与加密工具（md5 / CryptoJS / jsencrypt）
└── icon/                      # 应用图标
integration_test/              # 扩展全链路集成测试与 fixtures
```

### 播放器呈现层

- `lib/features/player/presentation/video_player_screen.dart`：播放器状态、手势、音量 / 亮度、自动隐藏计时与页面 Stack。
- `widgets/player_hud.dart`：顶部胶囊 HUD（进度、倍速、音量 / 亮度）。
- `widgets/player_controls.dart`：顶栏、底栏、锁定按钮、缓冲 / 错误遮罩与消息胶囊。
- `widgets/player_sidebar.dart`：右侧选集面板。
- `widgets/player_dialogs.dart`：视频详情与错误详情弹窗。
- `widgets/player_common.dart`：倍速档位、画面比例枚举、时长格式化、菜单样式等公共定义。

## 国际化

- 文案位于 `lib/l10n/app_zh.arb` 与 `lib/l10n/app_en.arb`。
- 修改 ARB 后执行 `flutter gen-l10n` 重新生成 `app_localizations*.dart`。
- 界面中通过 `context.l10n.<key>` 读取文案。

## 测试

### 单元与组件测试

```bash
flutter test
```

覆盖版本服务、扩展模型与仓库服务、收藏、语言和主题服务以及基础冒烟测试。

### 扩展全链路集成测试

`integration_test/extension_test_tool.dart` 提供 `runExtensionPipeline(...)` 等工具，对 `integration_test/fixtures/` 下每个 `.js` 扩展执行：

**清理缓存 → QuickJS runtime 直连 → latest → detail → watch → MediaDetailService 契约转换 → 清理**

```bash
flutter test integration_test -d windows
```

- 每个扩展会输出 `[通过] 包名 (名称)` 或具体失败步骤。
- 契约校验默认抽查前 5 部：`episodes` 非空、首个分集有播放链接、演员名非空；`director / area / writer / pubdate` 命中任意一部即通过，全部缺失仅提示。
- QuickJS 多引擎在同一 isolate 内并发会触发 `JSValue released`，因此所有 fixture 在单个 `test()` 中严格顺序执行。
- 调试构建（`flutter run`）启动时会清空已有扩展并自动注入 `integration_test/fixtures/` 下的脚本；改动目录后需重新构建，热重载不会刷新。发布构建不受影响。

集成测试需要联网抓取真实站点与扩展数据，网络不可达或代理配置异常时可能失败。

## 发布流程

仓库已配置 `.github/workflows/release.yml`：推送 `v*` tag 或手动触发时，为各平台构建产物并上传到 GitHub Release。Android 使用仓库 Secrets 中的签名信息，未配置时回退为 debug 签名。

```bash
git tag v1.0.7
git push origin master v1.0.7
```

各平台产物：

- Windows：`miru-windows-x64.zip`
- Android：`miru-android-arm64-v8a.apk`、`miru-android-armeabi-v7a.apk`、`miru-android-x86_64.apk`
- macOS：`miru-macos.zip`
- Linux：`miru-linux-x64.tar.gz`
- iOS：`miru-ios.zip`（未签名）

## 相关仓库

- 扩展仓库 [miru-community/repo](https://github.com/miru-community/repo)：`go run ./...` 生成 `index.json` 与 `README.md`，由 Pages 工作流发布。

## 下一步

- [参与贡献](contributing.md)
- [扩展系统](extensions.md)
