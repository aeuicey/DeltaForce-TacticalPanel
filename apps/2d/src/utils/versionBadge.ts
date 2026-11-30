import { version as appVersion } from '../../package.json'

/**
 * 启动弹窗右上角的版本徽章。
 *
 * 徽章文案与配色由 package.json 的 version 派生，不写死：
 * 开发分支（0.0.2-indoor 这类自定义预发布号）显示 DEV，
 * 上游测试版（0.2.1-beta.2 这类）显示 BETA，
 * 正式版（1.0.0）不显示徽章。这样发正式版后不会残留开发分支提示。
 */
export type VersionBadgeTone = 'dev' | 'beta'

export interface VersionBadge {
  label: string
  tone: VersionBadgeTone
  description: string
}

const PRERELEASE_VERSION = /^[0-9]+(?:\.[0-9]+)*-([0-9A-Za-z.-]+)$/
const BETA_IDENTIFIERS = new Set(['beta', 'rc', 'alpha', 'preview', 'pre'])

export function parseVersionBadge(version: string): VersionBadge | null {
  const match = PRERELEASE_VERSION.exec(version.trim())
  if (!match) return null

  const identifier = match[1].split('.')[0].toLowerCase()
  if (BETA_IDENTIFIERS.has(identifier)) {
    return { label: 'BETA', tone: 'beta', description: '测试版本' }
  }
  return { label: 'DEV', tone: 'dev', description: '开发分支版本' }
}

export const versionBadge = parseVersionBadge(appVersion)
export { appVersion }