# 扩展系统

Miru 的核心功能由 **JavaScript 扩展** 提供。应用在本地通过 QuickJS（`flutter_js`）运行扩展脚本，由扩展负责从第三方站点获取列表、搜索结果、详情与播放地址，应用只负责界面、收藏与播放。

## 官方扩展仓库

- 浏览页：<https://miru-community.github.io/repo/>
- 索引文件：<https://miru-community.github.io/repo/index.json>
- 源码仓库：[miru-community/repo](https://github.com/miru-community/repo)

官方扩展仓库已内置为应用的默认扩展源。向 `repo` 仓库的 `main` 分支推送后，GitHub Actions 会自动重新生成 `index.json` 与仓库的 `README.md`。

## 安装与管理扩展

### 在线安装

在应用的扩展列表中选择来源并安装，安装后的扩展保存在本地，可在「设置 → 扩展设置」中查看、更新或删除。

### 自定义扩展仓库

1. 打开「设置 → 扩展设置 → 扩展仓库管理」。
2. 点击「导入扩展仓库」，填写仓库名称与仓库 URL。
3. 后续即可从该仓库安装和更新扩展。

「扩展设置」中还提供自动更新扩展、允许第三方扩展等开关，可按需要调整。

### 本地导入

扩展也可以作为单个 `.js` 文件在本地导入，适合调试自写脚本或使用未发布到仓库的扩展。

> 扩展脚本会在本机发起网络请求并解析第三方页面，请只安装来源可信的扩展。

## 扩展开发契约

扩展脚本是一段可在 QuickJS 中执行的 JavaScript。最小的脚本结构如下，完整模板见 [repo/template.js](https://github.com/miru-community/repo/blob/main/template.js)：

```js
// ==MiruExtension==
// @name         My Site
// @version      v0.0.1
// @author       yourname
// @lang         zh-cn
// @license      MIT
// @icon         https://example.com/favicon.ico
// @package      mysite.com
// @type         bangumi
// @webSite      https://example.com
// @nsfw         false
// ==/MiruExtension==

export default class extends Extension {
  async load() {}
  async createFilter() { return {}; }
  async latest(page) { /* 返回条目数组 */ }
  async search(kw, page, filter) { /* 返回条目数组 */ }
  async detail(id) { /* 返回详情对象 */ }
  async watch(url) { /* 返回 { type, url } */ }
}
```

### 元数据头

脚本开头的 `==MiruExtension== ... ==/MiruExtension==` 注释块声明扩展信息，包括 `@name`、`@version`、`@author`、`@lang`、`@license`、`@icon`、`@package`、`@type`、`@webSite`、`@nsfw`。其中 `@package` 是扩展的唯一标识，`@webSite` 是默认请求基准地址和详情页展示的网站。

### 主要方法

| 方法 | 作用 |
| --- | --- |
| `latest(page)` | 首页 / 最新列表，按页返回条目 |
| `search(kw, page, filter)` | 按关键词与筛选条件搜索 |
| `detail(id)` | 返回影片详情与分集列表 |
| `watch(url)` | 解析某一集的真实播放地址与可选请求头 |
| `load()` / `createFilter()` | 可选的初始化与筛选器定义 |

- 列表条目至少包含 `title`、`url`、`cover`，可带 `update` 等更新信息。
- `detail(id)` 的必填字段为 `title`、`cover`、`desc`、`episodes`；`episodes` 中每一项包含线路 `title` 与 `urls`（每集包含 `name` 和 `url`）。`type`、`director`、`writer`、`area`、`lang`、`year`、`pubdate`、`remarks`、`total`、`score`、`actors` 等为可选字段。
- `watch(url)` 返回 `{ type, url }`；目前播放器支持 HLS 等流媒体，BT 磁力资源暂不支持播放。
- `latest` / `search` 每页约定以 50 条为目标，最终以服务端实际返回为准。

### 本地测试

把脚本放进 `miru-app` 的 `integration_test/fixtures/` 目录，然后运行：

```bash
flutter test integration_test -d windows
```

测试会自动对目录下每个 `.js` 执行 **latest → detail → watch → 契约转换** 全链路并输出失败明细。调试构建（`flutter run`）启动时会清空已有扩展并注入该目录下的脚本，方便对联调；发布构建不受影响。

## 投稿扩展

1. 在仓库 `repo/` 目录新增 `<package>.js`，遵循模板与元数据要求，协议建议使用 MIT。
2. 本地通过集成测试，确认列表、详情、播放链路可用。
3. 向 [miru-community/repo](https://github.com/miru-community/repo) 提交 Pull Request，并确认遵守 [免责声明](disclaimer.md)。

## 下一步

- [播放器说明](player.md)
- [开发指南](development.md)
- [常见问题](faq.md)
