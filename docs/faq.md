# 常见问题

## 安装与更新

### 该下载哪个安装包？

到 [Releases](https://github.com/miru-community/miru-app/releases/latest) 页面，按平台选择对应产物：Windows 用 `miru-windows-x64.zip`，macOS 用 `miru-macos.zip`，Linux 用 `miru-linux-x64.tar.gz`，Android 按 CPU 架构选择 APK，iOS 为未签名包。

### Android 三个 APK 怎么选？

- `arm64-v8a`：近几年的手机基本都选这个；
- `armeabi-v7a`：较旧的 32 位手机；
- `x86_64`：模拟器或 x86_64 设备。

### iOS 包为什么装不上？

CI 产物为 `--no-codesign` 构建的未签名包，需要自行使用 Apple 开发者证书重签后才能安装到设备。

### 支持 Web 吗？有自动更新吗？

不支持 Web：扩展运行时依赖 QuickJS 原生 FFI。目前也没有内置自动更新，请关注 Releases 页面，或通过「关于应用」查看当前版本。

## 扩展

### 官方扩展源是什么？

- 浏览页：<https://miru-community.github.io/repo/>
- 索引：<https://miru-community.github.io/repo/index.json>

应用默认已内置官方扩展仓库；也可以在「设置 → 扩展设置 → 扩展仓库管理」导入自定义仓库，或导入本地 `.js` 扩展。

### 图片 / 封面不显示怎么办？

- 扩展图床多为明文 HTTP（可能带端口），Android 9+ 默认禁止明文流量；应用已在 `AndroidManifest.xml` 的 `application` 上启用 `android:usesCleartextTraffic="true"`。
- 本地开启了代理或代理规则异常时，图床请求可能失败；尝试调整代理规则或关闭代理后重试。
- 如果只有某个扩展不显示，可能是该站点图片地址失效，需要更新扩展脚本。

### 搜索或列表为空、提示扩展未返回播放地址？

通常是扩展对应的站点已不可达、需要特定网络环境，或站点改版导致脚本失效。可以先确认网络能否直接访问该站点，再到 [repo 仓库](https://github.com/miru-community/repo/issues) 反馈扩展名称与现象。

### 为什么某些资源无法播放？

如果扩展返回的是 BT 磁力资源，当前版本暂不支持播放；其他情况请查看画面中央的错误详情后重试，或切换其他扩展 / 线路。

## 播放器

### 控制栏不见了？

控制栏 4 秒无操作后会自动隐藏，单击画面即可重新呼出。锁定状态下只会临时显示锁定按钮，点击即可解锁。

### 怎么调音量 / 亮度 / 倍速？

- 上下拖动画面：左半屏调亮度，右半屏调音量；桌面端也可以在画面上滚动鼠标滚轮调音量。
- 长按画面：临时 2.0× 倍速，松开恢复。
- 底栏「倍速」或「更多」菜单：0.5× 到 3.0× 可选；窄屏下倍速与画面比例在右上角「更多」菜单中。

### 怎么切换剧集 / 画面比例？

底栏的选集按钮打开右侧剧集面板；画面比例支持自动、裁剪、拉伸、4:3。当前集播放结束后会自动播放下一集。

### 为什么横屏时两边留白不一样？

播放器会按系统安全区（刘海 / 挖孔 / 手势区域）避让，不同方向的刘海在横屏时可能只占一侧，因此两侧看起来并不对称；旋转设备后避让的一侧也会随之变化。

## 构建与开发

### Android 构建报 Kotlin target 校验错误？

请确认 `android/gradle.properties` 中保留了：

```properties
kotlin.jvm.target.validation.mode=warning
```

### 测试扩展时提示网络失败？

集成测试会访问真实扩展站点；代理未配置或站点不可达都会失败，通常不是脚本本身的问题。可先正常打开对应站点确认网络，再重试。

### Miru 和上游 miru-project/miru-app 是什么关系？

Miru 是上游项目的社区维护分支，地址与默认扩展源已迁移到 `miru-community` 组织，遵循 GPL-3.0；扩展仓库独立采用 MIT。

## 还有问题？

欢迎到 [miru-app Issues](https://github.com/miru-community/miru-app/issues) 搜索或反馈，并附上版本、平台与复现步骤。
