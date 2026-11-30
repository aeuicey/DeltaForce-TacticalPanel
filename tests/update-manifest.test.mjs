// fork 独占：应用内更新清单生成器的回归测试。
// 清单里的 tag / 文件名 / size / sha256 决定了客户端会不会提示更新、下载后校验能否通过，
// 任何一项写错都会让 fork 用户要么收不到更新，要么被引导去装上游包。
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { buildManifest, parseArgs, MANIFEST } = require('../scripts/prepare-update-manifest.cjs')

const VERSION = '0.0.2-indoor'

function fixture(t, version = VERSION) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'update-manifest-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const desktop = path.join(dir, `deltaforce-tactical-map-${version}-webview2-setup.exe`)
  const android = path.join(dir, `deltaforce-tactical-map-${version}-android-debug.apk`)
  fs.writeFileSync(desktop, Buffer.from('desktop installer bytes'))
  fs.writeFileSync(android, Buffer.from('android installer bytes'))
  return { dir, desktop, android }
}

test('manifest digests come from the real installers, so a rebuild cannot keep stale hashes', (t) => {
  const { desktop, android } = fixture(t)
  const manifest = buildManifest(VERSION, desktop, android)
  assert.equal(manifest.schemaVersion, 1)
  assert.deepEqual(Object.keys(manifest.platforms), ['desktop', 'android'])
  for (const [platform, file] of [['desktop', desktop], ['android', android]]) {
    const entry = manifest.platforms[platform]
    const bytes = fs.readFileSync(file)
    assert.equal(entry.tag, 'v' + VERSION)
    assert.equal(entry.size, bytes.length)
    assert.equal(entry.sha256, crypto.createHash('sha256').update(bytes).digest('hex'))
    assert.equal(path.basename(file), entry.installer)
  }
  fs.writeFileSync(android, Buffer.from('android installer bytes, rebuilt'))
  const rebuilt = buildManifest(VERSION, desktop, android)
  assert.notEqual(rebuilt.platforms.android.sha256, manifest.platforms.android.sha256)
  assert.equal(rebuilt.platforms.desktop.sha256, manifest.platforms.desktop.sha256)
})

test('installer names match the client whitelist for both platforms', (t) => {
  const { desktop, android } = fixture(t)
  const manifest = buildManifest(VERSION, desktop, android)
  assert.equal(manifest.platforms.desktop.installer, `deltaforce-tactical-map-${VERSION}-webview2-setup.exe`)
  assert.equal(manifest.platforms.android.installer, `deltaforce-tactical-map-${VERSION}-android-debug.apk`)
})

test('a mismatched installer filename is refused instead of silently published', (t) => {
  const { dir, desktop } = fixture(t)
  const wrong = path.join(dir, 'app-debug.apk')
  fs.writeFileSync(wrong, Buffer.from('bytes'))
  assert.throws(() => buildManifest(VERSION, desktop, wrong), /安装包文件名须为/)
})

test('versions the client cannot parse are refused', (t) => {
  const { desktop, android } = fixture(t, '1.2.3')
  for (const version of ['01.2.3', '1.2', 'latest', '']) {
    assert.throws(() => buildManifest(version, desktop, android), /不是合法语义化版本/)
  }
  // 预发布版本线合法：客户端 parseVersion 接受它。
  assert.equal(buildManifest('1.2.3', desktop, android).platforms.desktop.tag, 'v1.2.3')
})

test('empty installers are refused', (t) => {
  const { dir, desktop } = fixture(t)
  const empty = path.join(dir, `deltaforce-tactical-map-${VERSION}-android-debug.apk`)
  fs.writeFileSync(empty, Buffer.alloc(0))
  assert.throws(() => buildManifest(VERSION, desktop, empty), /安装包为空/)
})

test('argument parsing requires every input', () => {
  assert.deepEqual(parseArgs(['--version', VERSION, '--desktop', 'a', '--android', 'b']), {
    version: VERSION, desktop: 'a', android: 'b',
  })
  assert.throws(() => parseArgs(['--version', VERSION]), /缺少参数 --desktop/)
  assert.throws(() => parseArgs(['version', VERSION]), /参数须成对出现/)
})

test('the committed manifest points at this fork, never at upstream', () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))
  const source = fs.readFileSync(path.resolve(import.meta.dirname, '../apps/2d/src/utils/appUpdates.ts'), 'utf8')
  const { version } = require('../apps/2d/package.json')
  assert.match(source, /const REPOSITORY = 'aeuicey\/DeltaForce-TacticalPanel'/)
  assert.doesNotMatch(source, /Deng0430/)
  assert.equal(manifest.schemaVersion, 1)
  for (const [platform, entry] of Object.entries(manifest.platforms)) {
    // tag 必须是本 fork 的版本线：写成上游版本会把用户引向上游安装包。
    assert.equal(entry.tag, 'v' + version)
    assert.equal(entry.installer, `deltaforce-tactical-map-${version}-${platform === 'desktop' ? 'webview2-setup.exe' : 'android-debug.apk'}`)
    // size / sha256 由 CI 从真实产物补齐；仓库里的种子清单不写死，避免伪造校验值。
    if ('sha256' in entry) assert.match(entry.sha256, /^[0-9a-f]{64}$/)
    if ('size' in entry) assert.ok(Number.isSafeInteger(entry.size) && entry.size > 0)
  }
})