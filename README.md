<div align="center">
  <img src="./apps/2d/build/logo.png" width="180" alt="三角洲战术地图 Logo" />
  <h1>三角洲战术地图 · 战术协作版</h1>
  <p>面向《三角洲行动》全面战场的地图标注、兵棋推演与战术方案编辑工具。</p>
  <p>
    <a href="https://github.com/aeuicey/DeltaForce-TacticalPanel/actions/workflows/deploy.yml"><img src="https://github.com/aeuicey/DeltaForce-TacticalPanel/actions/workflows/deploy.yml/badge.svg" alt="Deploy Status" /></a>
    <a href="https://aeuicey.github.io/DeltaForce-TacticalPanel/"><img src="https://img.shields.io/badge/Demo-GitHub%20Pages-01ff84" alt="GitHub Pages Demo" /></a>
    <a href="https://github.com/aeuicey/DeltaForce-TacticalPanel/releases"><img src="https://img.shields.io/badge/Android-APK%20Release-blue" alt="APK Release" /></a>
    <a href="https://github.com/aeuicey/DeltaForce-TacticalPanel/pkgs/container/DeltaForce-TacticalPanel"><img src="https://img.shields.io/badge/Docker-ghcr.io%2Faeuicey%2Fdeltaforce--tacticalpanel-2496ED?logo=docker&logoColor=white" alt="GitHub Package" /></a>
  </p>
</div>

> 本项目是非官方社区工具，与腾讯、琳琅天上及《三角洲行动》官方无隶属或合作关系。

