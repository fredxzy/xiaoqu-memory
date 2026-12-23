// Local checks and staging only. Account actions use the official dbx CLI.
import { createHash } from 'node:crypto'
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const source = join(root, 'plugin')
const target = join(root, 'xiaoqu.local.plugin')
const expected = new Map([
  ['project.json', '5303D2CED4E75987D30AEDB12192AC1DB813F2F6C4BDE6584C1CA19B55A554C6'],
  ['mcp.json', '11E4A89FF6950BACB2D17AA78DD2A9A1048EF12ED6905AD59C27872C58D01151'],
  ['plugin.json', 'DCF18B145FFD1314FAC6279313365FDCAE0E53E8171F909DDFC575B6EA5D8796'],
  ['skills/xiaoqu-memory/SKILL.md', 'D4AC289E1A292C2B18526271C30BC435CDB1E9D4D0DC87D3CB980E2197D948C2'],
  ['com.doubao/assets/icon.png', 'AF5D126CD60DEB9BB74057E43FB9C632C03C91EC3AD9691A9F166B8BFEEB5BFA']
])
const digest = b => createHash('sha256').update(b).digest('hex').toUpperCase()

function validate(base) {
  const files = new Map()
  function walk(prefix) {
    const dir = join(base, prefix)
    if (!lstatSync(dir).isDirectory()) throw Error('需要真实目录 ' + dir)
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const key = prefix + entry.name
      if (entry.isDirectory() && [...expected.keys()].some(k => k.startsWith(key + '/'))) {
        walk(key + '/')
        continue
      }
      if (!entry.isFile() || !expected.has(key)) throw Error('发现额外文件或链接 ' + key)
      const bytes = readFileSync(join(base, key))
      if (digest(bytes) !== expected.get(key)) throw Error('文件有改动或已绑定账号 ' + key)
      files.set(key, bytes)
    }
  }
  walk('')
  for (const key of expected.keys()) if (!files.has(key)) throw Error('缺少 ' + key)
  return files
}

function run() {
  const [mode = 'check', ...extra] = process.argv.slice(2)
  if (extra.length || !['check', 'prepare', 'verify'].includes(mode)) throw Error('可用参数 check / prepare / verify')
  const [major, minor] = process.versions.node.split('.').map(Number)
  if (major < 22 || (major === 22 && minor < 13)) throw Error('请使用 Node.js 22.13.0 或更高版本，推荐 24')
  const files = validate(source)
  const zip = readFileSync(join(root, 'downloads', 'xiaoqu-memory.zip'))
  if (digest(zip) !== '8C685D302FB7B20C035353D507BB25AAF3297B23A20E3FB016E381DA92579F1D') throw Error('附件校验失败')
  console.log('模板和附件校验通过 · PERSONAL · 5 个文件 · https://xiaoqu.funprintplanet.cn/mcp')
  if (mode === 'check') return
  if (mode === 'prepare' && !existsSync(target)) {
    mkdirSync(target, { mode: 0o700 })
    for (const [key, bytes] of files) {
      const file = join(target, key)
      mkdirSync(dirname(file), { recursive: true })
      writeFileSync(file, bytes, { flag: 'wx' })
    }
  }
  validate(target)
  console.log('未绑定的个人插件副本已核对，尚未上传。请继续按 INSTALL.md 操作。')
  console.log(target)
}

try { run() } catch (error) {
  console.error('停止安装。' + error.message)
  console.error('请保留已有目录，核实是否已安装或已登录，勿强制覆盖。')
  process.exitCode = 1
}
