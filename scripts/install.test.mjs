import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const src = dirname(dirname(fileURLToPath(import.meta.url)))
test('prepare is local, repeatable and refuses changed or bound files', t => {
  const root = mkdtempSync(join(tmpdir(), 'xiaoqu-test-'))
  t.after(() => rmSync(root, { recursive: true }))
  for (const part of ['scripts', 'plugin', 'downloads']) {
    cpSync(join(src, part), join(root, part), { recursive: true })
  }
  function run(mode, expected) {
    const r = spawnSync(process.execPath, [join(root, 'scripts/install.mjs'), mode], { encoding: 'utf8' })
    assert.equal(r.status, expected, r.stderr)
  }
  run('check', 0)
  run('verify', 1)
  run('prepare', 0)
  run('prepare', 0)
  run('verify', 0)
  const project = join(root, 'xiaoqu.local.plugin', 'project.json')
  const bound = '{"publicationType":"PERSONAL","resourceType":"plugin","resourceId":"dummy"}'
  writeFileSync(project, bound)
  run('verify', 1)
  run('prepare', 1)
  assert.equal(readFileSync(project, 'utf8'), bound)
  run('check', 0)
  writeFileSync(join(root, 'plugin', 'extra.txt'), 'unexpected')
  run('check', 1)
  rmSync(join(root, 'plugin', 'extra.txt'))
  writeFileSync(join(root, 'plugin', 'mcp.json'), '{}')
  run('check', 1)
})
