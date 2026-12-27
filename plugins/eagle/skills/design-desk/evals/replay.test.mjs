import test from 'node:test'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {mkdtempSync, readFileSync, writeFileSync, rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'

const asset = name => fileURLToPath(new URL('../assets/'+name,import.meta.url))
const read = path => JSON.parse(readFileSync(path,'utf8'))

test('review, replay, drift and evidence changes', t => {
  const dir = mkdtempSync(join(tmpdir(),'eagle-desk-'))
  t.after(()=>rmSync(dir,{recursive:true,force:true}))
  const input = join(dir,'input.json')
  const review = join(dir,'review.json')
  const session = join(dir,'session.json')
  const observed = join(dir,'observed.json')
  const save = (file,data) => writeFileSync(file,JSON.stringify(data))
  function run(expected,...args) {
    const r = spawnSync(process.execPath,[asset('build.mjs'),...args],{encoding:'utf8'})
    assert.equal(r.status,expected,r.stderr+r.stdout)
    return r.stdout
  }
  const model = read(asset('example.json'))
  model.entries[0].example = '</script><script>throw 1</script>'
  save(input,model)
  run(0,input,'--out',dir)
  const page = readFileSync(join(dir,'index.html'),'utf8')
  assert.ok(!page.includes(model.entries[0].example))
  assert.match(page,/data-theme-picker/)
  const {hash,head,version} = read(review)
  const decisions = {
    callback:{choice:'onSubmitted',approved:true,feedback:'Receipt'},
    delivery:{choice:'Notify',approved:true,feedback:'Unverified'}
  }
  const packet = {hash,head,version,decisions}
  save(session,packet)
  const check = (code,...args) => run(code,review,'--check',session,...args)
  const result = JSON.parse(check(0))
  assert.deepEqual(Object.keys(result.approved),['callback'])
  assert.equal(result.states.delivery,'Hold')
  save(observed,{callback:'onSubmitted',delivery:'SendNotice'})
  check(0,observed)
  save(observed,{delivery:'Notify',extra:'Unexpected'})
  assert.deepEqual(JSON.parse(check(2,observed)).drift.map(d=>d.id),['callback','delivery','extra'])
  decisions.callback = {choice:'',approved:false,feedback:'Question'}
  save(session,packet)
  assert.deepEqual(JSON.parse(check(0)).approved,{})
  decisions.callback.approved = true
  save(session,packet)
  check(1)
  decisions.callback.approved = false
  save(session,packet)
  model.entries[0].example = 'Changed evidence'
  save(input,model)
  run(1,input,'--check',session)
  model.entries.push(model.entries[0])
  save(input,model)
  run(1,input,'--out',dir)
})
