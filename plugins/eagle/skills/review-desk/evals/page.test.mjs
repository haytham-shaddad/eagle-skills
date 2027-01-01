import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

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
