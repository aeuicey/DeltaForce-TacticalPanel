<div align="center">
  <img src="./apps/2d/build/logo.png" width="180" alt="三角洲战术地图 Logo" />
  <h1>三角洲战术地图</h1>
  <p>面向《三角洲行动》全面战场的地图标注、兵棋推演与战术方案编辑工具。</p>
  <p>
    <a href="https://github.com/aeuicey/DeltaForce-TacticalPanel/actions/workflows/deploy.yml"><img src="https://github.com/aeuicey/DeltaForce-TacticalPanel/actions/workflows/deploy.yml/badge.svg" alt="Deploy Status" /></a>
    <a href="https://aeuicey.github.io/DeltaForce-TacticalPanel/"><img src="https://img.shields.io/badge/Demo-GitHub%20Pages-01ff84" alt="GitHub Pages Demo" /></a>
    <a href="https://github.com/aeuicey/DeltaForce-TacticalPanel/releases"><img src="https://img.shields.io/badge/Android-APK%20Release-blue" alt="APK Release" /></a>
    <a href="https://github.com/aeuicey/DeltaForce-TacticalPanel/pkgs/container/DeltaForce-TacticalPanel"><img src="https://img.shields.io/badge/Docker-ghcr.io%2Faeuicey%2Fdeltaforce--tacticalpanel-2496ED?logo=docker&logoColor=white" alt="GitHub Package" /></a>
  </p>
</div>

> 本项目是非官方社区工具，与腾讯、琳琅天上及《三角洲行动》官方无隶属或合作关系。

## 与上游仓库的关系

