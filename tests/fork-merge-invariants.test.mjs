import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = (rel) => readFileSync(path.join(root, rel), 'utf8')

// 这些断言守护 fork 独占能力在每次合并上游后仍然成立。
// 上游重构会把代码搬到 packages/*，只靠「文件还在」不足以发现功能被绕过。

test('demo/share visitors stay read-only across every tactical write path', () => {
  const app = read('apps/2d/src/App.tsx')
  const hook = read('packages/ui/src/useTacticalEditing.ts')

  // 总闸：宿主 updateMap 与共享编辑管线都必须挡住只读访客。
  assert.match(app, /const updateMap = useCallback\([\s\S]{0,200}?if \(demoReadOnlyRef\.current\) return/)
  assert.match(app, /const canEditTactical = useCallback\(\(\) => !demoReadOnlyRef\.current, \[\]\)/)
  assert.match(app, /useTacticalEditing\([^)]*EDIT_STORAGE, canEditTactical\)/)

  // 共享 hook 的闸门必须位于任何写入之前，且所有写入只经 updateScopedState。
  assert.match(hook, /canEdit\?: \(\) => boolean/)
  const body = hook.slice(hook.indexOf('const updateScopedState'))
  assert.ok(
    body.indexOf('if (canEdit && !canEdit()) return false') < body.indexOf('maps.current ='),
    'read-only gate must run before the first write',
  )
  const outside = hook.slice(0, hook.indexOf('const updateScopedState'))
  assert.doesNotMatch(outside, /setMaps\(/, 'no write path may bypass updateScopedState')
  assert.equal((hook.match(/setMaps\(/g) ?? []).length, 1)
})

test('fork gesture locks also disable the leaflet-rotate shift handler', () => {
  const mapView = read('apps/2d/src/components/MapView.tsx')
  // 该 handler 在非 Shift 滚动时会重新打开 scrollWheelZoom，会击穿视角跟随锁定。
  assert.match(mapView, /\[map\.dragging, map\.scrollWheelZoom, map\.shiftKeyRotate,/)
  assert.match(mapView, /map\.shiftKeyRotate\.disable\(\)/)
  assert.match(mapView, /map\.shiftKeyRotate\.enable\(\)/)
  assert.match(read('apps/2d/src/leaflet-rotate.d.ts'), /shiftKeyRotate: Handler/)
})

test('fork toolbar and panel extensions are wired by the 2D host', () => {
  const app = read('apps/2d/src/App.tsx')
  assert.match(app, /platformKind=\{platform\.kind\}/)
  assert.match(app, /hideWargame=\{lanVisitor\?\.mode === 'demo'\}/)
  for (const component of ['ShareModal', 'LanCollabModal', 'SplashVideoOverlay', 'AndroidGestureHelp']) {
    assert.match(app, new RegExp(`import ${component}|, ${component}|${component} from`))
    assert.match(app, new RegExp(`<${component}`))
  }
  const toolbar = read('packages/ui/src/Toolbar.tsx')
  assert.match(toolbar, /platformKind\?: 'web' \| 'desktop' \| 'android'/)
  assert.doesNotMatch(toolbar, /from '\.\.\/\.\.\/\.\.\/apps\//, 'shared UI must not import app-layer code')
})

test('Android keeps the LAN plugin, wake lock and autoplaying splash video', () => {
  const main = read('apps/2d/android/app/src/main/java/com/d4820/deltaforce/tacticalmap/MainActivity.java')
  assert.match(main, /registerPlugin\(LanServerPlugin\.class\);/)
  assert.match(main, /setMediaPlaybackRequiresUserGesture\(false\)/)
  assert.match(read('apps/2d/android/app/src/main/AndroidManifest.xml'), /android\.permission\.WAKE_LOCK/)
  assert.ok(read('apps/2d/android/app/src/main/java/com/d4820/deltaforce/tacticalmap/LanServerPlugin.java').length > 0)
})

test('Pages builds ship every fork runtime asset and keep the share relay proxy', () => {
  const prepare = read('apps/2d/scripts/prepare-pages-assets.cjs')
  for (const asset of ['favicon.png', 'video/intro.mp4']) {
    assert.ok(prepare.includes(`'${asset}'`), `pages whitelist must include ${asset}`)
  }
  const vite = read('apps/2d/vite.config.ts')
  assert.match(vite, /'\/api\/share': 'http:\/\/localhost:8781'/)
  assert.match(vite, /'@capacitor\/core'/)
  assert.match(read('package.json'), /"share:server": "node server\/share-server\.cjs"/)
})

test('remote LAN snapshots reuse the local persistence normalizer', () => {
  const storage = read('apps/2d/src/utils/storage.ts')
  assert.match(storage, /export function normalizePersistedState\(parsed: unknown\)/)
  assert.match(read('packages/core/src/tactical-storage.ts'), /normalizePersistedState,/)
  const app = read('apps/2d/src/App.tsx')
  assert.match(app, /normalizePersistedState\(incoming\)|normalizePersistedState\(/)
  // 旧快照可能缺少室内图层可见性字段，远端路径要与本地加载同款兜底。
  assert.match(app, /interiorVis: normalized\.ui\.interiorVis \?\? \{\}/)
})

test('fork-only styles stay in a separate sheet so upstream merges do not conflict', () => {
  const css = read('apps/2d/src/styles/fork-features.css')
  for (const selector of ['.share-modal', '.splash-video-overlay', '.gesture-help-modal', '.demo-readonly']) {
    assert.ok(css.includes(selector), `fork stylesheet must keep ${selector}`)
  }
  assert.equal((css.match(/\{/g) ?? []).length, (css.match(/\}/g) ?? []).length)
})
