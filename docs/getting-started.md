# 快速开始

## 下载安装

前往 [miru-app Releases](https://github.com/miru-community/miru-app/releases/latest) 下载最新版本：

| 平台 | 产物 | 说明 |
| --- | --- | --- |
| Windows | `miru-windows-x64.zip` | 解压后运行其中的可执行文件 |
| Android | `miru-android-arm64-v8a.apk` 等 | 按设备架构选择，见下方说明 |
| macOS | `miru-macos.zip` | 解压后拖入「应用程序」 |
| Linux | `miru-linux-x64.tar.gz` | 解压后运行其中的可执行文件 |
| iOS | `miru-ios.zip` | 未签名包，需要自行签名后安装 |

### Android 该下哪个包？

- `miru-android-arm64-v8a.apk`：绝大多数现代 Android 手机，推荐优先选择
- `miru-android-armeabi-v7a.apk`：较旧的 32 位设备
- `miru-android-x86_64.apk`：模拟器或 x86_64 设备

iOS 产物由 CI 以 `--no-codesign` 方式构建，正式安装需要自行使用 Apple 开发者证书重签。

## 首次使用

1. **检查扩展**：应用内置了官方扩展仓库（`https://miru-community.github.io/repo/index.json`）。在「设置 → 扩展设置」中查看扩展仓库、更新和权限选项，也可以导入自定义扩展仓库或本地 `.js` 扩展。
2. **安装要用的扩展**：扩展决定能搜到哪些站点、看到哪些内容。请只安装来源可信的扩展。
3. **浏览与搜索**：在首页推荐、搜索结果和详情页之间切换，内容均由已安装的扩展提供。
4. **收藏**：喜欢的条目可以加入本地收藏，不同来源的同名条目会分别保存。
5. **按需调整外观**：在「设置 → 外观与主题」切换深色 / 浅色 / 跟随系统，并开启 Material You 动态取色；在「设置 → 语言」切换简体中文 / English / 跟随系统。

## 从源码运行

环境要求：Flutter 3.x 及对应的 Dart SDK（以 [pubspec.yaml](https://github.com/miru-community/miru-app/blob/master/pubspec.yaml) 中的约束为准）。

```bash
git clone https://github.com/miru-community/miru-app.git
cd miru-app

flutter pub get
flutter run -d windows   # 或 android / macos / linux
```

常用发布构建：

```bash
flutter build windows --release
flutter build apk --release
flutter build macos --release
flutter build linux --release
flutter build ios --release --no-codesign
```

> Web 平台不在支持范围内：扩展运行时依赖 QuickJS 的原生 FFI，纯 Web 环境无法运行。

## 更新

目前没有内置自动更新器，请关注 [Releases](https://github.com/miru-community/miru-app/releases) 页面获取新版本。扩展可以在应用内按需更新，也可以手动重新安装。

## 下一步

- [了解扩展系统](extensions.md)
- [全屏播放器操作说明](player.md)
- [常见问题](faq.md)
