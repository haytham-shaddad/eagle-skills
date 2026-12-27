import {readdirSync, readFileSync, existsSync} from 'node:fs'
import {join, relative} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const skillsDir = join(root, 'plugins', 'eagle', 'skills')
const allowFile = join(root, 'scripts', 'cross-skill-steps.txt')
const skills = new Set(readdirSync(skillsDir, {withFileTypes: true}).filter(d => d.isDirectory()).map(d => d.name))

const mention = /`((?:[a-z-]+:)?[a-z][a-z0-9-]*)`|\[[^\]]*\]\((?:\.\.\/)+([a-z][a-z0-9-]*)\/[^)]*\)/g
const stepRef = /\b(step|rule) (\d+[a-z]?)\b/g
const known = name => skills.has(name) || /^[a-z-]+:[a-z]/.test(name)

function instructionFiles(skill) {
  const files = [join(skillsDir, skill, 'SKILL.md')]
  const refs = join(skillsDir, skill, 'references')
  if (existsSync(refs)) for (const f of readdirSync(refs)) if (f.endsWith('.md') && f !== 'grounding.md') files.push(join(refs, f))
  return files.filter(existsSync)
}

const found = new Map()
for (const skill of skills) {
  for (const file of instructionFiles(skill)) {
    readFileSync(file, 'utf8').split(/\r?\n/).forEach((line, i) => {
      for (const sentence of line.split(/(?<=[.!?])\s+/)) {
        const mentions = [...sentence.matchAll(mention)].map(m => ({name: m[1] ?? m[2], at: m.index})).filter(m => known(m.name))
        for (const ref of sentence.matchAll(stepRef)) {
          const target = mentions.filter(m => m.at < ref.index).at(-1)
          if (!target || target.name === skill) continue
          const key = `${skill} -> ${target.name} ${ref[1]} ${ref[2]}`
          if (!found.has(key)) found.set(key, `${relative(root, file).replaceAll('\\', '/')}:${i + 1}`)
        }
      }
    })
  }
}

const allowed = new Map()
const problems = []
if (existsSync(allowFile)) {
  for (const raw of readFileSync(allowFile, 'utf8').split(/\r?\n/)) {
    const line = raw.trim()
    if (!line || line.startsWith('#')) continue
    const [key, reason] = line.split('|').map(s => s?.trim())
    if (!reason) problems.push(`scripts/cross-skill-steps.txt: "${key}" needs a reason after "|".`)
    allowed.set(key, reason)
  }
}

for (const [key, where] of found) {
  if (allowed.has(key)) continue
  const [from, rest] = key.split(' -> ')
  problems.push(`${where}: ${from} cites ${rest}. If ${from} applies that rule itself, move the rule into a principle and link the principle from both skills. If it hands work off to that step, add "${key} | why" to scripts/cross-skill-steps.txt.`)
}
for (const key of allowed.keys()) if (!found.has(key)) problems.push(`scripts/cross-skill-steps.txt: "${key}" no longer appears in any skill. Remove it.`)

if (problems.length) {
  console.error(problems.join('\n'))
  process.exit(1)
}
