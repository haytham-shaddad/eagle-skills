import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {readSession, state, validStem} from './decisions.cjs'

const asset = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const json = file => JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
const text = v => typeof v === 'string' && !!v.trim()
const strings = a => Array.isArray(a) && a.every(text)
function requireThat(ok, message) {
  if (!ok) throw Error(message)
}

function load(file) {
  const m = json(file)
  delete m.hash
  requireThat(m.version === 1 && text(m.title) && text(m.head) && Array.isArray(m.entries) && m.entries.length, 'Expected version 1, title, head and decisions')
  const ids = new Set()
  for (const e of m.entries) {
    requireThat(text(e.id) && /^[a-z][a-z0-9_-]*$/.test(e.id) && !(e.id in Object.prototype) && !ids.has(e.id), 'Invalid or duplicate id '+e.id)
    ids.add(e.id)
    requireThat([e.kind,e.question,e.current,e.pick,e.reason,e.example,e.trade,e.stage].every(text)
      && strings(e.refs) && e.refs.length && strings(e.flow) && e.flow.length && (!('hold' in e) || text(e.hold)), 'Incomplete decision '+e.id)
    requireThat(Array.isArray(e.options) && e.options.length >= 2 && e.options.every(o=>[o.name,o.term,o.preview].every(text) && (!('warning' in o)||text(o.warning))), 'Missing alternatives for '+e.id)
    const names = new Set(e.options.map(o=>o.name))
    requireThat(names.size === e.options.length && names.has(e.pick) && names.has(e.current), 'Invalid current or suggested option for '+e.id)
  }
  requireThat(Array.isArray(m.rules) && m.rules.every(r=>text(r.title)&&text(r.body)), 'Expected rules with title and body')
  const g = m.generator
  if (g) {
    const e = m.entries.find(e=>e.id===g.id)
    requireThat(e && strings(g.roles) && g.roles.length && strings(g.suffixes??[]) && strings(g.verbs) && strings(g.reserved)
      && g.templates && typeof g.templates==='object' && !Array.isArray(g.templates)
      && Object.keys(g.templates).length && strings(Object.values(g.templates))
      && e.options.every(o=>validStem(g,o.name)), 'Invalid generator or reserved operation')
  }
  m.hash = createHash('sha256').update(JSON.stringify(m)).digest('hex')
  return m
}

function run([file, mode, target, observed, ...extra]) {
  requireThat(file && target && !extra.length && (mode==='--check' || (mode==='--out' && !observed)), 'Usage: node build.mjs REVIEW.json --out DIR | --check SESSION.json [OBSERVED.json]')
  const model = load(file)
  if (mode === '--check') {
    const items = readSession(model,json(target))
    const seen = observed ? json(observed) : null
    if (observed) requireThat(seen && typeof seen==='object' && !Array.isArray(seen) && Object.values(seen).every(text),'Expected observed names by decision id')
    const approved = Object.create(null)
    const drift = []
    const states = Object.create(null)
    for (const e of model.entries) {
      const item = items[e.id]
      states[e.id] = state(e,item)
      if (states[e.id]==='Approved') approved[e.id] = item
      if (!seen) continue
      const value = seen[e.id] ?? null
      if (item?.approved ? value!==item.choice : value!==null && value!==e.current)
        drift.push({id:e.id,expected:item?.approved?item.choice:e.current,observed:value,baselineRefs:e.refs})
    }
    for (const id of Object.keys(seen||{})) if (!Object.hasOwn(states,id)) drift.push({id,observed:seen[id],unplanned:true})
    console.log(JSON.stringify({hash:model.hash,head:model.head,states,approved,drift},null,2))
    if (drift.length) process.exitCode=2
    return
  }
  const page = asset('layout.html')
    .replace('<!--THEME-->',()=>asset('../../../shared/theme.html'))
    .replace('/*DECISIONS*/',()=>asset('decisions.cjs'))
    .replace('/*SNAPSHOT*/',()=>JSON.stringify(model).replaceAll('<','\\u003c'))
  mkdirSync(target,{recursive:true})
  writeFileSync(join(target,'index.html'),page)
  writeFileSync(join(target,'review.json'),JSON.stringify(model,null,2)+'\n')
  console.log(model.hash)
}
try { run(process.argv.slice(2)) }
catch (error) { console.error(error.message); process.exitCode=1 }
