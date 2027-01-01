#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const KINDS = ['structure', 'sequence', 'states', 'table', 'decisions', 'list'];
const STATES = ['existing', 'changed', 'new', 'removed', 'deferred'];
const MAX_BOXES = 9;
const DATA_MARK = '/*PAGE_DATA*/';

function readArgs(argv) {
  const args = { data: null, out: null, artifact: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--artifact') args.artifact = true;
    else if (a === '--out') args.out = argv[++i];
    else if (!args.data && !a.startsWith('--')) args.data = a;
    else return { error: `Unknown argument "${a}".` };
  }
  if (!args.data || !args.out) return { error: 'Usage: node build.mjs DATA.json --out DIR [--artifact]' };
  return args;
}

const isStr = (v) => typeof v === 'string' && v.trim() !== '';
const isInt = (v) => Number.isInteger(v);
const asList = (v) => (v == null ? [] : Array.isArray(v) ? v : [v]);

function check(data) {
  const errors = [];
  const warnings = [];
  const fail = (where, msg) => errors.push(`${where}: ${msg}`);
  const need = (obj, where, fields) => {
    for (const [f, test, what] of fields) if (!test(obj?.[f])) fail(where, `"${f}" is required and must be ${what}.`);
  };
  const textList = (v, where, f) => {
    if (v == null) return;
    if (!asList(v).every(isStr)) fail(where, `"${f}" must be a string or a list of strings.`);
  };

  if (!data || typeof data !== 'object' || Array.isArray(data)) return { errors: ['The file must hold one JSON object.'], warnings };
  need(data, 'file', [['title', isStr, 'a string'], ['sections', (v) => Array.isArray(v) && v.length > 0, 'a non-empty list']]);
  const desk = data.layout === 'review-desk';
  if (desk && !isStr(data.scope)) fail('file', 'Give the reviewed PR and revisions in scope.');
  if (desk && data.domainTerms != null && (!Array.isArray(data.domainTerms) || !data.domainTerms.every(isStr))) {
    fail('file', '"domainTerms" must be a list of nonempty strings.');
  }
  if (isStr(data.title) && !/^\S+(\s+\S+){1,3}$/.test(data.title.trim())) warnings.push(`file: "title" should be two to four words; it is "${data.title}".`);
  if (!Array.isArray(data.sections)) return { errors, warnings };

  function checkTitle(at, title) {
    if (/[?？]|#\d+|\b(?:item|feature|pbi|bug|task)\s+\d+\b/i.test(title)) fail(at, 'Keep questions and tracker IDs out of the title.');
  }
  const views = new Map();
  data.sections.forEach((s, si) => {
    need(s, `sections[${si}]`, [['title', isStr, 'a string'], ['views', Array.isArray, 'a list']]);
    if (desk) checkTitle(`sections[${si}]`, s?.title);
    asList(s?.views).forEach((v, vi) => {
      const where = `sections[${si}].views[${vi}]`;
      if (!isStr(v?.id) || !/^[A-Za-z0-9-]+$/.test(v.id)) fail(where, '"id" is required and may hold only letters, digits, and hyphens.');
      else if (views.has(v.id)) fail(where, `view id "${v.id}" is used twice.`);
      else views.set(v.id, v);
    });
  });

  for (const [id, v] of views) {
    const at = `view "${id}"`;
    if (!KINDS.includes(v.kind)) { fail(at, `"kind" is "${v.kind}"; use one of ${KINDS.join(', ')}.`); continue; }
    if (!desk) need(v, at, [['question', isStr, 'a string']]);
    if (desk) {
      need(v, at, [['title', isStr, 'a short domain title'], ['summary', isStr, 'a statement of the outcome or purpose']]);
      checkTitle(at, v.title);
      if (v.context != null && !isStr(v.context)) fail(at, 'Use plain text identifying the work item and its parent.');
      if (v.follow != null && !Array.isArray(v.follow)) fail(at, 'Use a list of reading links.');
      for (const link of asList(v.follow)) {
        const target = views.get(link?.view);
        if (!target || target === v || !isStr(link.label)) fail(at, 'Each reading link needs a label and a different view in this guide.');
        if (link?.row != null && (!isInt(link.row) || target?.kind !== 'table' || !target.rows?.[link.row])) fail(at, 'Reading link points to a missing table row.');
      }
    }
    textList(v.leavesOut, at, 'leavesOut');
    textList(v.notVerified, at, 'notVerified');
    if (v.facets != null && (typeof v.facets !== 'object' || Array.isArray(v.facets) || !Object.keys(v.facets).every((k) => k.trim() !== '') || !Object.values(v.facets).every(isStr))) fail(at, '"facets" must map each filter name to one string value.');
    const unique = (items, key, label) => {
      const seen = new Set();
      items.forEach((it, i) => {
        if (it?.[key] == null) return;
        if (seen.has(it[key])) fail(at, `${label} ${key} ${JSON.stringify(it[key])} is used twice (item ${i + 1}).`);
        seen.add(it[key]);
      });
      return seen;
    };
    const ends = (items, ids, label) => items.forEach((it, i) => {
      for (const end of ['from', 'to']) if (!ids.has(it?.[end])) fail(at, `${label} ${i + 1}: "${end}" names "${it?.[end]}", which is not in this view.`);
    });

    if (v.kind === 'structure') {
      const nodes = asList(v.nodes);
      const groups = asList(v.groups);
      if (v.uml) {
        if (groups.length) fail(at, 'Use a separate boundary view for groups.');
        nodes.forEach((n, i) => {
          if (!Array.isArray(n?.members) || !n.members.every((m) => isStr(m) && !/[{}\r\n;]/.test(m))) fail(at, 'Give node ' + (i + 1) + ' an array of single-line members.');
        });
        for (const link of asList(v.links)) {
          if (!['..>', '-->', '*--', 'o--', '--|>', '..|>'].includes(link?.relation)) fail(at, 'Give each UML link a valid relation.');
        }
      }
      if (!nodes.length) fail(at, '"nodes" must be a non-empty list.');
      if (nodes.length > MAX_BOXES) fail(at, `${nodes.length} nodes; a structure view holds at most ${MAX_BOXES}. Split it into an overview and one detail view for each part, and show the calls between parts in the overview.`);
      groups.forEach((g, i) => need(g, `${at} group ${i + 1}`, [['id', isStr, 'a string'], ['label', isStr, 'a string']]));
      const groupIds = unique(groups, 'id', 'group');
      nodes.forEach((n, i) => {
        const w = `${at} node ${i + 1}`;
        need(n, w, [['id', isStr, 'a string'], ['n', isInt, 'a whole number'], ['label', isStr, 'a string'], ['job', isStr, 'a string']]);
        if (n?.state != null && !STATES.includes(n.state)) fail(w, `"state" is "${n.state}"; use one of ${STATES.join(', ')}.`);
        if (n?.group != null && !groupIds.has(n.group)) fail(w, `"group" names "${n.group}", which is not in "groups".`);
        if (n?.detail != null && (!views.has(n.detail) || n.detail === id)) fail(w, `"detail" names "${n.detail}", which is not another view in the file.`);
      });
      const ids = unique(nodes, 'id', 'node');
      unique(nodes, 'n', 'node');
      asList(v.links).forEach((l, i) => need(l, `${at} link ${i + 1}`, [['label', isStr, 'a string (what passes along it)']]));
      ends(asList(v.links), ids, 'link');
    } else if (v.kind === 'sequence') {
      const actors = asList(v.actors);
      actors.forEach((a, i) => need(a, `${at} actor ${i + 1}`, [['id', isStr, 'a string'], ['label', isStr, 'a string']]));
      const ids = unique(actors, 'id', 'actor');
      const steps = asList(v.steps);
      if (!steps.length) fail(at, '"steps" must be a non-empty list.');
      steps.forEach((s, i) => need(s, `${at} step ${i + 1}`, [['n', isInt, 'a whole number'], ['label', isStr, 'a string']]));
      unique(steps, 'n', 'step');
      ends(steps, ids, 'step');
    } else if (v.kind === 'states') {
      const states = asList(v.states);
      if (!states.length) fail(at, '"states" must be a non-empty list.');
      if (states.length > MAX_BOXES) fail(at, `${states.length} states; a states view holds at most ${MAX_BOXES}. Split it into an overview and one detail view for each part.`);
      states.forEach((s, i) => need(s, `${at} state ${i + 1}`, [['id', isStr, 'a string'], ['n', isInt, 'a whole number'], ['label', isStr, 'a string'], ['what', isStr, 'a string']]));
      const ids = unique(states, 'id', 'state');
      unique(states, 'n', 'state');
      if (!ids.has(v.start)) fail(at, `"start" names "${v.start}", which is not a state in this view.`);
      const trans = asList(v.transitions);
      trans.forEach((t, i) => need(t, `${at} transition ${i + 1}`, [['event', isStr, 'a string']]));
      ends(trans, ids, 'transition');
      if (trans.length > 20) warnings.push(`${at}: ${trans.length} transitions; a states view holds about 20.`);
    } else if (v.kind === 'table') {
      need(v, at, [['columns', (c) => Array.isArray(c) && c.length > 0 && c.every(isStr), 'a non-empty list of strings'], ['rows', Array.isArray, 'a list']]);
      const width = asList(v.columns).length;
      asList(v.rows).forEach((r, i) => {
        if (!Array.isArray(r) || r.length !== width || !r.every((c) => typeof c === 'string' || typeof c === 'number')) fail(at, `row ${i + 1} must be a list of ${width} strings, one per column.`);
      });
      if (v.keepTogether != null && typeof v.keepTogether !== 'boolean') fail(at, '"keepTogether" must be a boolean.');
      if (v.stateColumn != null && !(isInt(v.stateColumn) && v.stateColumn >= 0 && v.stateColumn < width)) fail(at, `"stateColumn" must be a column index from 0 to ${width - 1}.`);
    } else if (v.kind === 'decisions') {
      const choices = asList(v.choices);
      if (!choices.length) fail(at, '"choices" must be a non-empty list.');
      unique(choices, 'n', 'choice');
      choices.forEach((c, i) => {
        const w = `${at} choice ${i + 1}`;
        need(c, w, [['n', isInt, 'a whole number'], ['question', isStr, 'a string'], ['options', (o) => Array.isArray(o) && o.length > 0, 'a non-empty list']]);
        const opts = asList(c?.options);
        opts.forEach((o, oi) => need(o, `${w} option ${oi + 1}`, [['key', isStr, 'a string'], ['text', isStr, 'a string']]));
        if (desk && (c.after || opts.length < 2)) fail(w, 'Review choices need at least two alternatives and no gate.');
        const keys = new Set();
        opts.forEach((o) => { if (keys.has(o?.key)) fail(w, `option key "${o.key}" is used twice.`); keys.add(o?.key); });
        if (c?.pick != null && !keys.has(c.pick)) fail(w, `"pick" is "${c.pick}", which is not an option key.`);
        if (c?.after != null) {
          const earlier = choices.slice(0, i).find((e) => e?.n === c.after.choice);
          if (!earlier) fail(w, `"after.choice" is ${JSON.stringify(c.after.choice)}, which is not an earlier choice.`);
          else if (!asList(earlier.options).some((o) => o?.key === c.after.option)) fail(w, `"after.option" is "${c.after.option}", which is not an option of choice ${earlier.n}.`);
        }
      });
    } else if (v.kind === 'list') {
      if (!Array.isArray(v.items) || !v.items.length || !v.items.every(isStr)) fail(at, '"items" must be a non-empty list of strings.');
    }
  }
  return { errors, warnings };
}

const ENTITY = { '"': '#quot;', '#': '#35;', ';': '#59;', '<': '#lt;', '>': '#gt;', '&': '#amp;', '`': '#96;', '|': '#124;', '{': '#123;', '}': '#125;' };
// Mermaid 11 reads a label that starts with "1. " as a Markdown list and prints "Unsupported markdown: list".
const esc = (s) => String(s).replace(/\s+/g, ' ').trim().replace(/^(\d+)\.(\s)/, '($1)$2').replace(/["#;<>&`|{}]/g, (c) => ENTITY[c]);
const idMap = (items, prefix) => Object.fromEntries(items.map((it, i) => [it.id, `${prefix}${i + 1}`]));

function structureMermaid(v) {
  const mid = idMap(v.nodes, 'n');
  if (v.uml) {
    const lines = ['classDiagram'];
    for (const n of v.nodes) {
      lines.push(`  class ${mid[n.id]}["${esc(n.label)}"] {`, ...n.members.map((m) => '    ' + esc(m).replace(/^#35;/, '#')), '  }');
    }
    for (const l of v.links || []) lines.push(`  ${mid[l.from]} ${l.relation} ${mid[l.to]} : ${esc(l.label)}`);
    return { mermaid: lines.join('\n'), mid };
  }
  const box = (n) => `${mid[n.id]}["(${n.n}) ${esc(n.label)}${n.state ? ` [${n.state}]` : ''}<br/>${esc(n.job)}"]`;
  const lines = ['flowchart TB'];
  (v.groups || []).forEach((g, gi) => {
    const inside = v.nodes.filter((n) => n.group === g.id);
    if (!inside.length) return;
    lines.push(`  subgraph g${gi + 1}["${esc(g.label)}"]`, ...inside.map((n) => `    ${box(n)}`), '  end');
  });
  v.nodes.filter((n) => !n.group).forEach((n) => lines.push(`  ${box(n)}`));
  (v.links || []).forEach((l) => lines.push(`  ${mid[l.from]} ${l.stated === false ? '-.->' : '-->'}|"${esc(l.label)}"| ${mid[l.to]}`));
  return { mermaid: lines.join('\n'), mid };
}

function sequenceMermaid(v) {
  const mid = idMap(v.actors, 'a');
  const lines = ['sequenceDiagram', ...v.actors.map((a) => `  participant ${mid[a.id]} as ${esc(a.label)}`)];
  v.steps.forEach((s) => lines.push(`  ${mid[s.from]}->>${mid[s.to]}: (${s.n}) ${esc(s.label)}${s.stated === false ? ' (not stated)' : ''}`));
  return { mermaid: lines.join('\n'), mid };
}

const transitionText = (t) => `${esc(t.event)}${t.guard ? ` [${esc(t.guard)}]` : ''}`;

function statesMermaid(v) {
  const mid = idMap(v.states, 's');
  const mark = (s) => [s.id === v.start && 'start', s.end && 'end'].filter(Boolean).join(', ');
  const lines = ['flowchart TB'];
  v.states.forEach((s) => {
    const text = `(${s.n}) ${esc(s.label)}${mark(s) ? `<br/>${mark(s)}` : ''}`;
    lines.push(s.end ? `  ${mid[s.id]}(["${text}"])` : `  ${mid[s.id]}["${text}"]`);
  });
  (v.transitions || []).forEach((t) => lines.push(`  ${mid[t.from]} ${t.stated === false ? '-.->' : '-->'}|"${transitionText(t)}"| ${mid[t.to]}`));
  const src = ['stateDiagram-v2', ...v.states.map((s) => `  state "(${s.n}) ${esc(s.label)}" as ${mid[s.id]}`), `  [*] --> ${mid[v.start]}`];
  (v.transitions || []).forEach((t) => src.push(`  ${mid[t.from]} --> ${mid[t.to]} : ${transitionText(t)}${t.stated === false ? ' (not stated)' : ''}`));
  v.states.filter((s) => s.end).forEach((s) => src.push(`  ${mid[s.id]} --> [*]`));
  return { mermaid: lines.join('\n'), mermaidSource: src.join('\n'), mid };
}

function unstated(v) {
  const num = (items, id) => items.find((x) => x.id === id);
  const name = (x) => `(${x.n}) ${x.label}`;
  const why = (x) => (x.stated === false ? 'No source states it' : 'No source is given');
  const open = (items) => (items || []).filter((x) => x.stated === false || !x.source);
  if (v.kind === 'structure') return open(v.links).map((l) => `${why(l)}: link ${name(num(v.nodes, l.from))} to ${name(num(v.nodes, l.to))}, ${l.label}`);
  if (v.kind === 'sequence') return open(v.steps).map((s) => `${why(s)}: step ${s.n}, ${s.label}`);
  if (v.kind === 'states') return open(v.transitions).map((t) => `${why(t)}: transition ${name(num(v.states, t.from))} to ${name(num(v.states, t.to))}, ${t.event}`);
  return [];
}

function legend(v) {
  if (v.uml) return 'UML class diagram. See the table for roles, changes and sources.';
  const dashed = (items) => (items || []).some((x) => x.stated === false);
  if (v.kind === 'structure') return `(n) is the part's number in the table; [state] after a name marks its state.${dashed(v.links) ? ' A dashed arrow is a link no source states.' : ''}`;
  if (v.kind === 'sequence') return `(n) is the step number in the list.${dashed(v.steps) ? ' A step ending in "(not stated)" is one no source states.' : ''}`;
  if (v.kind === 'states') return `(n) is the state number in the list; "start" marks where it begins, a rounded box with "end" a final state.${dashed(v.transitions) ? ' A dashed arrow is a transition no source states.' : ''}`;
  return null;
}

function prepare(data) {
  const out = structuredClone(data);
  if (data.layout === 'review-desk') out.reviewId = createHash('sha256').update(JSON.stringify(data)).digest('hex');
  for (const s of out.sections) for (const v of s.views) {
    if (v.kind === 'structure') {
      Object.assign(v, structureMermaid(v));
      if (v.uml) {
        for (const n of v.nodes) n.job = [n.job, ...n.members].join(' · ');
        for (const l of v.links || []) l.label = l.relation + ' ' + l.label;
      }
    }
    if (v.kind === 'sequence') Object.assign(v, sequenceMermaid(v));
    if (v.kind === 'states') Object.assign(v, statesMermaid(v));
    v.leavesOut = asList(v.leavesOut);
    v.notVerified = [...asList(v.notVerified), ...unstated(v)];
    const l = legend(v);
    if (l) v.legend = l;
  }
  return out;
}

const cell = (s) => String(s ?? '').replace(/\s+/g, ' ').replace(/\|/g, '\\|');
const mdTable = (head, rows) => [`| ${head.map(cell).join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(cell).join(' | ')} |`)].join('\n');

function guideView(v, desk) {
  const md = desk ? [`### ${cell(v.title)}`, '', cell(v.summary), ''] : [`### ${cell(v.question)}`, ''];
  if (desk && v.context) md.splice(2, 0, cell(v.context), '');
  if (desk && v.follow?.length) md.push(v.follow.map((link) => '[' + cell(link.label) + '](index.html#v-' + link.view + (link.row == null ? '' : '/row-' + link.row) + ')').join(' · '), '');
  const facets = Object.entries(v.facets || {});
  if (!desk && facets.length) md.push(facets.map(([k, x]) => `${k}: ${x}`).join(' · '), '');
  if (v.mermaid) md.push('```mermaid', v.mermaidSource || v.mermaid, '```', '', `Legend: ${v.legend}`, '');
  const byId = (items, id) => items.find((x) => x.id === id);
  if (v.kind === 'structure') {
    md.push(mdTable(['#', 'Part', 'Job', 'State', 'Group', 'Source', 'Detail'], v.nodes.map((n) => [n.n, n.label, n.job, n.state, byId(v.groups || [], n.group)?.label, n.source, n.detail])));
    if (v.links?.length) md.push('', mdTable(['From', 'To', 'What passes', 'Source'], v.links.map((l) => [`(${byId(v.nodes, l.from).n})`, `(${byId(v.nodes, l.to).n})`, l.label + (l.stated === false ? ' (not stated)' : ''), l.source])));
  } else if (v.kind === 'sequence') {
    v.steps.forEach((s) => md.push(`${s.n}. ${byId(v.actors, s.from).label} to ${byId(v.actors, s.to).label}: ${s.label}${s.stated === false ? ' (not stated)' : ''}${s.source ? ` (${s.source})` : ''}`));
  } else if (v.kind === 'states') {
    md.push(mdTable(['#', 'State', 'What', 'Source'], v.states.map((s) => [s.n, s.label + (s.id === v.start ? ' (start)' : '') + (s.end ? ' (end)' : ''), s.what, s.source])));
    if (v.transitions?.length) md.push('', mdTable(['From', 'Event', 'Guard', 'To', 'Source'], v.transitions.map((t) => [`(${byId(v.states, t.from).n})`, t.event + (t.stated === false ? ' (not stated)' : ''), t.guard, `(${byId(v.states, t.to).n})`, t.source])));
  } else if (v.kind === 'table') {
    md.push(mdTable(v.columns, v.rows));
  } else if (v.kind === 'decisions') {
    const rows = [];
    v.choices.forEach((c) => c.options.forEach((o, i) => rows.push([
      i === 0 ? (desk ? v.id + '/' + c.n : c.n) : '', i === 0 ? c.question + (c.after ? ` (only if ${c.after.choice} = ${c.after.option})` : '') : '',
      `${o.key}. ${o.text}`, o.follows, c.pick === o.key ? 'Recommended' : '',
    ])));
    md.push(mdTable(['#', 'Choice', 'Option', 'What follows', 'Pick'], rows));
  } else if (v.kind === 'list') {
    v.items.forEach((it, i) => md.push(`${v.ordered ? `${i + 1}.` : '-'} ${it}`));
  }
  const bullets = (items, none) => (items.length ? items.map((x) => `- ${x}`) : [none]);
  if (!desk || v.leavesOut.length) md.push('', '**Leaves out**', '', ...bullets(v.leavesOut, 'Not stated.'));
  if (!desk || v.notVerified.length) md.push('', '**Not verified**', '', ...bullets(v.notVerified, 'None.'));
  md.push('');
  return md.join('\n');
}

function guide(data) {
  const md = [`# ${data.title}`, ''];
  if (data.scope) md.push(`Scope: ${data.scope}`, '');
  for (const s of data.sections) {
    md.push(`## ${s.title}`, '');
    if (s.text) md.push(s.text, '');
    for (const v of s.views) md.push(guideView(v, data.layout === 'review-desk'));
  }
  return md.join('\n');
}

function page(data, template, artifact) {
  const htmlEsc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // "<" as < keeps a value like "</script>" from closing the data block; the function form keeps "$&" in data literal.
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  const fragment = template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${htmlEsc(data.title)}</title>`)
    .replace(DATA_MARK, () => json);
  if (artifact) return fragment;
  const cut = fragment.lastIndexOf('</style>') + '</style>'.length;
  return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n${fragment.slice(0, cut)}\n</head>\n<body>\n${fragment.slice(cut)}\n</body>\n</html>\n`;
}

function main() {
  const args = readArgs(process.argv.slice(2));
  if (args.error) { console.error(args.error); return 2; }
  let data;
  try { data = JSON.parse(readFileSync(args.data, 'utf8')); } catch (e) { console.error(`${args.data}: cannot read the file as JSON: ${e.message}`); return 1; }
  const { errors, warnings } = check(data);
  warnings.forEach((w) => console.error(`warning: ${w}`));
  if (errors.length) {
    errors.forEach((e) => console.error(`error: ${e}`));
    console.error(`${errors.length} problem(s) in ${args.data}. Nothing was written.`);
    return 1;
  }
  const here = dirname(fileURLToPath(import.meta.url));
  const template = readFileSync(join(here, 'page.html'), 'utf8')
    .replace('/*REVIEW_UI*/', () => data.layout === 'review-desk' ? readFileSync(join(here, 'feedback.js'), 'utf8') : 'const feedback = null;')
    .replace('<!--THEME-->', () => readFileSync(join(here, '../../../shared/theme.html'), 'utf8'));
  if (!template.includes(DATA_MARK)) { console.error(`page.html has no ${DATA_MARK} placeholder.`); return 1; }
  const prepared = prepare(data);
  const html = page(prepared, template, args.artifact);
  const md = guide(prepared);
  const out = resolve(args.out);
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'index.html'), html);
  writeFileSync(join(out, 'guide.md'), md);
  console.log(`Wrote ${join(out, 'index.html')} and ${join(out, 'guide.md')}.`);
  return 0;
}

process.exitCode = main();
