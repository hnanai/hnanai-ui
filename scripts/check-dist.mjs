#!/usr/bin/env node
/**
 * 校验 dist 产物与 package.json 的 exports / types / files 契约是否一致。
 * 用法：node scripts/check-dist.mjs   （需先执行 pnpm build）
 */
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath, URL } from 'node:url'
import { resolve, relative } from 'node:path'

const root = fileURLToPath(new URL('..', import.meta.url))
const pkgDir = resolve(root, 'packages/hn-ui')
const pkg = JSON.parse(readFileSync(resolve(pkgDir, 'package.json'), 'utf-8'))

let failed = 0

function check(label, relPath) {
  const abs = resolve(pkgDir, relPath)
  const ok = existsSync(abs)
  if (!ok) failed += 1
  console.log(`${ok ? '✔' : '✘'} ${label.padEnd(30)} ${relPath}`)
  return ok
}

console.log('\n[1/3] 检查关键字段\n')
for (const field of ['main', 'module', 'types']) {
  if (!pkg[field]) {
    failed += 1
    console.log(`✘ package.json 缺少 "${field}" 字段`)
  } else {
    console.log(`✔ package.json.${field} = ${pkg[field]}`)
  }
}

console.log('\n[2/3] 检查 exports 指向的文件是否真实存在\n')
const exportEntries = Object.entries(pkg.exports ?? {})
for (const [key, value] of exportEntries) {
  const targets = typeof value === 'string' ? { [key]: value } : value
  for (const [cond, path] of Object.entries(targets)) {
    check(`exports["${key}"].${cond}`, path)
  }
}

console.log('\n[3/3] 检查产物完整性与发布范围\n')
const required = [
  'dist/hn-ui.es.js',
  'dist/hn-ui.umd.cjs',
  'dist/style.css',
  'dist/index.d.ts',
  'dist/components/button/index.d.ts',
  'dist/components/input/index.d.ts',
  'dist/components/card/index.d.ts',
  'dist/components/tag/index.d.ts',
]
for (const file of required) {
  check('dist 文件', file)
}

const filesField = pkg.files ?? []
const filesOk = filesField.includes('dist')
if (!filesOk) {
  failed += 1
  console.log('✘ package.json.files 未包含 "dist"，发布包将缺少产物')
} else {
  console.log(`✔ package.json.files = ${JSON.stringify(filesField)}`)
}

const sideEffectsOk = Array.isArray(pkg.sideEffects) && pkg.sideEffects.some((v) => v.includes('css'))
if (!sideEffectsOk) {
  failed += 1
  console.log('✘ package.json.sideEffects 未声明 CSS 副作用，样式可能被 tree-shaking 移除')
} else {
  console.log(`✔ package.json.sideEffects = ${JSON.stringify(pkg.sideEffects)}`)
}

const peerOk = Boolean(pkg.peerDependencies?.vue)
if (!peerOk) {
  failed += 1
  console.log('✘ package.json.peerDependencies.vue 缺失，可能导致 Vue 双实例')
} else {
  console.log(`✔ peerDependencies.vue = ${pkg.peerDependencies.vue}`)
}

const accessOk = pkg.publishConfig?.access === 'public'
if (!accessOk) {
  failed += 1
  console.log('✘ publishConfig.access 不是 public，scope 包发布会被拒绝')
} else {
  console.log('✔ publishConfig.access = public')
}

const esContent = readFileSync(resolve(pkgDir, 'dist/hn-ui.es.js'), 'utf-8')
const externalVueOk = /from\s*["']vue["']/.test(esContent) && esContent.length < 60000
if (!externalVueOk) {
  failed += 1
  console.log('✘ ES 产物疑似未外部化 vue 或体积异常')
} else {
  console.log('✔ ES 产物已 external 化 vue（vue 未被内联）')
}

if (failed > 0) {
  console.error(`\n失败：${failed} 项检查未通过（先执行 pnpm build）\n`)
  process.exit(1)
}
console.log(`\n全部通过：${relative(process.cwd(), pkgDir) || '.'} 的 dist 与下载契约一致。\n`)
