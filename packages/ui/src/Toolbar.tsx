import { useEffect, useMemo, useState, type ReactNode } from 'react'
import type { GameDataPlatform, Side } from '../../core/src/contracts'
import DrawBar, { type DrawBarProps } from './DrawBar'
import { Checkbox, IconCollab, IconFullscreen, IconShare, IconVideo } from './icons'
import ShortcutHelp from './ShortcutHelp'
import ToolbarSelect, { type ToolbarSelectOption } from './ToolbarSelect'
import { FactionViewControl, WorkspaceLogo } from './WorkspaceToolbarControls'

type ToolbarMenu = 'map' | 'mode' | 'device' | 'advanced'

const DEVICE_OPTIONS: ToolbarSelectOption[] = [
  { value: 'pc', label: 'PC端' },
  { value: 'mobile', label: '移动端' },
]

interface ToolbarProps extends DrawBarProps {
  maps: readonly { id: string; name: string }[]
  mapId: string
  onMapId: (id: string) => void
  gameDataPlatform: GameDataPlatform
  onGameDataPlatform: (platform: GameDataPlatform) => void
  gameModeName: string
  gameModeOptions: { id: string; name: string }[]
  onGameMode: (id: string) => void
  onOpenModeEditor: () => void
  view: Side
  onView: (v: Side) => void
  onFullscreen: () => void
  /** Map-view controls supplied by the host, before the drawing buttons. */
  children?: ReactNode
  /** 打开战术板弹窗（导出 HTML / 方案管理） */
  onOpenTactical: () => void
  /** 打开安卓手势说明（高阶菜单「快捷键说明」） */
  onOpenGestureHelp?: () => void
  /** 分享会话角色（主机绿光 / 访客黄光，分享按钮外围慢闪提示） */
  shareState?: 'host' | 'guest' | null
  /** 打开网页端分享弹窗（仅 Web 且非局域网访客时渲染按钮） */
  onOpenShare?: () => void
  /** 分享主机运行中（按钮高亮态） */
  shareRunning?: boolean
  /** 分享中继服务器可用（false 时按钮置灰并提示部署） */
  shareAvailable?: boolean
  /** 打开局域网协作弹窗（仅 Android 主机端渲染按钮） */
  onOpenLanCollab?: () => void
  /** 局域网协作服务器运行中（按钮高亮态） */
  lanCollabRunning?: boolean
  /** 开屏视频「可跳过」开关（仅 Android 渲染入口） */
  splashSkippable?: boolean
  onSplashSkippableChange?: (v: boolean) => void
  /** 选择自定义开屏视频（仅 Android 渲染入口） */
  onPickSplashVideo?: () => void
  /** 恢复默认开屏视频（仅 Android 渲染入口） */
  onResetSplashVideo?: () => void
  /** 演示模式访客只读：禁用绘制/编辑按钮（仅保留查看） */
  readOnly?: boolean
  /**
   * 宿主运行平台（由应用层注入，共享 UI 不直接依赖 platform 适配器）：
   * web 独占网页分享入口，android 独占高阶菜单（地图协作 / 开屏视频 / 快捷键说明）。
   */
  platformKind?: 'web' | 'desktop' | 'android'
  cinematicModeSwitch?: boolean
  cinematicInitiallyCollapsed?: boolean
}

/**
 * 顶部工具栏（官网风格）：
 * 左上角官网图标 → 地图选择栏 → 绘制工具（内嵌） → 模式切换区。
 */