本仓库是上游 [Deng0430/delta-force](https://github.com/Deng0430/delta-force) 的**开发分支**，在完整保留上游功能的基础上，增加**多人实时协作**能力：网页分享、Android 局域网开服、演示只读跟随。

地图信息、阶段据点、兵棋部署、行动路线与战术标注集中在一个工作台，适用于战前规划、队伍分工、战术复盘和自定义模式配置。正式版**不依赖后端服务**，编辑状态与战术方案默认保存在本地；分享与局域网协作需配合内置中继服务器或 Android 主机。

当前版本 **`0.0.2-indoor`** ＝ 上游 `v0.2.1-beta.2` 全部内容 ＋ 本分支独占功能。版本号独立演进，不表示落后于上游（[对应关系](./docs/上游同步与合并记录.md#版本号关系)）。

<img width="100%" alt="image" src="https://github.com/user-attachments/assets/abe3b32c-22c8-4570-b589-a0ac2649edb5" />

## 立即使用

| 方式 | 入口 | 协作能力 |
| --- | --- | --- |
| **在线试用** | <https://aeuicey.github.io/DeltaForce-TacticalPanel/> | 打开即用，无需安装（分享按钮置灰） |
| **Windows 桌面端** | [Releases](https://github.com/aeuicey/DeltaForce-TacticalPanel/releases) 下载 `*-webview2-setup.exe` | 离线可用，Tauri + WebView2 |
| **Android 横屏端** | [Releases](https://github.com/aeuicey/DeltaForce-TacticalPanel/releases) 下载 `*-android-debug.apk` | **局域网协作 + 开屏视频** |
| **自建完整版** | `docker run -d -p 8080:8781 ghcr.io/aeuicey/deltaforce-tacticalpanel:latest` | **网页分享模式**（含中继服务器） |

一行命令部署到远程机器（无需克隆仓库、无需装 Node）：

```bash
curl -fsSL https://raw.githubusercontent.com/aeuicey/DeltaForce-TacticalPanel/main/Docker/deploy.sh | bash
# 完成后访问 http://<远程机器IP>:8080/
```

> 三个版本共享同一套代码与战术数据格式，战术方案可互通导出。详见[部署与发布](./docs/部署与发布.md#三个版本的区别)。

## 本分支特色功能

以下能力为本仓库独占，上游正式版不含。

### 网页分享模式（Web 独占）

生成随机后缀分享链接，一键复制发给队友，浏览器打开即可实时同步战术板。

- 主机 / 访客昵称与在线人数统计，战术方案可命名。
- **访客只读**：所有绘制、拖动、旋转、删除、撤销路径统一受只读闸门保护，访客不会误改主机方案。
- 主机离线即刻过期，访客即时收到失效通知。
- 自动识别移动端访问并切换触控操作逻辑。
- 需配合中继服务器（`npm run share:server` 或 Docker）；纯静态的 GitHub Pages 上分享按钮置灰。

<img width="1151" height="806" alt="网页分享模式" src="https://github.com/user-attachments/assets/8c5108a1-e7d3-4c90-9244-3850588ccc6f" />

### Android 局域网协作（Android 独占）

主机一键开服，同一局域网内的队友用浏览器直达战术面板，无需公网服务器。

- **演示模式**：访客只读跟随，全权限锁定；横幅可收起为状态光条，不遮挡地图。
- **战术协作模式**：双向同步，多人共同编辑。
- **同步视角**：访客平滑跟随主机地图视角，**含地图旋转角**。
- 主机可实时切换模式并广播；移动端访客自动切换触控逻辑，竖屏访问给出横屏建议。

### 开屏视频（Android 独占）

启动播放战术开场视频，支持自定义 mp4 与可跳过设置，默认素材内置。

### 绘图组件锁定

锁定后防移动 / 编辑 / 擦除；套索圈选含锁定图形时**整组保护**并提示，避免批量操作误伤已定稿的标注。

### 其他改进

- 启动弹窗标题旁显示**版本徽章**：开发分支为金色 `DEV`，上游测试版为绿色 `BETA`，正式版自动隐藏；文案随 `package.json` 版本号派生，不会写死。
- 高阶菜单集中管理地图协作、开屏视频与快捷键说明入口。
- 支持鼠标中键拖动地图；修复选中框按钮缩放漂移、套索框缩放漂移、锁定图标尺寸不一致。
- 应用内更新源**已改指本仓库**，不会误装上游包而丢失上述独占功能（[说明](./docs/部署与发布.md#应用内更新)）。
- Android `versionCode` 保持高于上游，可从上游正式版直接覆盖安装。

## 最新更新

**已合并上游 `v0.2.1-beta.2`（2026-11-30 核对）**，上游全部改进均已并入：

- **应用内下载更新**：Windows / Android 启动后自动检查新版本，可在应用内直接下载安装，带 SHA-256 校验、进度显示与「跳过此版本」。
- **Windows 桌面端改用 Tauri + WebView2**：取代 Electron，安装包体积大幅缩小。
- **地图编辑器改为应用内嵌**：不再弹出独立窗口，编辑完成后回到原视角。
- **工作区改为 monorepo**：`apps/2d`（本分支发布对象）、`apps/3d`（上游三维预览）、`packages/*`（共享核心与 UI）。
- 兵棋拖拽跟手修复、室内图层更新、阵地支援参数修订。
- 上一版 `v0.2.0` 并入米制测距（水平 / 空间距离与高差）、步兵部署候选区、当前画面 PNG 导出与六图地表高度模型。

完整版本历史见[更新日志](./docs/更新日志.md)；本次合并的冲突消解见[上游同步与合并记录](./docs/上游同步与合并记录.md#合并记录v020--v021-beta22026-11-30-同步)。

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

## 文档

| 文档 | 内容 |
| --- | --- |
| [使用指南](./docs/使用指南.md) | 平台差异、游戏数据端含义、完整快捷键表 |
| [更新日志](./docs/更新日志.md) | 本分支与历次上游版本的完整更新说明 |
| [游戏数据适配进度](./docs/游戏数据适配进度.md) | 胜者为王逐图适配核对表 |
| [开发与构建](./docs/开发与构建.md) | 本地运行、Windows / Android 构建、项目结构、常用命令 |
| [部署与发布](./docs/部署与发布.md) | CI 产物、版本区别、Pages 子路径、应用内更新、Docker 自托管 |
| [上游同步与合并记录](./docs/上游同步与合并记录.md) | 同步关系、版本号对应、历次合并冲突消解 |

快速上手：`npm --prefix apps/2d install && npm run dev:2d`（需 **Node.js 24+**），详见[开发与构建](./docs/开发与构建.md)。

## 版权与声明

本项目原创源代码采用 [MIT License](./LICENSE) 发布。

项目中的游戏名称、地图瓦片、干员图像、载具图标及其他第三方素材不属于 MIT 授权范围，相关权利归各自权利方所有。本项目不代表或冒充官方产品。
