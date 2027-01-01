import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { toTokens } from '../../draw-it-clear/assets/draw.mjs';

const builder = fileURLToPath(new URL('../../draw-it-clear/assets/build.mjs', import.meta.url));
const sample = () => JSON.parse(readFileSync(new URL('workshop.json', import.meta.url)));

function render(t, data, ...args) {
  const dir = mkdtempSync(join(tmpdir(), 'review-desk-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const input = join(dir, 'input.json');
  writeFileSync(input, JSON.stringify(data));
  const result = spawnSync(process.execPath, [builder, input, '--out', dir, ...args], { encoding: 'utf8' });
  const html = join(dir, 'index.html');
  if (result.status !== 0) {
    assert.equal(existsSync(html), false);
    throw Error(result.stderr);
  }
  const page = readFileSync(html, 'utf8');
  const model = JSON.parse(page.match(/id="page-data">(.+?)<\/script>/s)[1]);
  return { model, markdown: readFileSync(join(dir, 'guide.md'), 'utf8') };
}

test('portable source, accessible signatures and review identity follow the same input', t => {
  const data = sample();
  data.sections[0].views.find(v => v.uml).nodes[0].members.push("#Prepare() void");
  const { model, markdown } = render(t, data);
  assert.ok(model.reviewId);
  assert.match(markdown, /    #Prepare\(\) void/);
  assert.match(markdown, /names\/1/);
  assert.match(markdown, /risk\/1/);
  assert.match(markdown, /classDiagram[\s\S]*\+Run\(Job\) Task[\s\S]*n1 \.\.> n2 : reads/);
  assert.match(markdown, /Worker class · \+Run\(Job\) Task/);
  assert.equal(render(t, data, '--artifact').model.reviewId, model.reviewId);
  data.sections[1].views[1].choices[0].options.reverse();
  assert.notEqual(render(t, data).model.reviewId, model.reviewId);
  const next = sample();
  const original = render(t, next).model.reviewId;
  next.scope += ' · iteration 4';
  assert.notEqual(render(t, next).model.reviewId, original);
});

function renderAmp(t, data, visuals) {
  const dir = mkdtempSync(join(tmpdir(), 'review-desk-amp-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const input = join(dir, 'input.json');
  writeFileSync(input, JSON.stringify(data));
  const args = [builder, input, '--out', dir, '--target', 'amp'];
  if (visuals) { writeFileSync(join(dir, 'visuals.json'), JSON.stringify(visuals)); args.push('--visuals', join(dir, 'visuals.json')); }
  const result = spawnSync(process.execPath, args, { encoding: 'utf8' });
  if (result.status !== 0) {
    assert.equal(existsSync(join(dir, 'amp.md')), false);
    throw Error(result.stderr);
  }
  const read = name => readFileSync(join(dir, name), 'utf8');
  return { doc: read('amp.md'), diagrams: read('diagrams.md'), order: JSON.parse(read('diagrams.json')) };
}

test('drawn diagrams take their colours from Amp theme tokens', () => {
  const svg = '<svg><style>#s .node{fill:#a00010;stroke:#A00020;color:#a00030}.e{stroke:hsl(342, 100%, 31.3725%)}.l{background:rgba(160, 0, 16, 0.5)}.m{fill:rgb(160 0 64 / 50%)}.k{fill:#123456}</style><rect fill="#a00040" style="stroke:#a00020"/><text>reply #a00010 now</text></svg>';
  assert.equal(toTokens(svg), '<svg><style>#s .node{fill:var(--background);stroke:var(--border);color:var(--foreground)}.e{stroke:var(--foreground)}.l{background:color-mix(in srgb, var(--background) 50%, transparent)}.m{fill:color-mix(in srgb, var(--muted-foreground) 50%, transparent)}.k{fill:#123456}</style><rect fill="var(--muted-foreground)" style="stroke:var(--border)"/><text>reply #a00010 now</text></svg>');
});

test('the Amp document matches the reviewed example and lists diagrams in view order', t => {
  const expected = readFileSync(new URL('workshop.amp.md', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
  const { doc, diagrams, order } = renderAmp(t, sample());
  assert.equal(doc, expected);
  assert.deepEqual(order.map(v => v.id), ['boundary', 'turn', 'types', 'paths']);
  const boundary = sample().sections[0].views.find(v => v.id === 'boundary');
  assert.deepEqual(order[0], { id: 'boundary', title: boundary.title, summary: boundary.summary });
  assert.deepEqual([...diagrams.matchAll(/```mermaid\n(\w+)/g)].map(m => m[1]), ['flowchart', 'sequenceDiagram', 'classDiagram', 'flowchart']);
});

test('the Amp document embeds published visuals and links sources through fileLinks', t => {
  const data = sample();
  const names = data.sections[1].views.find(v => v.id === 'names').choices[0];
  names.source = 'src/Job.cs:2-9';
  names.options[1].text = 'Dispatch\n\n  Order';
  data.fileLinks = {
    'src/Job.cs:2': 'https://example.test/blob/15430f5/src/Job.cs#L2',
    'src/Dispatch.cs:39': 'https://user:secret@example.test/src/Dispatch.cs#L39',
  };
  data.sections[0].views.find(v => v.id === 'turn').id = 'constructor';
  data.sections[0].views.find(v => v.id === 'boundary').follow = [];
  const { doc } = renderAmp(t, data, { types: 'https://ampcode.com/artifacts/visuals/dispatch-types-1' });
  assert.match(doc, /!\[Dispatch types\]\(https:\/\/ampcode\.com\/artifacts\/visuals\/dispatch-types-1\)/);
  assert.doesNotMatch(doc, /classDiagram/);
  assert.match(doc, /```mermaid\nsequenceDiagram/);
  assert.doesNotMatch(doc, /native code/);
  assert.match(doc, /Source: \[src\/Job\.cs:2-9\]\(https:\/\/example\.test\/blob\/15430f5\/src\/Job\.cs#L2\)/);
  assert.match(doc, /Source: `src\/Dispatch\.cs:39`/);
  assert.match(doc, /\{\{dropdown:\*Undecided\|Keep Job\|Dispatch Order:blue\|Other\|Defer:gray\}\}/);
});

test('the Amp document keeps data text literal and its links whole', t => {
  const data = sample();
  const risk = data.sections[1].views.find(v => v.id === 'risk').choices[0];
  risk.question = 'Returns Task<Order> from src/__tests__ and Task~Order~ where {{dropdown:*Yes|No}} was pasted.';
  data.fileLinks = { [risk.source]: 'https://example.test/a b) [pwn](javascript:alert(1)' };
  data.sections[0].views.find(v => v.uml).links[0].label = 'reads: OrderId';
  data.sections[0].views.find(v => v.id === 'turn').steps[0].label = 'Enqueue into src/__tests__';
  const { doc, diagrams } = renderAmp(t, data, { types: 'https://ampcode.com/artifacts/visuals/x)y' });
  assert.match(doc, /Enqueue into src\/\\_\\_tests\\_\\_ \(/);
  assert.equal(doc.match(/\{\{dropdown:/g).length, 2);
  assert.match(doc, /Returns Task\\<Order> from src\/\\_\\_tests\\_\\_ and Task\\~Order\\~ where \\\{\\\{dropdown:\\\*Yes\\\|No\\\}\\\} was pasted\./);
  assert.match(doc, /\]\(https:\/\/example\.test\/a%20b%29%20\[pwn\]%28javascript:alert%281%29\)\n/);
  assert.match(doc, /\]\(https:\/\/ampcode\.com\/artifacts\/visuals\/x%29y\)\n/);
  assert.match(diagrams, / : reads#58; OrderId\n/);
});

test('the Amp target requires evidence and safe option text, and HTML does not', t => {
  for (const field of ['source', 'searched', 'settle']) {
    const data = sample();
    delete data.sections[1].views.find(v => v.id === 'risk').choices[0][field];
    assert.throws(() => renderAmp(t, data), new RegExp(`"${field}" is required`));
    if (field === 'settle') assert.ok(render(t, data).model.reviewId);
  }
  for (const text of ['Job | null', 'List*', 'Map{K}', 'Defer', 'Undecided', 'other', 'Status:red', 'Go:green', 'keep job']) {
    const data = sample();
    data.sections[1].views.find(v => v.id === 'names').choices[0].options[1].text = text;
    assert.throws(() => renderAmp(t, data), /can't be a dropdown option/, text);
  }
  const page = sample();
  delete page.layout;
  assert.throws(() => renderAmp(t, page), /only for a review desk/);
});

test('the Amp target refuses visuals it cannot place safely', t => {
  for (const visuals of [{ core: 'https://ampcode.com/a' }, { types: 'http://ampcode.com/a' }, { types: 'https://u:p@ampcode.com/a' }, { types: 7 }]) {
    assert.throws(() => renderAmp(t, sample(), visuals), /not a diagram view|https URL/, JSON.stringify(visuals));
  }
  const result = spawnSync(process.execPath, [builder, 'x.json', '--target', 'amp', '--out', tmpdir(), '--visuals'], { encoding: 'utf8' });
  assert.equal(result.status, 2);
  assert.match(result.stderr, /--visuals needs a value/);
  const clash = sample();
  clash.sections.flatMap(s => s.views).find(v => v.id === 'paths').id = 'Turn';
  assert.throws(() => renderAmp(t, clash), /"Turn" differs from another only by case/);
});

test('reject broken evidence and gated preferences before publishing a page', t => {
  const data = sample();
  const views = data.sections.flatMap(s => s.views);
  views.find(v => v.uml).links[0].relation = 'unknown';
  views[0].follow[0].view = 'missing';
  views.find(v => v.choices).choices[0].after = { choice: 9, option: 'b' };
  assert.throws(() => render(t, data), error => {
    for (const message of [/reading link/, /UML link/, /no gate/]) assert.match(error.message, message);
    return true;
  });
});
