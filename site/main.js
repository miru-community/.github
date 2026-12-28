(function () {
  'use strict';

  /* ---------- 文案（zh / en） ---------- */

  var I18N = {
    zh: {
      'meta.title': 'Miru — 跨平台影视聚合播放器',
      'meta.description':
        'Miru 是一个基于 Flutter 的跨平台影视聚合播放器。通过 JavaScript 扩展解析影视站点，支持 Android、iOS、Windows、macOS 与 Linux。',
      'meta.ogTitle': 'Miru — 跨平台影视聚合播放器',
      'meta.ogDescription': '基于 Flutter 的开源影视聚合播放器，用 JavaScript 扩展连接你信任的影视来源。',

      skip: '跳到主要内容',
      'brand.home': 'Miru 首页',

      'nav.label': '主导航',
      'nav.features': '特性',
      'nav.player': '播放体验',
      'nav.download': '下载',
      'nav.extensions': '扩展',
      'nav.docs': '文档',
      'nav.open': '打开导航菜单',
      'nav.close': '关闭导航菜单',

      'lang.label': 'EN',
      'lang.switchTo': '切换语言为 English',

      'theme.toggle': '切换深色 / 浅色主题',
      'theme.toDark': '切换到深色主题',
      'theme.toLight': '切换到浅色主题',
      'theme.toDarkLabel': '深色',
      'theme.toLightLabel': '浅色',

      'copy.button': '复制',
      'copy.copied': '已复制',
      'copy.failed': '复制失败',
      'copy.aria': '复制官方扩展源地址',
      'copy.ariaDone': '已复制官方扩展源地址',

      'hero.chip': '开源 · 跨平台 · 影视聚合播放器',
      'hero.title': '把想看的，<br /><span class="accent">都聚在一起。</span>',
      'hero.lead':
        'Miru 是一个基于 Flutter 的跨平台影视聚合播放器。通过 JavaScript 扩展脚本解析你信任的影视站点，在一处完成搜索、收藏与观看。',
      'hero.download': '下载最新版',
      'hero.docs': '阅读文档',
      'hero.statPlatforms': '平台覆盖',
      'hero.statExtensions': '扩展机制',
      'hero.statLicense': '开放源代码',

      'mock.title': '示例影片',
      'mock.episode': '第 01 集',
      'mock.hold': '长按倍速',

      'features.eyebrow': '核心特性',
      'features.title': '轻量外壳，能力交给扩展',
      'features.lead':
        '应用只做三件事：管理扩展、打理收藏、把视频播好。想看什么、从哪里看，由你选择的扩展决定。',
      'features.ext.title': 'JavaScript 扩展',
      'features.ext.body':
        '用 JavaScript 编写或安装扩展，覆盖列表、搜索、详情与播放解析四个阶段；QuickJS 在本地运行，脚本完全由你掌控。',
      'features.player.title': '内置播放器',
      'features.player.body':
        '基于 media_kit（libmpv / MSVPw），支持进度与缓冲显示、拖动手势、倍速、画面比例、选集面板与屏幕锁定。',
      'features.platforms.title': '五平台支持',
      'features.platforms.body':
        '同一套 Flutter 代码覆盖 Android、iOS、Windows、macOS 与 Linux，桌面与移动端体验保持一致。',
      'features.search.title': '搜索与收藏',
      'features.search.body':
        '聚合各扩展的搜索结果，也可以只检索单个来源。喜欢的条目保存在本地，不同来源的同名条目互不干扰。',
      'features.theme.title': '主题与动态配色',
      'features.theme.body':
        '深色、浅色或跟随系统，并接入 Material You 动态取色，让界面颜色跟随壁纸与系统主题变化。',
      'features.i18n.title': '双语界面',
      'features.i18n.body':
        '完整支持简体中文与 English，可跟随系统或手动切换；设置、扩展管理与隐私说明一应俱全。',

      'player.eyebrow': '播放体验',
      'player.title': '为全屏观看打磨的<br /><span class="accent">手势与 HUD</span>',
      'player.lead':
        '进入播放器自动横屏沉浸。单击呼出控制栏，双击暂停，长按临时加速；拖动进度、调节亮度与音量都有实时 HUD 反馈。',
      'player.g.tap': '单击',
      'player.g.tapDesc': '呼出 / 隐藏控制栏',
      'player.g.doubleTap': '双击',
      'player.g.doubleTapDesc': '播放 / 暂停',
      'player.g.hold': '长按',
      'player.g.holdDesc': '临时 2.0× 倍速',
      'player.g.horizontal': '左右拖动',
      'player.g.horizontalDesc': '快退 / 快进预览',
      'player.g.vertical': '上下拖动',
      'player.g.verticalDesc': '左亮度 / 右音量',
      'player.g.wheel': '滚轮',
      'player.g.wheelDesc': '桌面端调节音量',
      'player.hudHold': '长按倍速',
      'player.hudLocked': '已锁定',
      'player.hudVolume': '音量 64%',
      'player.chipList': '播放器功能',
      'player.chips.speed': '倍速 0.5× – 3.0×',
      'player.chips.ratio': '画面比例 自动 / 裁剪 / 拉伸 / 4:3',
      'player.chips.episodes': '右侧选集面板',
      'player.chips.autoNext': '自动连播下一集',
      'player.chips.details': '视频详情与链接复制',
      'player.chips.lock': '屏幕锁定防误触',

      'download.eyebrow': '下载',
      'download.title': '选择你的平台',
      'download.lead': '所有产物由 GitHub Actions 从源码构建，发布在 miru-app 的 Releases 页面。',
      'download.link': '前往 Releases',
      'download.windows.title': 'Windows',
      'download.windows.body': '解压后直接运行其中的可执行文件。',
      'download.android.title': 'Android',
      'download.android.body': '按设备架构选择：arm64-v8a、armeabi-v7a 或 x86_64。',
      'download.macos.title': 'macOS',
      'download.macos.body': '解压后拖入「应用程序」文件夹。',
      'download.linux.title': 'Linux',
      'download.linux.body': '解压后运行其中的可执行文件。',
      'download.ios.title': 'iOS',
      'download.ios.body': '未签名包，需要自行签名后安装。',
      'download.note':
        '需要旧版本或查看每个平台的具体产物？前往 <a href="https://github.com/miru-community/miru-app/releases" target="_blank" rel="noopener">GitHub Releases</a>。Web 平台不受支持。',

      'extensions.eyebrow': '扩展生态',
      'extensions.title': '用 JavaScript 扩展<br /><span class="accent">你的影视来源</span>',
      'extensions.lead':
        '扩展是一段可在 QuickJS 中运行的 JavaScript 脚本，负责从第三方站点提取列表、详情与播放地址。安装、更新和导入都在应用内完成。',
      'extensions.check1': '内置官方扩展仓库，安装后即可浏览与检索',
      'extensions.check2': '支持导入自定义扩展仓库或本地 <code>.js</code> 脚本',
      'extensions.check3': '统一的 <code>==MiruExtension==</code> 元数据与 <code>Extension</code> 契约',
      'extensions.check4': '扩展独立更新，主应用保持轻量',
      'extensions.browse': '浏览扩展仓库',
      'extensions.contract': '扩展开发契约',
      'extensions.repoTitle': '官方扩展源',
      'extensions.browsePage': '浏览页',
      'extensions.scriptRepo': '脚本仓库',
      'code.latest': '/* 列表 */',
      'code.search': '/* 搜索 */',
      'code.detail': '/* 详情与分集 */',
      'code.watch': '/* 播放地址 */',

      'docs.eyebrow': '文档',
      'docs.title': '从安装到扩展开发',
      'docs.lead': '文档与项目代码一起维护在 .github 仓库的 <code>docs/</code> 目录中。',
      'docs.link': '阅读文档',
      'docs.start.title': '快速开始',
      'docs.start.body': '下载安装、Android 架构选择、首次配置扩展与从源码运行。',
      'docs.extensions.title': '扩展系统',
      'docs.extensions.body': '扩展仓库、在线与本地安装，以及扩展开发契约与本地测试。',
      'docs.player.title': '播放器指南',
      'docs.player.body': '控制栏、手势操作、HUD 反馈、画面比例与锁定说明。',
      'docs.dev.title': '开发指南',
      'docs.dev.body': '技术栈、项目结构、国际化、集成测试与发布流程。',
      'docs.faq.title': '常见问题',
      'docs.faq.body': '安装包选择、封面不显示、扩展失效、播放与构建问题。',
      'docs.contributing.title': '参与贡献',
      'docs.contributing.body': '仓库分工、Issue 与 Pull Request 流程、扩展投稿与协议说明。',

      'cta.eyebrow': '社区',
      'cta.title': '一个由社区维护的开源项目',
      'cta.body':
        '欢迎提交 Issue、改进代码、完善文档，或为扩展仓库贡献新的脚本。主应用遵循 GPL-3.0，扩展仓库遵循 MIT。',
      'cta.github': '前往 GitHub',
      'cta.report': '反馈问题',

      'footer.home': '回到 Miru 首页',
      'footer.tagline': '基于 Flutter 的跨平台影视聚合播放器，上游 miru-project/miru-app 的社区维护分支。',
      'footer.disclaimer': '本站与主应用不托管任何影视内容，扩展脚本仅用于解析第三方站点公开信息。',
      'footer.projects': '项目',
      'footer.extRepo': '扩展仓库',
      'footer.latest': '下载最新版',
      'footer.docs': '文档',
      'footer.start': '快速开始',
      'footer.extensions': '扩展系统',
      'footer.player': '播放器',
      'footer.faq': '常见问题',
      'footer.community': '社区',
      'footer.issues': '问题反馈',
      'footer.upstream': '上游项目',
      'footer.disclaimerLink': '免责声明',
      'footer.copyright': '© Miru Community · 主应用 GPL-3.0 · 扩展仓库 MIT',
      'footer.backTop': '回到顶部 ↑',
    },

    en: {
      'meta.title': 'Miru — Cross-platform media aggregator',
      'meta.description':
        'Miru is a cross-platform media aggregator built with Flutter. JavaScript extensions parse streaming sites, with support for Android, iOS, Windows, macOS and Linux.',
      'meta.ogTitle': 'Miru — Cross-platform media aggregator',
      'meta.ogDescription':
        'An open-source media aggregator built with Flutter. Connect the sources you trust with JavaScript extensions.',

      skip: 'Skip to main content',
      'brand.home': 'Miru home',

      'nav.label': 'Main navigation',
      'nav.features': 'Features',
      'nav.player': 'Player',
      'nav.download': 'Download',
      'nav.extensions': 'Extensions',
      'nav.docs': 'Docs',
      'nav.open': 'Open navigation menu',
      'nav.close': 'Close navigation menu',

      'lang.label': '中文',
      'lang.switchTo': 'Switch language to 简体中文',

      'theme.toggle': 'Toggle dark / light theme',
      'theme.toDark': 'Switch to dark theme',
      'theme.toLight': 'Switch to light theme',
      'theme.toDarkLabel': 'Dark',
      'theme.toLightLabel': 'Light',

      'copy.button': 'Copy',
      'copy.copied': 'Copied',
      'copy.failed': 'Copy failed',
      'copy.aria': 'Copy official extension source URL',
      'copy.ariaDone': 'Copied official extension source URL',

      'hero.chip': 'Open source · Cross-platform · Media aggregator',
      'hero.title': 'Everything you want to watch,<br /><span class="accent">all in one place.</span>',
      'hero.lead':
        'Miru is a cross-platform media aggregator built with Flutter. Parse the streaming sites you trust with JavaScript extensions, then search, bookmark and watch in one place.',
      'hero.download': 'Download latest',
      'hero.docs': 'Read docs',
      'hero.statPlatforms': 'Platforms',
      'hero.statExtensions': 'Extension engine',
      'hero.statLicense': 'Open source',

      'mock.title': 'Sample title',
      'mock.episode': 'Episode 01',
      'mock.hold': 'Hold for speed',

      'features.eyebrow': 'Features',
      'features.title': 'A lightweight shell, powered by extensions',
      'features.lead':
        'The app does three things: manage extensions, keep your library and play video. What to watch and where from is up to the extensions you choose.',
      'features.ext.title': 'JavaScript extensions',
      'features.ext.body':
        'Write or install extensions in JavaScript covering listings, search, details and playback resolution. QuickJS runs locally, and the scripts stay entirely under your control.',
      'features.player.title': 'Built-in player',
      'features.player.body':
        'Powered by media_kit (libmpv / MSVPw) with progress and buffering, drag gestures, playback speed, aspect ratio, an episode panel and screen lock.',
      'features.platforms.title': 'Five platforms',
      'features.platforms.body':
        'One Flutter codebase covers Android, iOS, Windows, macOS and Linux, keeping desktop and mobile consistent.',
      'features.search.title': 'Search & favorites',
      'features.search.body':
        'Search across extensions or within a single source. Favorites are stored locally, and same-name titles from different sources never collide.',
      'features.theme.title': 'Themes & dynamic color',
      'features.theme.body':
        'Dark, light or system mode, with Material You dynamic color so the interface follows your wallpaper and system theme.',
      'features.i18n.title': 'Bilingual interface',
      'features.i18n.body':
        'Full Simplified Chinese and English support, following the system or switched manually. Settings, extension management and privacy info are all included.',

      'player.eyebrow': 'Player',
      'player.title': 'Tuned for full-screen viewing<br /><span class="accent">Gestures &amp; HUD</span>',
      'player.lead':
        'The player goes landscape and immersive automatically. Tap to show the controls, double-tap to pause, hold for a speed boost, and drag to seek or adjust brightness and volume with live HUD feedback.',
      'player.g.tap': 'Tap',
      'player.g.tapDesc': 'Show / hide controls',
      'player.g.doubleTap': 'Double-tap',
      'player.g.doubleTapDesc': 'Play / pause',
      'player.g.hold': 'Hold',
      'player.g.holdDesc': 'Temporary 2.0× speed',
      'player.g.horizontal': 'Drag sideways',
      'player.g.horizontalDesc': 'Rewind / forward preview',
      'player.g.vertical': 'Drag up / down',
      'player.g.verticalDesc': 'Brightness left / volume right',
      'player.g.wheel': 'Scroll wheel',
      'player.g.wheelDesc': 'Adjust volume on desktop',
      'player.hudHold': 'Hold for speed',
      'player.hudLocked': 'Locked',
      'player.hudVolume': 'Volume 64%',
      'player.chipList': 'Player features',
      'player.chips.speed': 'Speed 0.5× – 3.0×',
      'player.chips.ratio': 'Aspect ratio Auto / Crop / Stretch / 4:3',
      'player.chips.episodes': 'Episode panel on the right',
      'player.chips.autoNext': 'Auto-play next episode',
      'player.chips.details': 'Video details & link copy',
      'player.chips.lock': 'Screen lock against mis-taps',

      'download.eyebrow': 'Download',
      'download.title': 'Choose your platform',
      'download.lead':
        'All builds are compiled from source by GitHub Actions and published on the miru-app Releases page.',
      'download.link': 'View Releases',
      'download.windows.title': 'Windows',
      'download.windows.body': 'Unzip and run the executable inside.',
      'download.android.title': 'Android',
      'download.android.body': 'Pick the ABI for your device: arm64-v8a, armeabi-v7a or x86_64.',
      'download.macos.title': 'macOS',
      'download.macos.body': 'Unzip and drag into the Applications folder.',
      'download.linux.title': 'Linux',
      'download.linux.body': 'Unzip and run the executable inside.',
      'download.ios.title': 'iOS',
      'download.ios.body': 'Unsigned build; sign it yourself before installing.',
      'download.note':
        'Need an older version or a full list of assets? Visit <a href="https://github.com/miru-community/miru-app/releases" target="_blank" rel="noopener">GitHub Releases</a>. The web platform is not supported.',

      'extensions.eyebrow': 'Extensions',
      'extensions.title': 'Your media sources,<br /><span class="accent">powered by JavaScript</span>',
      'extensions.lead':
        'An extension is a JavaScript script that runs in QuickJS and extracts listings, details and playback URLs from third-party sites. Installing, updating and importing all happen inside the app.',
      'extensions.check1': 'Official extension repo built in, ready to browse and search after install',
      'extensions.check2': 'Import custom extension repos or local <code>.js</code> scripts',
      'extensions.check3':
        'Unified <code>==MiruExtension==</code> metadata and <code>Extension</code> contract',
      'extensions.check4': 'Extensions update independently while the main app stays lean',
      'extensions.browse': 'Browse extension repo',
      'extensions.contract': 'Extension contract',
      'extensions.repoTitle': 'Official extension source',
      'extensions.browsePage': 'Browse page',
      'extensions.scriptRepo': 'Script repo',
      'code.latest': '/* list */',
      'code.search': '/* search */',
      'code.detail': '/* details & episodes */',
      'code.watch': '/* playback URL */',

      'docs.eyebrow': 'Docs',
      'docs.title': 'From install to extension development',
      'docs.lead': 'Docs live alongside the code in the <code>docs/</code> folder of the .github repository.',
      'docs.link': 'Read docs',
      'docs.start.title': 'Quick start',
      'docs.start.body':
        'Download and install, Android ABI choices, first-time extension setup and running from source.',
      'docs.extensions.title': 'Extensions',
      'docs.extensions.body':
        'Extension repos, online and local installs, the development contract and local testing.',
      'docs.player.title': 'Player guide',
      'docs.player.body': 'Controls, gestures, HUD feedback, aspect ratio and screen lock.',
      'docs.dev.title': 'Development',
      'docs.dev.body': 'Tech stack, project structure, i18n, integration tests and release flow.',
      'docs.faq.title': 'FAQ',
      'docs.faq.body':
        'Which package to download, missing covers, broken extensions, playback and build issues.',
      'docs.contributing.title': 'Contributing',
      'docs.contributing.body':
        'Repository roles, issue and pull request flow, extension submissions and licenses.',

      'cta.eyebrow': 'Community',
      'cta.title': 'An open-source project maintained by the community',
      'cta.body':
        'Issues, code improvements, documentation and new extension scripts are all welcome. The app is GPL-3.0; the extension repo is MIT.',
      'cta.github': 'Go to GitHub',
      'cta.report': 'Report an issue',

      'footer.home': 'Back to Miru home',
      'footer.tagline':
        'A cross-platform media aggregator built with Flutter, community-maintained from the upstream miru-project/miru-app.',
      'footer.disclaimer':
        'This site and the app host no media content; extension scripts only parse publicly available information from third-party sites.',
      'footer.projects': 'Projects',
      'footer.extRepo': 'Extension repo',
      'footer.latest': 'Latest release',
      'footer.docs': 'Docs',
      'footer.start': 'Quick start',
      'footer.extensions': 'Extensions',
      'footer.player': 'Player',
      'footer.faq': 'FAQ',
      'footer.community': 'Community',
      'footer.issues': 'Issues',
      'footer.upstream': 'Upstream',
      'footer.disclaimerLink': 'Disclaimer',
      'footer.copyright': '© Miru Community · App GPL-3.0 · Extension repo MIT',
      'footer.backTop': 'Back to top ↑',
    },
  };

  /* ---------- 基础引用 ---------- */

  var root = document.documentElement;
  var header = document.querySelector('.top-app-bar');
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  var themeToggle = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-label');
  var langToggle = document.getElementById('lang-toggle');
  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function storageGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function storageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      /* 本地存储不可用时仅本次生效 */
    }
  }

  /* ---------- 顶栏滚动阴影 ---------- */

  function syncHeader() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 4);
  }
  syncHeader();
  window.addEventListener('scroll', syncHeader, { passive: true });

  /* ---------- 语言 ---------- */

  var params = new URLSearchParams(window.location.search);

  function detectLang() {
    var query = params.get('lang');
    if (query === 'zh' || query === 'en') return query;
    var saved = storageGet('miru-lang');
    if (saved === 'zh' || saved === 'en') return saved;
    var browserLang = (navigator.language || 'zh').toLowerCase();
    return browserLang.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  var lang = detectLang();

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.zh[key] || key;
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', value);
  }

  /* ---------- 移动端菜单 ---------- */

  function syncNavLabel() {
    if (!toggle || !nav) return;
    var open = nav.classList.contains('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
  }

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('open', open);
    syncNavLabel();
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(!nav.classList.contains('open'));
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setNav(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setNav(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) setNav(false);
    });
  }

  /* ---------- 深色 / 浅色主题（默认跟随系统） ---------- */

  function systemTheme() {
    return darkQuery && darkQuery.matches ? 'dark' : 'light';
  }

  function currentTheme() {
    var saved = root.getAttribute('data-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return systemTheme();
  }

  function syncThemeLabels() {
    if (!themeToggle) return;
    var dark = currentTheme() === 'dark';
    var label = t(dark ? 'theme.toLight' : 'theme.toDark');
    themeToggle.setAttribute('aria-label', label);
    themeToggle.setAttribute('title', label);
    if (themeLabel) themeLabel.textContent = t(dark ? 'theme.toLightLabel' : 'theme.toDarkLabel');
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    syncThemeLabels();
    if (persist) storageSet('miru-theme', theme);
  }

  if (themeToggle) {
    syncThemeLabels();
    themeToggle.addEventListener('click', function () {
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark', true);
    });
  }

  if (darkQuery) {
    var onSystemChange = function () {
      if (!root.hasAttribute('data-theme')) {
        syncThemeLabels();
      }
    };
    if (darkQuery.addEventListener) {
      darkQuery.addEventListener('change', onSystemChange);
    } else if (darkQuery.addListener) {
      darkQuery.addListener(onSystemChange);
    }
  }

  /* ---------- 复制按钮 ---------- */

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        function () {
          return true;
        },
        function () {
          return legacyCopy(text);
        }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  var copyButtons = [];

  function resetCopyButtons() {
    copyButtons.forEach(function (entry) {
      if (entry.timer) window.clearTimeout(entry.timer);
      entry.timer = null;
      if (entry.label) entry.label.textContent = t('copy.button');
      entry.button.classList.remove('copied');
      entry.button.setAttribute('aria-label', t('copy.aria'));
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-copy-target]'), function (button) {
    var entry = {
      button: button,
      label: button.querySelector('span'),
      timer: null,
    };
    copyButtons.push(entry);

    button.addEventListener('click', function () {
      var target = document.getElementById(button.getAttribute('data-copy-target'));
      if (!target) return;
      var text = (target.textContent || '').trim();

      copyText(text).then(function (ok) {
        if (entry.label) entry.label.textContent = t(ok ? 'copy.copied' : 'copy.failed');
        button.classList.toggle('copied', ok);
        button.setAttribute('aria-label', t(ok ? 'copy.ariaDone' : 'copy.aria'));
        if (entry.timer) window.clearTimeout(entry.timer);
        entry.timer = window.setTimeout(function () {
          entry.timer = null;
          if (entry.label) entry.label.textContent = t('copy.button');
          button.classList.remove('copied');
          button.setAttribute('aria-label', t('copy.aria'));
        }, 1800);
      });
    });
  });

  /* ---------- 应用语言 ---------- */

  function applyLanguage(next, persist) {
    lang = next === 'en' ? 'en' : 'zh';
    root.lang = lang === 'en' ? 'en' : 'zh-CN';

    document.title = t('meta.title');
    setMeta('meta[name="description"]', t('meta.description'));
    setMeta('meta[property="og:title"]', t('meta.ogTitle'));
    setMeta('meta[property="og:description"]', t('meta.ogDescription'));

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-html]'), function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria-label]'), function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label')));
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', t('lang.switchTo'));
      langToggle.setAttribute('title', t('lang.switchTo'));
    }

    syncThemeLabels();
    syncNavLabel();
    resetCopyButtons();

    if (persist) storageSet('miru-lang', lang);
  }

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(lang === 'zh' ? 'en' : 'zh', true);
    });
  }

  applyLanguage(lang, false);
})();
