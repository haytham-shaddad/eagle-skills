function validStem(g, name) {
  if (!g || typeof name !== 'string' || !/^[A-Z][a-zA-Z0-9]{0,63}$/.test(name)) return false
  return g.verbs.some(v => name.startsWith(v) && /^[A-Z]/.test(name.slice(v.length)))
    && ![...g.roles,...(g.suffixes||[])].some(role => name.endsWith(role)) && !g.reserved.includes(name)
}

function readSession(model, packet) {
  if (packet?.version !== 1) throw Error('Unsupported decision file version.')
  if (packet.hash !== model.hash || packet.head !== model.head)
    throw Error('Different source snapshot. Review current evidence first.')
  const items = packet.decisions
  if (!items || Array.isArray(items) || typeof items !== 'object') throw Error('Expected a decisions object.')
  const next = Object.create(null)
  for (const [id, item] of Object.entries(items)) {
    const e = model.entries.find(v => v.id === id)
    const name = item?.choice
    if (!e || typeof name !== 'string' || typeof item.feedback !== 'string' || typeof item.approved !== 'boolean'
      || !(e.options.some(o => o.name === name)
        || (!name && !item.approved && item.feedback)
        || (model.generator?.id === id && validStem(model.generator, name))))
      throw Error('Invalid decision for ' + id)
    next[id] = {choice:name, feedback:item.feedback, approved:item.approved && !(e.hold && name !== e.current)}
  }
  return next
}

function state(e, item) {
  if (!item) return 'Open'
  if (e.hold && item.choice && item.choice !== e.current) return 'Hold'
  return item.approved ? 'Approved' : 'Draft'
}

if (typeof module !== 'undefined') module.exports = {validStem, readSession, state}