export default function Toolbar({
  maps,
  mapId,
  onMapId,
  gameDataPlatform,
  onGameDataPlatform,
  gameModeName,
  gameModeOptions,
  onGameMode,
  onOpenModeEditor,
  view,
  onView,
  tool,
  onTool,
  draw,
  onDrawChange,
  dirty,
  canUndo,
  onUndo,
  canRedo,
  onRedo,
  canDeleteSel,
  onDeleteSelected,
  onClearDraw,
  onClearVehicles,
  onClearAll,
  onOpenTactical,
  onOpenShare,
  onOpenGestureHelp,
  shareRunning = false,
  shareAvailable = true,
  shareState = null,
  onOpenLanCollab,
  lanCollabRunning = false,
  splashSkippable = true,
  onSplashSkippableChange,
  onPickSplashVideo,
  onResetSplashVideo,
  readOnly = false,
  platformKind = 'web',
  onFullscreen,
  interaction,
  children,
  cinematicModeSwitch = false,
  cinematicInitiallyCollapsed = false,
}: ToolbarProps) {
  const [openMenu, setOpenMenu] = useState<ToolbarMenu | null>(null)
  // 「开屏视频」三级子菜单展开态（hover 展开、点击切换，兼容触摸）
  const [splashSubOpen, setSplashSubOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(cinematicInitiallyCollapsed)
  const mapOptions = useMemo(() => maps.map((map) => ({ value: map.id, label: map.name })), [maps])
  const currentMap = mapOptions.find((map) => map.value === mapId) ?? mapOptions[0]
  const attackDefenseMode = gameModeOptions.find((mode) => mode.id === 'attack-defense')
  const selectableModeOptions = [
    { value: 'attack-defense', label: attackDefenseMode?.name ?? '攻防模式' },
    ...gameModeOptions
      .filter((mode) => mode.id !== 'attack-defense')
      .map((mode) => ({ value: mode.id, label: mode.name })),
  ]

  useEffect(() => {
    if (!cinematicModeSwitch) return
    const openTimer = window.setTimeout(() => setOpenMenu('mode'), 1100)
    const selectTimer = window.setTimeout(() => {
      onGameMode('winner-takes-all')
      setOpenMenu(null)
    }, 3100)
    const openDataTimer = window.setTimeout(() => {
      document.querySelector<HTMLButtonElement>('.topbar-select.menu-device .map-select-btn')?.click()
    }, 4300)
    const selectDataTimer = window.setTimeout(() => {
      const mobileOption = [...document.querySelectorAll<HTMLButtonElement>('.topbar-select.menu-device .map-select-item')]
        .find((option) => option.textContent?.trim() === '移动端')
      mobileOption?.click()
    }, 5900)
    return () => {
      window.clearTimeout(openTimer)
      window.clearTimeout(selectTimer)
      window.clearTimeout(openDataTimer)
      window.clearTimeout(selectDataTimer)
    }
  }, [cinematicModeSwitch, onGameMode])

  // 三个下拉栏共用一个打开状态，保证同一时间只展开一项。
  useEffect(() => {
    if (!openMenu) return
    const onDocDown = (e: PointerEvent) => {
      const t = e.target as HTMLElement
      if (!t.closest('.topbar-select') && !t.closest('.advanced-menu-wrap')) setOpenMenu(null)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null)
    }
    document.addEventListener('pointerdown', onDocDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onDocDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  // 高阶菜单收起时同步收起「开屏视频」三级子菜单
  useEffect(() => {
    if (openMenu !== 'advanced') setSplashSubOpen(false)
  }, [openMenu])

  if (collapsed) {
    return (
      <header className="toolbar collapsed">
        <button className="toolbar-expand-btn" type="button" onClick={() => setCollapsed(false)} title="展开顶部栏" aria-label="展开顶部栏">
          <i className="fa-solid fa-chevron-down" aria-hidden="true" />
          <span>展开工具栏</span>
        </button>
      </header>
    )
  }

  return (
    <header className="toolbar">
      {/* 左上角官网图标（与左侧工具栏同宽） */}
      <div className="logo-area">
        <WorkspaceLogo />
      </div>
      <button className="map-editor-entry" type="button" onClick={onOpenModeEditor} data-open-mode-editor
        aria-label="地图编辑器" title="打开地图编辑器">
        <i className="fa-solid fa-map-location-dot" aria-hidden="true" />
        <span className="map-editor-entry-label">地图编辑器</span>
        <span className="map-editor-entry-short" aria-hidden="true">编辑</span>
      </button>

      {/* 地图选择（下拉栏） */}
      <ToolbarSelect
        menu="map"
        label="全面战场"
        value={currentMap?.label ?? '未选择地图'}
        options={mapOptions}
        interaction={interaction}
        openMenu={openMenu}
        onOpenMenu={setOpenMenu}
        onSelect={onMapId}
      />

      {/* 绘制工具（固定于顶部栏） */}
      {children}
      <DrawBar
        interaction={interaction}
        tool={tool}
        onTool={onTool}
        draw={draw}
        onDrawChange={onDrawChange}
        dirty={dirty}
        canUndo={canUndo}
        onUndo={onUndo}
        canRedo={canRedo}
        onRedo={onRedo}
        canDeleteSel={canDeleteSel}
        onDeleteSelected={onDeleteSelected}
        onClearDraw={onClearDraw}
        onClearVehicles={onClearVehicles}
        onClearAll={onClearAll}
        readOnly={readOnly}
      />

      {/* 右侧模式切换区 */}
      <div className="mode-area">
        <ToolbarSelect
          menu="mode"
          label="模式"
          value={gameModeName}
          options={[
            ...selectableModeOptions,
            { value: 'occupation', label: '占领模式', disabled: true },
          ]}
          interaction={interaction}
          openMenu={openMenu}
          onOpenMenu={setOpenMenu}
          onSelect={onGameMode}
          align="right"
        />
        <ToolbarSelect
          menu="device"
          label="游戏数据"
          value={gameDataPlatform === 'mobile' ? '移动端' : 'PC端'}
          options={DEVICE_OPTIONS}
          interaction={interaction}
          openMenu={openMenu}
          onOpenMenu={setOpenMenu}
          onSelect={(value) => onGameDataPlatform(value as GameDataPlatform)}
          align="right"
        />
        <div className="mode-divider" />
        <FactionViewControl view={view} onView={onView} />
        <button className="fullscreen-btn" onClick={onFullscreen} title="全屏 / 退出全屏">
          <IconFullscreen size={16} />
        </button>
        <ShortcutHelp compact />
        <button className="tactical-btn" onClick={onOpenTactical} title="导出战术板 / 保存阶段战术">
          <span className="tactical-label-long">导出</span>
          <span className="tactical-label-short" aria-hidden="true">导</span>
        </button>
        {/* 网页端分享（Web 独占；中继不可用时置灰） */}
        {platformKind === 'web' && onOpenShare ? (
          <button
            className={`tactical-btn share-btn ${shareRunning ? 'running' : ''} ${shareState === 'host' ? 'glow-host' : shareState === 'guest' ? 'glow-guest' : ''}`}
            onClick={onOpenShare}
            disabled={!shareAvailable}
            title={shareAvailable ? '分享：生成链接，访客实时观看（只读）' : '需部署分享中继服务器（见 Docker 部署）'}
          >
            <IconShare size={13} />
            <span className="tactical-label-long">分享</span>
            <span className="tactical-label-short" aria-hidden="true">享</span>
          </button>
        ) : null}
        {/* 高阶菜单（二级目录：地图协作 / 开屏视频 / 快捷键说明，Android 主机端独占） */}
        {platformKind === 'android' && (onOpenLanCollab || onPickSplashVideo || onOpenGestureHelp) ? (
          <div className={`advanced-menu-wrap ${openMenu === 'advanced' ? 'open' : ''}`}>
            <button
              className={`tactical-btn advanced-btn ${lanCollabRunning ? 'running' : ''}`}
              onClick={() => setOpenMenu(openMenu === 'advanced' ? null : 'advanced')}
              aria-haspopup="menu"
              aria-expanded={openMenu === 'advanced'}
              title="高阶菜单"
            >
              <span className="tactical-label-long">高阶菜单</span>
              <span className="tactical-label-short" aria-hidden="true">阶</span>
              <i className="fa-solid fa-chevron-down" aria-hidden="true" />
            </button>
            {openMenu === 'advanced' ? (
              <div className="advanced-menu" role="menu">
                {onOpenLanCollab ? (
                  <button
                    role="menuitem"
                    className={`map-select-item ${lanCollabRunning ? 'active' : ''}`}
                    onClick={() => {
                      onOpenLanCollab()
                      setOpenMenu(null)
                    }}
                  >
                    <IconCollab size={14} />
                    <span>地图协作{lanCollabRunning ? '（运行中）' : ''}</span>
                  </button>
                ) : null}
                {onPickSplashVideo ? (
                  <div
                    className={`advanced-submenu-wrap ${splashSubOpen ? 'open' : ''}`}
                    onMouseEnter={() => setSplashSubOpen(true)}
                    onMouseLeave={() => setSplashSubOpen(false)}
                  >
                    <button
                      role="menuitem"
                      className={`map-select-item ${splashSubOpen ? 'active' : ''}`}
                      aria-haspopup="menu"
                      aria-expanded={splashSubOpen}
                      onClick={() => setSplashSubOpen((v) => !v)}
                    >
                      <IconVideo size={14} />
                      <span>开屏视频</span>
                      <i className="fa-solid fa-chevron-left submenu-caret" aria-hidden="true" />
                    </button>
                    {splashSubOpen ? (
                      <div className="advanced-submenu" role="menu">
                        <button
                          role="menuitem"
                          className="map-select-item"
                          onClick={() => {
                            onPickSplashVideo()
                            setSplashSubOpen(false)
                            setOpenMenu(null)
                          }}
                        >
                          <span>选择视频…</span>
                        </button>
                        <Checkbox
                          className="splash-skip-checkbox"
                          checked={splashSkippable}
                          onChange={(v) => onSplashSkippableChange?.(v)}
                          label="可跳过"
                        />
                        <button
                          role="menuitem"
                          className="map-select-item"
                          onClick={() => {
                            onResetSplashVideo?.()
                            setSplashSubOpen(false)
                            setOpenMenu(null)
                          }}
                        >
                          <span>恢复默认视频</span>
                        </button>
                      </div>
                    ) : null}
                  </div>
                ) : null}
                {onOpenGestureHelp ? (
                  <button
                    role="menuitem"
                    className="map-select-item"
                    onClick={() => {
                      onOpenGestureHelp()
                      setOpenMenu(null)
                    }}
                  >
                    <i className="fa-solid fa-keyboard" aria-hidden="true" />
                    <span>快捷键说明</span>
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      <button className="toolbar-collapse-btn" type="button" onClick={() => { setOpenMenu(null); setCollapsed(true) }} title="收起顶部栏" aria-label="收起顶部栏">
        <i className="fa-solid fa-chevron-up" aria-hidden="true" />
      </button>
    </header>
  )
}
