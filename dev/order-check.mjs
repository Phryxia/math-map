#!/usr/bin/env node
// 더 알아보기 목록이 선수관계 순인지 검사한다.
// 같은 링크 블록(연속된 링크 줄) 안에서 뒤 항목이 앞 항목의 조상이면 순서가 틀린 것이다.
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {loadGraph, ancestors, CHILDREN_HEADING} from './graph-lib.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const docsDirDefault = () => path.join(here, '..', 'docs')
const LINK = /^- \[[^\]]*\]\(([a-z0-9][a-z0-9-]*)\.md\)\s*$/

export function checkOrder(g, docsDir) {
  const out = []
  for (const [id, d] of g.docs) {
    const text = fs.readFileSync(path.join(docsDir, `${id}.md`), 'utf8')
    const i = text.lastIndexOf(`\n${CHILDREN_HEADING}`)
    if (i < 0) continue
    const lines = text.slice(i).split('\n')
    let block = []
    const flush = () => {
      for (let a = 0; a < block.length; a++) for (let b = a + 1; b < block.length; b++) {
        if (ancestors(g, block[a]).includes(block[b])) out.push({id, before: block[a], after: block[b], message: `${id}: ${block[b]} 는 ${block[a]} 의 선수지식이므로 앞에 와야 한다`})
      }
      block = []
    }
    for (const l of lines) {
      const m = l.match(LINK)
      if (m && g.docs.has(m[1])) block.push(m[1]); else flush()
    }
    flush()
  }
  return out
}

// 개관의 # 갈래 절이 읽는 순서인지 검사한다(9절 갈래 순서 손 검사와 같은 판정).
// 갈래 절의 링크를 처음 등장한 순서로 뽑고, 어떤 문서의 조상이 그 문서보다 뒤에 처음 나오면 보고한다.
export function checkBranches(g, docsDir, ids = []) {
  const memo = new Map()
  const anc = id => { if (!memo.has(id)) memo.set(id, new Set(ancestors(g, id))); return memo.get(id) }
  const targets = ids.length ? ids.map(x => x.replace(/\.md$/, '')) : [...g.docs.keys()].filter(id => id.endsWith('-overview')).sort()
  const out = []
  for (const ov of targets) {
    const text = fs.readFileSync(path.join(docsDir, `${ov}.md`), 'utf8')
    const m = text.match(/^# 갈래\s*$([\s\S]*?)(?=^# )/m)
    if (!m) continue
    const pos = new Map()
    for (const x of m[1].matchAll(/\]\(([a-z0-9][a-z0-9-]*)\.md\)/g)) if (g.docs.has(x[1]) && !pos.has(x[1])) pos.set(x[1], pos.size)
    for (const [id, i] of pos) for (const a of anc(id)) {
      const j = pos.get(a)
      if (j !== undefined && j > i) out.push({id: ov, before: id, after: a, message: `${ov}: ${a} 는 ${id} 의 조상인데 뒤에 온다`})
    }
  }
  return out
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const di = args.indexOf('--docs')
  const docsDir = di >= 0 ? args[di + 1] : docsDirDefault()
  if (args.includes('help') || args.includes('--help')) {
    console.log('사용법: node dev/order-check.mjs [--json] [--docs <dir>] [--branches [overview-id ...]]\n더 알아보기 목록이 선수관계 순인지 검사한다. --branches 를 주면 대신 개관의 갈래 절이 읽는 순서인지 검사한다(id 를 주지 않으면 개관 전부). 어긋난 곳이 있으면 종료코드 1.')
    process.exit(0)
  }
  const g = loadGraph(docsDir)
  const bad = args.includes('--branches')
    ? checkBranches(g, docsDir, args.filter((a, i) => !a.startsWith('--') && a !== 'help' && (di < 0 || i !== di + 1)))
    : checkOrder(g, docsDir)
  if (args.includes('--json')) console.log(JSON.stringify(bad, null, 2))
  else { for (const b of bad) console.log(b.message); console.log(bad.length ? `${bad.length}곳의 순서가 어긋난다` : '문제 없음') }
  process.exit(bad.length ? 1 : 0)
}
