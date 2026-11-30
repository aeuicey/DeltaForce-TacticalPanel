// fork 独占：由真实安装包生成应用内更新清单（apps/2d/public/updates.json）。
//
// 为什么需要它：上游把「应用内更新」指向自己的仓库与 Pages 清单；fork 必须指向自己的
// 发布物，否则用户会被提示安装上游包，覆盖掉分享 / 局域网协作等独占功能。
// 清单里的 size / sha256 会被客户端用于下载完整性校验，所以只能由 CI 从实际产物算出，
// 不能手写——重新构建同一版本后二进制会变，手写值会让下载校验失败。
//
// 用法：node scripts/prepare-update-manifest.cjs --version 0.0.2-indoor \
//         --desktop <setup.exe> --android <app.apk>
// 版本号须与 apps/2d/package.json 的 version 同一版本线：客户端拿已安装版本与清单 tag 比较，
// 只有清单版本更高时才提示更新（同版本重新构建不提示，这是上游既定语义）。
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')

const MANIFEST = path.join(__dirname, '..', 'apps', '2d', 'public', 'updates.json')

function parseArgs(argv) {
  const args = {}
  for (let index = 0; index < argv.length; index += 2) {
    const key = argv[index]
    if (!key?.startsWith('--')) throw new Error('参数须成对出现：' + key)
    args[key.slice(2)] = argv[index + 1]
  }
  for (const required of ['version', 'desktop', 'android']) {
    if (!args[required]) throw new Error('缺少参数 --' + required)
  }
  return args
}

// 与 apps/2d/src/utils/appUpdates.ts 的 parseVersion 保持同一套语义化版本约束，
// 否则写出的 tag 客户端解析不了，更新检查会静默失败。
const SEMVER = /^v?(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/

function entryFor(platform, version, file, suffix) {
  const installer = `deltaforce-tactical-map-${version}-${suffix}`
  if (path.basename(file) !== installer) {
    throw new Error(`${platform} 安装包文件名须为 ${installer}，实际为 ${path.basename(file)}`)
  }
  const bytes = fs.readFileSync(file)
  if (bytes.length < 1) throw new Error(platform + ' 安装包为空：' + file)
  return {
    tag: 'v' + version,
    installer,
    size: bytes.length,
    sha256: crypto.createHash('sha256').update(bytes).digest('hex'),
  }
}

function buildManifest(version, desktopFile, androidFile) {
  if (!SEMVER.test(version)) throw new Error('版本号不是合法语义化版本：' + version)
  return {
    schemaVersion: 1,
    platforms: {
      desktop: entryFor('desktop', version, desktopFile, 'webview2-setup.exe'),
      android: entryFor('android', version, androidFile, 'android-debug.apk'),
    },
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2))
  const manifest = buildManifest(args.version, args.desktop, args.android)
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true })
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
  console.log(`prepare-update-manifest: v${args.version}`)
  for (const [platform, entry] of Object.entries(manifest.platforms)) {
    console.log(`  ${platform}: ${entry.installer} (${entry.size} 字节, sha256 ${entry.sha256.slice(0, 12)}…)`)
  }
}

if (require.main === module) {
  try {
    main()
  } catch (error) {
    console.error('prepare-update-manifest: ' + error.message)
    process.exitCode = 1
  }
}

module.exports = { buildManifest, parseArgs, MANIFEST }