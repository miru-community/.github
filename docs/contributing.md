# 参与贡献

欢迎任何形式的贡献：修 Bug、加功能、优化界面、完善文档、编写扩展脚本，或者只是帮忙验证新版本。

## 仓库分工

| 仓库 | 内容 | 协议 |
| --- | --- | --- |
| [miru-app](https://github.com/miru-community/miru-app) | Flutter 主应用 | GPL-3.0 |
| [repo](https://github.com/miru-community/repo) | 扩展脚本与 `index.json` | MIT |
| [.github](https://github.com/miru-community/.github) | 组织资料、文档与项目网站 | — |

## 报告问题

- 先搜索 [现有 Issues](https://github.com/miru-community/miru-app/issues)，避免重复。
- 尽可能附上：应用版本、平台与系统版本、复现步骤、实际结果与期望结果、相关日志或截图。
- 如果是某个扩展的数据或解析问题，请同时说明扩展名称与来源，必要时到 [repo 仓库](https://github.com/miru-community/repo/issues) 反馈。

## 提交代码

1. Fork 对应仓库并从默认分支创建分支。
2. 保持改动聚焦、提交信息清晰；涉及界面变化时附上截图或录屏。
3. 提交前本地检查：

   ```bash
   flutter analyze
   flutter test
   ```

   修改扩展或扩展运行时，建议再跑集成测试（见 [开发指南](development.md)）。
4. 创建 Pull Request，说明改动内容、验证方式和关联 Issue。

### 代码约定

- 遵循现有目录结构：播放器呈现层位于 `lib/features/player/presentation/`，控件拆分在 `widgets/` 下。
- 界面文案优先走 `l10n`（`app_zh.arb` / `app_en.arb`），避免硬编码中文或英文。
- 新功能尽量补充对应测试；修 Bug 时优先补回归测试。

## 投稿扩展

- 在 [repo](https://github.com/miru-community/repo) 的 `repo/` 目录添加 `<package>.js`，遵循 [template.js](https://github.com/miru-community/repo/blob/main/template.js) 与[扩展开发契约](extensions.md)。
- 扩展协议推荐使用 MIT，并确保脚本头元数据完整。
- 提交前用 `flutter test integration_test -d windows` 验证 `latest → detail → watch` 链路。
- 仅提交解析公开页面的脚本，不托管、不分发任何影视文件，详见[免责声明](disclaimer.md)。

## 协议提醒

- `miru-app` 基于上游 `miru-project/miru-app`，遵循 **GPL-3.0**。根据 copyleft 要求，基于本项目的衍生作品也须以 GPL-3.0 开源，并保留原始版权声明。
- `repo` 仓库中的扩展脚本采用 **MIT** 协议，与主应用相互独立。
- 向本项目提交贡献即表示你同意以对应仓库的协议发布该贡献，并确认拥有提交内容的相应权利。