本仓库（[aeuicey/DeltaForce-TacticalPanel](https://github.com/aeuicey/DeltaForce-TacticalPanel)）是上游主仓库 [Deng0430/delta-force](https://github.com/Deng0430/delta-force) 的**开发分支（fork）**，双方保持双向同步：

- **本分支 → 上游**：新功能与修复先在本分支开发验证，再通过 Pull Request 回馈上游。已被上游采纳的改进包括：Android 导出修复（PR #1）、绘图组件锁定（PR #3，上游在其基础上重构进了正式版）、套索锁定保护（PR #4）、兵棋路线鼠标跟随预览（PR #5）、阶段切换小队名单同步修复（PR #6，上游在其上进一步完善了阶段名单不变量）、地图罗盘整圈回绕修复（PR #8）、罗盘步进精度修复（PR #9）。
- **上游 → 本分支**：上游内容会定期合并回本分支（当前已合并至预发布版 `v0.2.1-beta.2`，上游稳定线仍为 `v0.2.0`）。最近核对 2026-11-30：上游 `main` 止于 `v0.2.1-beta.2`，其全部内容（工作区 monorepo 化、应用内下载更新、应用内嵌地图编辑器、兵棋拖拽修复、Tauri 桌面端）均已合并。

### 版本号关系

| 版本线 | 含义 | 当前版本 |
| --- | --- | --- |
| **上游正式版** | 上游仓库发布的稳定版本，功能经过验证 | `v0.2.0`（预发布线已到 `v0.2.1-beta.2`） |
| **本分支测试版** | 本仓库的开发测试版本号，含义为「**已合并上游 v0.2.1-beta.2 全部内容** + 本分支独占功能（网页分享模式、Android 局域网协作、开屏视频等），尚未回馈上游的部分」 | `0.0.2-indoor` |

即：**`0.0.2-indoor` = 上游 `v0.2.1-beta.2` + fork 独占功能**。本分支版本号独立于上游编号演进，不表示落后于上游；每次合并上游正式版后会在此注明对应关系。本分支的构建产物（Pages Demo、Windows 安装包、Android APK、Docker 镜像）均为测试版通道，稳定正式版请以上游仓库为准。

**合并后的功能改进一览**：

- **工作区改为 monorepo**（v0.2.1-beta.1）：`apps/2d`（本分支发布的战术面板）、`apps/3d`（上游三维实验版）、`packages/*`（共享核心与 UI）、`tests/`、`tools/`。根目录只保留工作区脚本，所有命令改为 `npm run <任务>:2d` 形式，详见[常用命令](#常用命令)。
- **应用内下载更新**（v0.2.1-beta.2）：Windows 与 Android 启动后自动检查新版本，可在应用内直接下载并安装，带 SHA-256 完整性校验、进度显示与「跳过此版本」。**本分支已把更新源改指本仓库**，不会误装上游包，详见[应用内更新](#应用内更新)。
- **Windows 桌面端改用 Tauri + WebView2**（v0.2.1-beta.1）：取代 Electron，安装包体积大幅缩小，产物名改为 `*-webview2-setup.exe`。
- **地图编辑器改为应用内嵌**（v0.2.1-beta.1）：不再弹出独立窗口，编辑完成后回到原视角，彻底消除该入口的子路径问题。
- 兵棋拖拽与战术编辑修复（v0.2.1-beta.1）：拖拽跟手、撤销/重做与回合切换的一致性修复。
- v0.2.0 新增米制测距工具（水平距离、空间距离与高差，配合六张地图的静态地表高度模型）、据点/基地步兵部署候选区参考、当前画面 PNG 导出（Android 走系统分享），并修订多张地图的 PC 攻防与胜者为王数据、载具部署次数/生成位置与空中补给站表现。
- 兵棋推演升级为分层指挥体系（阵地支援、干员技能、枪线、路线曲线），战术部署按阶段/回合独立存储并可复制。
- 新增“天际港”地图（v0.1.6-beta.2）：固化 PC／手游攻防三阶段数据并补入“火神炮”地图道具；胜者为王暂以对应端攻防数据的独立深复制作为底稿。
- 左侧栏改用不挤占内容宽度的浮动滚动条（v0.1.6-beta.2）：空闲自动隐藏，滚动/悬停/拖动时显示，鼠标与触控均可用。
- 摩格旧城区地图数据整体修订（v0.1.5）：三个阶段据点、占领区、防线、攻守活动区、复活点、地图道具与部署载具固化，并同步到 PC／移动端的攻防与胜者为王四份配置。
- 地图导航支持 `W`/`A`/`S`/`D` 连续平移（按住 `Shift` 加速）与 `Shift`＋滚轮旋转视角。
- 路线新增同级快捷入口（行动指令、线条样式、创建分支、删除）；PC 端载具、建筑与队伍兵棋可直接选择小队。
- 换队时绑定路线及全部下级分支同步更新队伍与线条颜色，并合并为同一次撤销。
- 新增地图指南针，绘制内容与地图元素随视角同步旋转。
- 战术板导出适配阶段/回合/备注等新内容，支持原生数据包导入导出与三种导出模式。
- 本分支独占的协作能力不受影响：局域网协作（演示/协作/同步视角）、网页分享模式、开屏视频与上游新功能共存可用。

稳定版本请以上游仓库为准；需要最新协作/分享功能请使用本分支的构建产物。

### 合并记录（v0.2.0 → v0.2.1-beta.2，2026-11-30 同步）

本次上游改动最大：**13826 个文件变动**，仓库整体重构为 monorepo，桌面端换用 Tauri，Pages 子路径机制重写。本分支的合并原则不变——接纳上游全部改进，同时保住本分支独占功能与访客只读保护。

**文本冲突共 8 处，均已手工消解**：

| 文件 | 冲突与处理 |
| --- | --- |
| `.gitignore` | 采纳上游 monorepo 递归规则（`**/node_modules/`、`**/dist-pages/`、`**/target/` 等），追加本分支的 `/release-build*/`、`/electron-dist*/`、`/JDK*/` 等忽略项 |
| `package.json`（根） | 采纳上游工作区结构与 `engines.node >= 24`，保留本分支版本号 `0.0.2-indoor`、中文描述与独占脚本 `share:server` |
| `apps/2d/android/app/build.gradle` | 保留本分支版本名，`versionCode` 由 `19` 提升至 **`21`**（上游本次为 `20`），保证从上游 APK 可直接覆盖安装 |
| `apps/2d/src/App.tsx` | 9 处冲突：导入取并集；删除已被上游移入 `packages/core` 的 `syncRouteTargetPosition` 本地副本；接纳上游的应用内嵌编辑器与 `commitTacticalEdit` 编辑管线；`LeftPanel` 补回本分支 `hideWargame`；`Toolbar` 补传 `platformKind` |
| `packages/ui/src/Toolbar.tsx` | 上游把工具栏抽到共享包，本分支的分享按钮与高阶菜单（地图协作／开屏视频／快捷键说明）一并迁入；删除本分支重复的收起按钮（上游已移到外层） |
| `packages/ui/src/LeftPanel.tsx` | 上游改为通用外壳（兵棋内容由宿主 `children` 传入、地图图层由 `layerExtensions` 传入），采纳其结构并补回本分支的 `hideWargame` 门控 |
| `apps/2d/src/utils/storage.ts` | 上游把存储逻辑搬进 `packages/core/src/tactical-storage.ts`；本分支独占的 `normalizePersistedState`（局域网远端快照校验）已在 core 中重建并转出 |
| `apps/2d/vite.config.ts` | 采纳上游 `pages` 模式与 `DELTAFORCE_PAGES_BASE`，补回本分支的 `/api/share` 开发代理与 `@capacitor/core` 预构建项 |

**功能冲突（自动合并不会报错，但会破坏本分支能力）**：

1. **上游新编辑管线绕过访客只读总闸**。上游把绘制/拖动/旋转/删除统一收进 `packages/ui/src/useTacticalEditing.ts`，该 hook 直接写地图状态，**不经过本分支的 `updateMap` 只读闸门**——演示／分享访客将能修改地图。已给 hook 增加可选的宿主闸门参数 `canEdit`，由 `App.tsx` 传入 `() => !demoReadOnlyRef.current`，在唯一写入口 `updateScopedState` 处拦截，覆盖绘制、移动、撤销/重做与丢弃回合全部路径。
2. **应用内更新指向上游仓库**。上游 `apps/2d/src/utils/appUpdates.ts` 硬编码上游仓库与上游 Pages 清单，本分支用户会被提示安装上游包，覆盖后丢失全部独占功能。已改指本仓库，并新增 `scripts/prepare-update-manifest.cjs` 由 CI 从真实产物生成 `updates.json`（含 size 与 SHA-256），发布策略改为**一个版本一个 Release**（`v0.0.2-indoor`），避免同版本反复提示更新。
3. **共享 UI 不得依赖应用层平台适配器**。`packages/ui` 无法 import `apps/2d/src/platform`，故 `Toolbar` 新增 `platformKind` 属性由宿主注入，替代原先直接读 `platform.kind`。
4. **Pages 子路径机制换代**。上游已在浏览器边界统一用 `publicPath()` 处理绝对路径，本分支此前的构建后字符串替换脚本（`scripts/fix-pages-paths.cjs`）**已退役删除**，改由上游机制承担，并把本分支独占的 `favicon.png`、`video/intro.mp4` 登记进 Pages 资产白名单（`pages` 模式不整体复制 `public/`，漏登记会静默 404）。
5. **Android 覆盖安装**。同 `applicationId` 下本分支 `versionCode 19` 低于上游 `20` 会触发 `INSTALL_FAILED_VERSION_DOWNGRADE`，已提升至 `21`。
6. **Docker 构建上下文**。`.dockerignore` 为适配 monorepo 改用 `**/` 递归匹配后，原先只命中根目录取证素材的 `demo` 会连 `apps/*/src/demo/` **源码**一起排除，导致镜像构建报 `Cannot find module './demo/useBeginnerDemoBridge'`。已改回根目录锚定的 `/demo`，并加入回归断言：任何 `**/<目录>` 忽略模式都不得命中已跟踪的源码文件。

**已核对无需改动的交界点**：

- 上游 `Shift`＋滚轮旋转仍由 `leaflet-rotate` 的 `shiftKeyRotate` 实现，本分支在「视角跟随锁定」与「文字编辑冻结」两处的禁用逻辑随 `MapView.tsx` 完整保留。
- WASD 平移自检 `map.dragging` / `map.keyboard`，视角锁定时自动失效。
- 本分支移动端触摸滚动修复（`touch-action: pan-y` 等）上游已收进 `packages/ui/styles/mobile.css`，无需重复迁移。
- 本分支独占样式（分享／局域网／开屏视频／快捷键说明／演示只读等 93 条规则 + 4 处覆盖）抽为独立文件 `apps/2d/src/styles/fork-features.css`，在共享样式之后导入——**不改动 `packages/ui/styles/*`，后续合并上游零冲突**。
- `apps/3d` 保持上游原样（本分支只发布 2D）；共享 hook 的新参数为可选，3D 的既有调用不受影响。
- 桌面端资产脚本保留 `dist` 全部内容，本分支的图标与开屏视频自动包含。

**回归验证**：`tsc --noEmit`、`npm run build:2d`、`npm run build:pages` 均通过；`npm run test:shared` **66 项全绿**，`npm run test:2d` **371 项测试 / 365 通过 / 0 失败**（6 项跳过为上游设计的「缺本地取证文件时跳过」）；Pages 产物核验 6699 个运行时资产齐全、全部资源带正确子路径前缀。新增 `tests/fork-merge-invariants.test.mjs`（8 项）与 `tests/update-manifest.test.mjs`（7 项），把上述功能冲突固化为回归断言，防止下次合并再次静默丢失。

<details>
<summary>更早的合并记录（点击展开）</summary>

- **v0.1.6-beta.2 → v0.2.0（2026-11-15）**：5 处文本冲突；上游米制测距、步兵部署候选区、PNG 导出、六图地表高度模型并入；`versionCode` 18 → 19；36 个测试脚本通过。
- **v0.1.6-beta.1 → v0.1.6-beta.2（2026-11-12）**：5 处文本冲突；本分支「演示访客隐藏兵棋分组」与上游浮动滚动条容器合并共存；新增天际港地图；`versionCode` 17 → 18；66 项断言通过。
- **v0.1.4 → v0.1.6-beta.1（2026-10-13）**：5 处文本冲突；修复上游 `shiftKeyRotate` 穿透本分支视角锁的功能冲突；并入 WASD 平移、路线快捷入口、兵棋换队级联；`versionCode` 2 → 17；42 项断言通过。

以上记录中的文件路径为当时的单应用布局（`src/…`、`android/…`），自 v0.2.1-beta.1 起已迁入 `apps/2d/`。

</details>

## 项目简介

三角洲战术地图将地图信息、阶段据点、兵棋部署、行动路线和战术标注集中到一个工作台中，适用于战前规划、队伍分工、战术复盘和自定义模式配置。

项目支持浏览器、Windows 桌面端和 Android 横屏端。正式版不依赖后端服务，编辑状态和战术方案默认保存在本地；本分支额外的分享与局域网协作功能需配合内置中继服务器或 Android 主机使用（见下文）。
<img width="100%" alt="image" src="https://github.com/user-attachments/assets/abe3b32c-22c8-4570-b589-a0ac2649edb5" />

## 主要功能

- 支持 13 张全面战场地图（含天际港），以及 PC 端和移动端游戏地图数据切换。
- 展示阶段、据点、防线、复活点、活动区域、地图道具、部署载具和刷新载具。
- 支持攻方与守方独立查看，并按阶段、回合保存战术部署。
- 提供画笔、直线、箭头、防线、矩形、圆形、文字、套索和橡皮擦。
- 支持图形移动、缩放、旋转、顶点编辑、曲线调整、样式修改和绘图锁。
- 提供地图指南针，可旋转地图视角并让地图元素同步跟随。
- 支持 `W`/`A`/`S`/`D` 连续平移地图（按住 `Shift` 加速）与 `Shift`＋滚轮旋转视角。
- 支持单兵、队伍、载具和建筑兵棋，以及阵地支援和干员技能标注。
- 支持兵棋阵营、队伍、状态、协同关系、行动路线和枪线。
- PC 端载具、建筑与队伍兵棋可直接选择小队；换队时绑定路线与下级分支同步换色。
- 提供机动、进攻、侦察、迂回、撤退、护送、补给和固守等行动指令。
- 行动路线支持曲线、途经点、复制、反转、分支和执行成员设置。
- 选中路线后提供行动指令、线条样式、创建分支、删除四个同级快捷入口。
- 支持 Markdown 部署备注、HTML 战术板、原生战术数据包导入导出，以及当前画面 PNG 导出。
- 提供米制测距工具（两点水平/空间距离与高差）与地图比例尺，并展示据点、基地的步兵部署候选区。
- 提供模式配置器，可编辑阶段、区域、据点、复活点、地图道具和载具规则。
- 内置 11 张地图的胜者为王基础数据（摩格旧城区暂无胜者为王数据）；天际港暂以对应端攻防数据的独立深复制作为底稿，待进一步适配。
- 正式版和编辑器支持复制、粘贴、撤回、恢复、多选和快捷删除。
- 支持应用内检查与下载更新（含 SHA-256 校验、下载进度、跳过此版本），更新源指向本仓库。
- 本分支新增：网页分享模式（实时协作）、Android 局域网协作与开屏视频、绘图组件锁定。

## 0.2.1-beta.2 更新内容

- **应用内下载更新**：Windows 和 Android 可从启动弹窗直接下载新版本，显示下载进度，支持取消和重试。校验通过后可打开系统安装器，须由用户确认安装；Android 首次安装可能需要授权。没有校验信息时仍可通过浏览器下载。

## 0.2.1-beta.1 更新内容

上游在 [GitHub Releases](https://github.com/Deng0430/delta-force-tactical-map/releases/tag/v0.2.1-beta.1) 发布 Windows x64 WebView2 安装包和 Android 测试 APK，自本版起不再提供 Electron 安装包。**本分支用户请从[本仓库 Releases](https://github.com/aeuicey/DeltaForce-TacticalPanel/releases) 下载**，上游安装包不含分支独占功能，详见[应用内更新](#应用内更新)。

- **兵棋拖拽**：修复旋转地图后切换工具，再拖动队标、干员、载具或建筑兵棋时可能跳出视野的问题。未旋转时，界面重绘也不再把兵棋拉回原位；套索移动会跳过没有有效坐标的兵棋。
- **地图编辑器**：可在战术板当前页面进入和返回，保留原战术部署。统一底图缩放、平移和瓦片加载，完善载具刷新规则编辑，并支持按不同方式添加倾斜滑索和垂直滑索。
- **地图分层**：新增和更新多处室内图层，重新提取断轨「B 桥下」，补绘沙包式掩体和其他障碍物，仍隐藏上层桥面。
- **阵地支援**：温压弹的燃烧半径调整为 40 米，单次燃烧伤害调整为 6 点，说明与地图范围圈同步更新。
- **检查更新**：Windows 和 Android 启动时分别检查可用版本，也可在启动弹窗手动检查。正式版可看到较新的测试版，可暂缓该版本；安装包由用户自行下载和安装。

## 0.2.0 更新内容

`0.2.0` 的安装包及完整说明见 [GitHub Releases](https://github.com/Deng0430/delta-force-tactical-map/releases/tag/v0.2.0)。

- 新增米制测距与六张地图的静态模型高度参考，可查看水平距离、空间距离及高差。
- 新增据点、基地的步兵部署候选区参考，更新多张地图的 PC 攻防及胜者为王数据，保持手游数据独立。
- 完善载具部署次数、生成位置和条件说明，以及阵地支援的伤害圈、范围与参数展示。
- 更新本地压缩底图、载具图标、滑索和空中补给站表现。
- 新增当前画面 PNG 导出与 Android 系统分享，完善 HTML 战术板及阶段状态隔离。

测距不代表通行距离或无遮挡；候选区不是固定落地点。部分事件规则、冷却及部署次数仍待核实。

## 0.1.6-beta.2 更新内容

`0.1.6-beta.2` 在 GitHub Releases 中按普通发布提供。

- 新增“天际港”地图，固化 PC／手游攻防的三个阶段、七个据点、防线、占领区、攻守活动区、复活点、地图道具和部署载具，补充对应图例及“火神炮”入口。
- 天际港胜者为王暂以对应端攻防数据的独立深复制作为底稿，四份配置互不影响；尚不代表胜者专属适配完成。
- 已有用户升级后自动补入缺失的天际港配置，保留原有地图及已编辑的天际港数据。
- 左侧栏改用不挤占内容宽度的浮动滚动条；空闲时自动隐藏，滚动、悬停或拖动时显示，保留鼠标与触控操作。

## 0.1.6-beta.1 更新内容

`0.1.6-beta.1` 为历史预发布测试版。

- 正式地图与模式配置器新增 WASD 连续平移，按住 Shift 可快速移动；补全 Shift＋滚轮旋转地图的快捷键说明。
- 路线新增同级快捷入口：行动指令、线条样式、创建分支和删除。创建分支时高亮可选节点，常用操作更容易找到。
- PC 端载具、建筑和队伍兵棋新增清晰的队名选择按钮，可直接切换小队，不再依靠逐次循环。
- 兵棋换队或路线起点改绑其他队伍时，绑定路线及全部下级分支同步更新队伍与线条颜色，纳入同一次撤销；保留路线形状、执行成员和自定义名称。
- 换队菜单自动避让屏幕边缘，路线快捷入口随地图平移、缩放和旋转跟随；保留 Android 的触控尺寸、操作环及面板拖动行为。

## 0.1.5 更新内容

- 更新摩格旧城区地图数据：固化三个阶段的据点、占领区、防线、攻守活动区、复活点、地图道具及部署载具；S2 攻守双方各可部署 1 辆 FSV 轮式突击炮。
- 同步到 PC／移动端游戏数据的攻防与胜者为王模式，四份配置独立存储；已有用户升级后自动应用此次地图修订。

## 0.1.4 更新内容

- 新增“摩格旧城区”地图，接入腾讯官方底图与 PC、移动端攻防数据，包括三个阶段的据点、占领区、攻守活动区、复活点、地图道具、阶段载具和部署载具；两端数据独立存储，模式配置器也可继续编辑。
- 修复正式版顶部地图选择器维护独立旧列表的问题。地图菜单、战术数据初始化和模式配置器现在统一读取公共地图配置，后续新增地图不会再遗漏入口。
- 修复模式配置器导入、导出数据时模式、地图和游戏数据端可能对应错误的问题。正式数据默认按“当前模式＋当前地图＋当前数据端”导出；导入后自动切换到文件对应内容，并保留分阶段地图道具。
- 加强模式数据导入校验，检查载具与复活点、据点与占领区、刷新规则与刷新位置之间的关联，无法唯一匹配时给出具体错误，减少无提示导入失败或数据串图。
- 建筑兵棋新增“密集阵”，复用官方地图道具图标，支持阵营、队伍、拖动、旋转、路线、枪线、存档和战术导出。
- 更新启动致谢弹窗，感谢 [aeuicey](https://github.com/aeuicey) 的社区贡献，以及 [TJU丶宇生](https://space.bilibili.com/3546918758124069?spm_id_from=333.337.0.0) 对地图适配工作的贡献。

## 0.1.3 更新内容

- 重构文本框编辑交互：支持直接在地图上编辑、换行保存，并改进确认、取消、选中框和边缘定位行为。
- 优化 Android 文本框触控优先级与启动流程，减少误触、重复编辑器和启动黑屏问题。
- 更新烬区胜者为王移动端数据：S2“办公区”部署载具调整为步战车，A 点 100 兵力刷新载具调整为主战坦克。
- 修复同一载具因名称不一致而无法在模式配置器中取消的问题，载具改为通过稳定标识关联。
- 修复阶段切换时同名据点状态可能被后续阶段覆盖的问题。
- 继续完善按阶段与回合独立保存的干员名单和战术部署行为。

## 0.1.1 更新内容

- 完成 PC 游戏数据与移动端游戏数据的静态隔离。11 张攻防地图的阶段、据点、区域、复活点、地图道具和部署载具均使用各自数据对象；即使两端当前内容相同，修改 PC 配置也不会再连带改变手游数据。
- 修复移动端攻防模式部署载具缺失。烬区继续使用独立手游官方数据，其余 10 张地图固化独立移动端部署快照。
- 更新“攀升·胜者为王”载具刷新数据：A 点抢滩登陆新增 8 条冲锋舟及对应刷新位置、规则；旧版本地模式配置升级后会按 UID 自动补齐。
- 更新“堑壕战·胜者为王”区域数据，修正 A 点占领区以及 S1 至 S5 的防线和攻守活动区范围；旧版本地配置会按稳定 UID 自动迁移对应官方区域。
- 完善模式配置器数据交换：导入时可自动识别完整编辑配置备份与正式模式数据，单图正式数据会合并到对应模式；攻防数据按当前 PC/移动端分别导入，不再误覆盖另一数据端。
- 模式配置器的正式数据导出改为“当前模式 × 当前地图 × 当前游戏数据端”，便于单独交换和核对一张地图；完整项目配置仍可通过“备份编辑配置”保存。
- 统一正式版、模式配置器和胜者为王数据中的复活点身份，为复活点建立稳定唯一 ID；部署载具改为按复活点 ID 关联，不再依赖容易变化的显示名称和数组序号。旧配置会自动迁移并补齐可识别的官方载具。
- 战术部署改为按“游戏数据端 × 游戏模式 × 地图”完全隔离，阶段进度、回合部署、撤回/恢复和战术方案不会再在 PC/手游数据或攻防/胜者/自定义模式之间串用。
- 正式编辑会实时同步当前阶段与回合的数据桶，导出时会合并最新画面状态，不再需要先切换阶段才能导出刚完成的部署。原生战术包升级为 v2，并记录所属游戏数据端和模式，同时兼容旧版数据包。
- PC 端地图最小缩放调整为 0.5，并在低于原生瓦片层级时继续复用已有瓦片，避免缩小后出现空白地图。
- 提高 PC 端双击兵棋路线新增途经点的可靠性：即使第一次点击后出现的编辑手柄改变了命中目标，第二次点击仍可识别为同一路线。
- 优化 Android 图形编辑时的触摸归属和双指缩放同步，减少地图、图形与编辑手柄争抢手势造成的跳动或误触。

## 0.1.0 更新内容（上游正式版）

### 胜者为王与刷新载具

- 新增刷新载具功能，并完成除金字塔外全部地图的刷新载具适配。这是本版本的重点更新之一。
- 地图会标出载具刷新位置；详情面板会展示兵力、比赛时间、地图事件等刷新条件及对应载具信息。
- 刷新载具资料参考了哔哩哔哩作者整理的[《目前全网第一份三角洲大战场地图载刷新时间表（仅限胜者为王）》](https://www.bilibili.com/video/BV1DRE86QEqx/)，感谢原作者对相关数据的整理与分享。
- 新增堑壕、临界点和断轨的完整胜者为王适配，其他地图的当前进度见下方表格。
- 临界点的大事件不影响本轮已适配的刷新载具、据点及占领区、攻守活动区等内容。

### 分层兵棋推演

- 新增“阵地支援”，并允许干员在地图上部署和标注技能。
- 兵棋推演现可覆盖阵营指挥、步兵或载具指挥、小队长等不同指挥层级：既能规划全局阶段和支援资源，也能细化到小队路线、技能和火力方向。
- PC 端重构兵棋悬浮操作按钮，改善操作入口的辨识度和可用性。
- 兵棋路线新增曲线支持。
- 单兵、载具和建筑兵棋新增枪线，可通过鼠标滚轮调整指向和长度，更清楚地表达进攻、防守及警戒方向。

### 阶段与回合

- 战术部署改为按“阶段 / 回合”独立存储。同一阶段可以建立多个回合，用于保留不同战术方案，无需先删除原有部署。
- 支持复制回合，在现有方案基础上继续调整，减少重复绘制成本。
- 切换阶段后只显示当前阶段的战术部署，其他阶段数据继续保留；返回原阶段即可恢复查看。

### 部署备注

- 新增 Markdown 部署备注，可为当前战术方案补充行动说明、人员分工和注意事项。
- 支持富文本复制与导出，方便将内容转移到飞书等支持 Markdown 或富文本的协作平台。

### 导出、导入与分享

- 导出功能已适配阶段、回合、阵地支援、干员技能和部署备注等新增内容。
- 提供三种战术板导出模式：
  1. **当前阶段回合**：仅导出当前正在编辑的阶段与回合。
  2. **全部阶段**：包含全部阶段数据，但查看时一次只展示某个阶段的战术部署。
  3. **总览**：在整张地图上汇总展示所有阶段的部署，用于全局战术审阅。
- 新增项目原生数据包的导出与导入，使用本项目的用户可以直接传递并继续编辑战术方案。
- 导出功能新增移动端支持，感谢社区协作者 [@aeuicey](https://github.com/aeuicey) 提交相关支持。

### 地图指南针

- 新增地图旋转指南针，地图上的绘制内容和其他元素会随地图视角同步旋转。
- 支持输入具体旋转角度，也可以点击指南针左右两侧的旋转按钮，每次向左或向右旋转 15°。
- 点击 `N` 按钮可快速重置为正北方向；拖动指南针内部区域则可无级调整旋转角度。

### Android 与交互优化

- Android 端重构触控优先级并增加绘图锁，尽可能降低绘制、拖动、缩放和地图操作之间的误触。
- 感谢社区协作者 [@aeuicey](https://github.com/aeuicey) 对移动端触控与绘图交互提交的支持。

## 胜者为王适配进度

项目已固化 11 张地图的胜者为王基础数据（摩格旧城区暂无胜者为王数据），当前细节适配进度如下。新接入的天际港暂使用对应 PC／手游攻防数据的独立深复制，不代表胜者专属适配完成。

| 地图 | 部署载具 | 刷新载具 | 区域适配 |
| --- | --- | --- | --- |
| 攀升 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 |
| 临界点 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 |
| 断层 | 攻：AB 完成，C 无<br>防：AB 完成，C 无 | 攻：完成<br>防：完成 | 攻：未标注<br>防：未标注 |
| 断轨 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 |
| 斗兽场 | 攻：AD 完成，B 中复活点，C 无<br>防：AB 完成 | 攻：完成<br>防：完成 | 攻：大事件<br>防：大事件 |
| 风暴眼 | 攻：E 复活点 1 适配缺失<br>防：完成 | 攻：完成<br>防：完成 | 攻：未标注<br>防：未标注（待确认） |
| 烬区 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 | 攻：修改<br>防：修改 |
| 金字塔 | 攻：未标注<br>防：未标注 | 攻：未标注<br>防：未标注 | 攻：未标注<br>防：未标注 |
| 堑壕 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 |
| 运河 | 攻：完成<br>防：ABC 完成，D 无 | 攻：完成<br>防：完成 | 攻：大事件<br>防：大事件 |
| 余震 | 攻：ABCD1 完成，D2 无<br>防：ABD2 完成，CD1 无 | 攻：完成<br>防：完成 | 攻：完成<br>防：完成 |
| 摩格旧城区 | 攻：完成<br>防：完成 | 攻：暂无胜者为王数据<br>防：暂无胜者为王数据 | 攻：完成<br>防：完成 |
| 天际港 | 暂用对应端攻防底稿 | 暂无胜者专属规则 | 暂用对应端攻防底稿 |

说明：“完成”表示当前进度表中的对应项目已经核对；“未标注”表示原进度表为空，不直接等同于未适配；“大事件”和“修改”表示仍有专项内容需要处理。临界点涉及的大事件不影响刷新载具、据点及占领区、攻守活动区等当前适配内容，因此计为完整适配。

## 0.0.2-indoor 更新摘要（本分支开发版）

### Android 端

- 新增局域网地图协作（Android 独占，主机一键开服，访客浏览器直达战术面板）：演示模式（只读跟随）与战术协作模式（双向同步）。
- 演示模式全权限锁定、横幅可关闭为状态光条、主机实时切换模式并广播、同步视角（访客平滑跟随主机地图视角，含地图旋转角）。
- 移动端访客自动切换触控操作逻辑并提示，竖屏访问给出横屏建议。
- 新增开屏视频（Android 独占，支持自定义 mp4 与可跳过设置，默认视频内置）。
- 新增高阶菜单（地图协作、开屏视频入口）。
- 应用版本号修正为 0.0.2-indoor（安装信息可见，可覆盖升级）；`versionCode` 提升至 **21**，高于上游 `v0.2.1-beta.2` 的 `versionCode 20`，从上游正式版可直接覆盖安装。
<img width="100%" alt="c9e1235062635d6841ad8515d58ae741" src="https://github.com/user-attachments/assets/22b81a8c-efcb-44bd-a204-7fcd4b9309fb" />
<img width="100%" alt="Screenshot_20260819_040516" src="https://github.com/user-attachments/assets/6682a3ad-65ba-4b04-9b0e-fbce43c25e9e" />

### Web 端

- 新增分享模式（Web 独占）：生成随机后缀分享链接（一键复制），主机/访客昵称与人数统计、战术命名、实时同步、访客只读、主机离线即刻过期（访客即时收到失效通知）。
- 网页端自动识别移动端访问，自动切换触控操作逻辑并提示。
- 分享需部署内置中继服务器（`npm run share:server` 或 Docker，见下文 Docker 部署）；GitHub Pages 上分享按钮置灰。
- 修复 GitHub Pages 上本地底图整张空白：攀升、临界点、风暴眼、烬区、堑壕战五张地图自 v0.2.0 起改用仓库内置瓦片，其绝对路径在 `/<仓库名>/` 部署下全部 404（腾讯 CDN 底图不受影响）。自 v0.2.1-beta.1 起由上游统一的 `publicPath()` 机制根治，详见[Pages 子路径与运行时资产](#pages-子路径与运行时资产)。
<img width="1151" height="806" alt="image" src="https://github.com/user-attachments/assets/8c5108a1-e7d3-4c90-9244-3850588ccc6f" />

### 通用

- 新增绘图组件锁定：锁定后防移动/编辑/擦除，套索圈选含锁定图形时整组保护并提示。
- 支持鼠标中键拖动地图；修复选中框按钮缩放漂移、套索框缩放漂移、锁定图标尺寸不一致等问题。

<details>
<summary>0.0.1 更新摘要（点击展开）</summary>

- 完善地图图层、据点、防线和战术板导出。
- 扩展单兵、载具、建筑兵棋及行动指令功能。
- 增强防线、曲线、箭头和手绘路径编辑。
- 优化地图编辑器、快捷键和模式数据导入导出。
- 新增 PC/手游游戏地图数据切换。
- 新增 Android 横屏版本及触控适配。
- 修复箭头、输入、图层交互和拖动性能问题。

</details>

## 平台说明

### Web 与 Windows

支持鼠标、右键、滚轮和键盘快捷键，适合完整战术编辑和地图配置。

### Android

Android 版本固定横屏运行，支持沉浸式全屏、挖孔屏和圆角屏。兵棋、路线和绘制工具均已针对触控操作调整。

Android 应用界面保持中文，发布 APK 统一使用英文文件名：

```text
apps/2d/release/deltaforce-tactical-map-0.0.2-indoor-android-debug.apk
```

### 游戏数据

工具栏中的“游戏数据：PC端 / 移动端”表示《三角洲行动》游戏本身的地图数据版本，不表示当前应用运行在哪个平台。

Windows 和 Android 应用都可以自由查看 PC 游戏数据或手游数据。

## 快捷键

| 快捷键 | 功能 |
| --- | --- |
| `W` / `A` / `S` / `D` | 向上 / 左 / 下 / 右平移地图，按住可连续移动 |
| `Shift+W` / `A` / `S` / `D` | 按住 Shift 配合 WASD，快速平移地图 |
| `Shift+滚轮` | 按住 Shift 配合鼠标滚轮旋转地图（正式地图） |
| `Ctrl+C` / `Ctrl+V` | 复制 / 粘贴 |
| `Ctrl+Z` / `Ctrl+Y` | 撤回 / 恢复 |
| `Ctrl+单击` | 增减选择 |
| `Shift+单击` | 列表连续选择 |
| `Backspace` | 删除选中内容 |

## 本地运行

环境要求：**Node.js 24+**（工作区 `engines` 约束）、npm 10+。

自 v0.2.1-beta.1 起仓库为 monorepo：根目录只放工作区脚本，依赖装在各应用目录下，命令统一为 `npm run <任务>:2d`。

```bash
npm --prefix apps/2d install
npm run dev:2d
```

浏览器访问 `http://127.0.0.1:5173`。Windows 用户也可以双击仓库根目录的 `启动2D.cmd`。

Windows 桌面端开发模式（**Tauri + WebView2**，v0.2.1-beta.1 起取代 Electron，需要 Rust 工具链）：

```bash
npm run desktop:2d
```

构建 Windows x64 安装包（NSIS，自动下载 WebView2 引导程序）：

```bash
npm run build:win:2d
```

Windows 发布安装包使用英文文件名：

```text
apps/2d/release/deltaforce-tactical-map-0.0.2-indoor-webview2-setup.exe
```

### Android 构建

Android 版本固定横屏运行，支持沉浸式全屏、挖孔屏和圆角屏。兵棋、路线和绘制工具均已针对触控操作调整。

Android 应用界面保持中文，发布 APK 使用英文文件名：

```text
apps/2d/release/deltaforce-tactical-map-0.0.2-indoor-android-debug.apk
```

Android 构建需要 Java 21、Android Studio 和 Android SDK 36：

```powershell
npm run android:2d
cd apps/2d/android
.\gradlew.bat assembleDebug
```

使用 Android Studio 打开工程：

```bash
npm --prefix apps/2d run android:open
```

## 在线 Demo 与自动发布

main 分支每次有新提交，GitHub Actions 自动完成三路构建，运行状态见页首徽章：

| 工作流 | 产物 | 说明 |
| --- | --- | --- |
| `pages.yml`（上游） | GitHub Pages 在线 Demo | 由 `configure-pages` 自动推导子路径，无需硬编码仓库名 |
| `deploy.yml`（本分支） | Windows 安装包 + Android APK | 两端产物合并为**同一个 Release**：tag `v0.0.2-indoor`，附 `updates.json` 供应用内更新 |
| `docker.yml`（本分支） | Docker 镜像 | 推送到 ghcr.io，保留 `latest`、版本号与 `sha-<commit>` 标签 |

**一个版本一个 Release**：应用内更新以版本号比较为准，若每次构建都发新 tag 会导致同版本反复提示更新。因此 CI 按 `v<版本号>` 发布并覆盖同名 Release，同时用真实产物的大小与 SHA-256 刷新 `updates.json`。

### 三个版本的区别

| 版本 | 获取方式 | 说明 |
| --- | --- | --- |
| **纯静态版**（GitHub Pages / Windows 桌面端） | 浏览器访问 <https://aeuicey.github.io/DeltaForce-TacticalPanel/>；或 Releases 下载 `v0.0.2-indoor` 的 `deltaforce-tactical-map-*-webview2-setup.exe` | 同一份构建产物：打开即用、无需服务器。桌面端为 Tauri + WebView2 壳，支持离线使用与本地数据保存。**不含**分享模式（无中继服务器） |
| **网页版**（完整功能，需服务器） | `npm run share:server` 本地启动，或 Docker 一键部署（见下文） | 在纯静态版基础上多出**分享模式**（随机链接、访客昵称统计、实时同步、过期失效），功能最完整 |
| **手机版**（Android APK） | Releases 下载 `v0.0.2-indoor` 的 `*-android-debug.apk` | 固定横屏触控优化，独占**局域网协作**（演示/协作双模式、含地图旋转角的同步视角）与**开屏视频** |

> 三个版本共享同一套代码与战术数据格式，战术方案可互通导出。

### Pages 子路径与运行时资产

GitHub Pages 把站点部署在 `/<仓库名>/` 子路径下，而运行时大量资源是以**绝对路径字符串**引用的（`/icons/…`、`/nav_title.png`、`/maps/…`）。Vite 的 `base` 只重写打包资产与 HTML，不会触碰这些字符串字面量。

自 v0.2.1-beta.1 起由上游机制统一承担，本分支此前在构建后做字符串替换的 `scripts/fix-pages-paths.cjs` **已退役删除**：

```bash
DELTAFORCE_PAGES_BASE=/<仓库名> npm run build:pages
```

| 环节 | 作用 |
| --- | --- |
| `apps/2d/vite.config.ts` 的 `pagesOptions()` | 读取 `DELTAFORCE_PAGES_BASE`，设置 Vite `base`，并把同值编译期注入常量 `__DELTAFORCE_SITE_BASE__` |
| `packages/ui/src/public-path.ts` 的 `publicPath(url)` | 在**浏览器边界**给绝对路径补前缀；`/` 开头以外的 URL（腾讯 CDN、`data:`、`blob:`）与已带前缀的路径原样返回，天然幂等 |
| `apps/2d/scripts/prepare-pages-assets.cjs` | `pages` 模式关闭 `copyPublicDir`，只把真正用到的运行时资产复制进 `apps/2d/dist-pages`，缺失即报错 |

不改写的路径：`/Game/…`（虚幻引擎资源路径，非 HTTP 请求）、`/api/…`（分享中继接口，由运行时服务器提供）、`public/maps/…`（仓库相对路径，仅离线测试脚本读取）。

`/maps/` 的 JS 侧常量与 `dist-pages/maps/*-surfaces-v*/manifest.json` 内的 `tileUrl` 保持一致即可：`apps/2d/src/utils/mapSurfaceHeights.ts` 会逐字比较两者，而 `publicPath()` 只在 `fetch` 时补前缀、不改数据本身，因此不会触发「高度索引格式不匹配」。

**本分支需要额外登记的资产**：`pages` 模式不整体复制 `public/`，本分支独占的 `favicon.png`（三角洲图标，上游默认是紫色闪电 SVG）与 `video/intro.mp4`（开屏视频默认素材）已加入白名单，漏登记会静默 404。

回归测试：`node apps/2d/scripts/test-pages-assets.cjs`（校验 `publicPath` 的重基与幂等、运行时资产清单完整、缺失资产报错，并断言上述两个本分支资产在册）。

### 应用内更新

v0.2.1-beta.2 起支持在应用内检查并下载新版本（Windows / Android），带 SHA-256 完整性校验、下载进度与「跳过此版本」。

**本分支已把更新源改指本仓库**（`apps/2d/src/utils/appUpdates.ts`）：

| 项 | 值 |
| --- | --- |
| 仓库 | `aeuicey/DeltaForce-TacticalPanel` |
| 更新清单 | <https://aeuicey.github.io/DeltaForce-TacticalPanel/updates.json> |
| 兜底来源 | 本仓库 GitHub Releases API |

上游原版指向 `Deng0430/delta-force-tactical-map`，若不改，本分支用户会被提示安装**上游**安装包，覆盖后丢失全部分支独占功能。

清单由 CI 从真实产物生成，不手写校验值：

```bash
node scripts/prepare-update-manifest.cjs --version <版本号> \
  --desktop <...-webview2-setup.exe> --android <...-android-debug.apk>
```

安装包文件名必须匹配客户端白名单（Windows 只认 `*-webview2-setup.exe`；Android 认 `*-android-release.apk` / `*-android-debug.apk` 等），否则客户端会拒收。

## Docker 部署

本仓库通过 GitHub Actions 在每次提交后自动构建 Docker 镜像并推送到在线镜像仓库 **GHCR**（GitHub Container Registry），无需自己构建。

### 在线镜像仓库一键部署（推荐）

远程计算机只需安装 Docker，**不用克隆仓库、不用装 Node**，一行命令完成部署：

```bash
curl -fsSL https://raw.githubusercontent.com/aeuicey/DeltaForce-TacticalPanel/main/Docker/deploy.sh | bash
# 完成后访问 http://<远程机器IP>:8080/
```

脚本会自动拉取最新镜像、清理旧容器并以 `8080 → 8781` 端口启动服务（含分享模式中继）。自定义端口：

```bash
curl -fsSL https://raw.githubusercontent.com/aeuicey/DeltaForce-TacticalPanel/main/Docker/deploy.sh | PORT=9000 bash
```

也可以不用脚本，直接一条 `docker run`：

```bash
docker run -d --name deltaforce-tactical-map --restart unless-stopped \
  -p 8080:8781 ghcr.io/aeuicey/deltaforce-tacticalpanel:latest
```

**可用镜像标签**（`ghcr.io/aeuicey/deltaforce-tacticalpanel`）：

| 标签 | 说明 |
| --- | --- |
| `latest` | 最新构建（默认） |
| `0.0.2-indoor` | 版本号标签（随版本更新） |
| `sha-<commit>` | 指定某次提交的构建 |

**更新到最新版**：重新运行一键部署脚本即可（自动拉新镜像并替换容器）。

### 手动构建

```bash
# 项目根目录构建镜像
docker build -f Docker/Dockerfile -t deltaforce-tactical-map:0.0.2-indoor .

# 运行（端口按需修改）
docker run -d -p 8080:8781 --name deltaforce-tactical-map deltaforce-tactical-map:0.0.2-indoor
# 访问 http://localhost:8080/
```

也可以进入 `Docker/` 目录使用 `docker compose up -d --build`。镜像为多阶段构建（Node 构建 + Node 中继服务器托管），静态站点与分享模式 API（`/api/share`，端口 8781）一体提供。详细说明见 [Docker/README.md](./Docker/README.md)。

## 项目结构

```mermaid
mindmap
  root((三角洲战术地图))
    应用入口
      Web 浏览器
      Tauri Windows 桌面端
      Capacitor Android 横屏端
    apps 应用
      2d 战术面板 本分支发布对象
        src/components 地图与编辑器组件
          LayerManager 绘制/套索/锁定核心
          MapView 地图容器
          WargamePanel 兵棋面板
        src/config 地图与游戏数据
        src/platform 平台适配层
        src/styles/fork-features.css 分支独占样式
      3d 立体战场 上游预览版
    packages 共享包
      core 战术存储/历史/回合/契约
      ui Toolbar/LeftPanel/DrawBar 与公共样式
      game-data 游戏数据
    数据链路
      瓦片与图标 五图内置本地瓦片 其余直链腾讯 CDN
      据点/阶段数据 离线提取编译进包
      用户编辑状态 localStorage 持久化
    构建与发布
      Vite Web 构建
      Tauri NSIS Windows 安装包
      Gradle Android APK
      Docker 自托管镜像
    CI/CD
      GitHub Actions
        pages.yml 自动部署 Demo
        deploy.yml APK 与 Windows 合发 Release
        docker.yml 推送 ghcr 镜像
```

## 常用命令

根目录为 monorepo 工作区，命令统一带 `:2d` 后缀指向战术面板应用。

| 命令 | 用途 |
| --- | --- |
| `npm --prefix apps/2d install` | 安装战术面板依赖 |
| `npm run dev:2d` | 启动 Web 开发服务器 |
| `npm run build:2d` | 构建 Web 版本 |
| `npm run build:pages` | 构建 Pages 子路径版本（含运行时资产筛选） |
| `npm run preview:pages` | 预览 Pages 构建 |
| `npm run share:server` | 启动分享模式中继服务器（本分支独占） |
| `npm run desktop:2d` | 启动 Tauri 桌面开发版 |
| `npm run build:win:2d` | 构建 Windows NSIS 安装包 |
| `npm run android:2d` | 构建并同步 Android 工程 |
| `npm --prefix apps/2d run android:open` | 使用 Android Studio 打开工程 |
| `npm run test:shared` | 共享包与分支不变量回归 |
| `npm run test:2d` | 战术面板全部回归脚本 |
| `npm run resources:check` | 校验运行时资产完整性 |

### 数据存储

- Web 数据保存在浏览器本地存储中。
- Windows 桌面版数据保存在 Tauri / WebView2 应用数据目录中。
- 卸载程序默认保留用户数据，重新安装后可以继续使用已有方案。

## 社区衍生版本

感谢 [@aeuicey](https://github.com/aeuicey) 基于上游项目开发联网协作版本（即本仓库）：

- 项目地址：[aeuicey/DeltaForce-TacticalPanel](https://github.com/aeuicey/DeltaForce-TacticalPanel)
- 开发方向：多人联网协作与在线战术编辑。
- 当前状态：测试中。

## 技术栈

React、TypeScript、Vite、Leaflet、Tauri（Rust + WebView2）、Capacitor Android。

## 版权与声明

本项目原创源代码采用 [MIT License](./LICENSE) 发布。

项目中的游戏名称、地图瓦片、干员图像、载具图标及其他第三方素材不属于 MIT 授权范围，相关权利归各自权利方所有。本项目不代表或冒充官方产品。
