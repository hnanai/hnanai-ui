#!/usr/bin/env node
/**
 * 校验 docs 的 alias 是否真的指向源码（而非回落到 node_modules 中的 dist 产物）。
 * 用法：node scripts/link-verify.mjs
 */
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { resolve, relative } from 'node:path'

const root = fileURLToPath(new URL('..', import.meta.url))
const configPath = resolve(root, 'docs/.vitepress/config.ts')

const config = readFileSync(configPath, 'utf-8')

const targets = [
  {
    name: '@hnanai/hn-ui',
    pattern: /@hnanai\\?\/hn-ui\$/,
    file: resolve(root, 'packages/hn-ui/src/index.ts'),
  },
  {
    name: '@hnanai/hn-ui/style.css',
    pattern: /@hnanai\\?\/hn-ui\\?\/style\\?\.css\$/,
    file: resolve(root, 'packages/hn-ui/src/styles/index.css'),
  },
]

let failed = 0

console.log('\n[1/3] 检查 alias 配置是否指向源码\n')

for (const target of targets) {
  const matched = target.pattern.test(config)
  const fileExists = existsSync(target.file)
  const ok = matched && fileExists
  if (!ok) failed += 1
  const rel = relative(root, target.file)
  const reason = !matched ? 'alias 未配置' : !fileExists ? '目标文件不存在' : 'ok'
  console.log(`${ok ? '✔' : '✘'} ${target.name.padEnd(24)} -> ${rel}  [${reason}]`)
}

console.log('\n[2/3] 检查 alias 是否错误地指向 dist 产物\n')
const distAlias = /replacement:\s*resolveSrc\([^)]*dist[^)]*\)/.test(config)
if (distAlias) {
  failed += 1
  console.log('✘ 发现指向 dist 的 alias，实时调试将失效')
} else {
  console.log('✔ 未发现指向 dist 的 alias 回落')
}

console.log('\n[3/3] 检查文档站是否全局注册组件库\n')
const themePath = resolve(root, 'docs/.vitepress/theme/index.ts')
const theme = existsSync(themePath) ? readFileSync(themePath, 'utf-8') : ''
const registered = /app\.use\(HnUi\)/.test(theme)
const styleImported = /@hnanai\/hn-ui\/style\.css/.test(theme)
if (!registered) {
  failed += 1
  console.log('✘ theme 中缺少 app.use(HnUi) 全局注册')
} else {
  console.log('✔ theme 中已全局注册 HnUi（Markdown 可直接使用 <HnButton /> 等）')
}
if (!styleImported) {
  failed += 1
  console.log('✘ theme 中缺少 @hnanai/hn-ui/style.css 样式引入')
} else {
  console.log('✔ theme 中已引入组件库样式')
}

if (failed > 0) {
  console.error(`\n失败：${failed} 项检查未通过\n`)
  process.exit(1)
}
console.log('\n全部通过：文档与预览消费的是 packages/hn-ui/src 源码，改源码即热更新。\n')
