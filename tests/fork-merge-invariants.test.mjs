import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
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

test('docker build context keeps every tracked source file', () => {
  // .dockerignore 的递归模式（**/name）会连源码目录一起排除。
  // 上游把 demo/ 取证素材放在根目录，而 apps/*/src/demo 是源码，两者同名。
  const patterns = read('.dockerignore')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#') && !line.startsWith('!'))

  const recursiveDirs = patterns
    .filter((line) => line.startsWith('**/') && !line.slice(3).includes('/'))
    .map((line) => line.slice(3))
  assert.ok(recursiveDirs.length > 0, 'expected recursive build-artifact patterns')

  const tracked = execFileSync('git', ['ls-files'], { cwd: root, encoding: 'utf8' })
    .split(/\r?\n/)
    .filter(Boolean)
  const sourceFiles = tracked.filter((file) => /^(apps\/[^/]+|packages\/[^/]+)\/src\//.test(file))
  assert.ok(sourceFiles.length > 100, 'expected the monorepo source tree')

  for (const file of sourceFiles) {
    const segments = file.split('/').slice(0, -1)
    for (const dir of recursiveDirs) {
      assert.ok(!segments.includes(dir), `.dockerignore pattern **/${dir} excludes source file ${file}`)
    }
  }
})

test('startup dialog shows a version-derived dev badge', () => {
  const app = read('apps/2d/src/App.tsx')
  const badge = read('apps/2d/src/utils/versionBadge.ts')
  const css = read('apps/2d/src/styles/fork-features.css')
  const shared = read('packages/ui/styles/tactical.css')
  const version = JSON.parse(read('apps/2d/package.json')).version

  // 徽章必须由 package.json 派生，不能写死文案，否则发正式版后仍挂 DEV。
  assert.match(badge, /import \{ version as appVersion \} from '\.\.\/\.\.\/package\.json'/)
  assert.match(badge, /export const versionBadge = parseVersionBadge\(appVersion\)/)
  assert.match(badge, /label: 'BETA'/)
  assert.match(badge, /label: 'DEV'/)
  assert.match(badge, /if \(!match\) return null/)

  // 标题与徽章同排，且正式版（无预发布号）时不渲染。
  assert.match(app, /import \{ appVersion, versionBadge \} from '\.\/utils\/versionBadge'/)
  assert.match(app, /<div className="startup-notice-heading">[\s\S]{0,400}?id="startup-notice-title"[\s\S]{0,200}?\{versionBadge && \(/)
  assert.match(app, /className=\{`startup-version-badge is-\$\{versionBadge\.tone\}`\}/)

  // fork 独占样式不得写进共享层，否则每次合并上游都冲突。
  assert.match(css, /\.startup-version-badge\.is-dev/)
  assert.match(css, /\.startup-version-badge\.is-beta/)
  assert.ok(!shared.includes('startup-version-badge'), 'badge styles must stay in the fork stylesheet')

  // 矮屏两栏 grid 原本让 h2 跨列；包进 wrapper 后必须由 wrapper 承担。
  assert.match(css, /\.mobile-layout \.startup-notice-with-updates \.startup-notice-heading \{\s*grid-column: 1 \/ -1;/)

  // 当前分支是开发版，徽章应当实际出现。
  assert.match(version, /-/, 'this fork ships a prerelease version')
})
