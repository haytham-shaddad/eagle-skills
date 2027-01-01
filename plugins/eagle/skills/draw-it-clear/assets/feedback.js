const feedback = (() => {
  const key = 'eagle.review.v1.' + data.reviewId;
  const targets = new Map();
  const entries = new Map();
  const notice = h('p', { class: 'hint', role: 'status' });
  const open = h('button', { type: 'button', class: 'review-open', onclick: () => { summarize(); dialog.showModal(); } });
  const mine = h('div');
  const comparison = h('div');
  const error = h('p', { role: 'alert' });
  const button = (text, onclick) => h('button', { type: 'button', text, onclick });
  const pack = () => JSON.stringify({
    reviewId: data.reviewId, title: data.title, scope: data.scope,
    preferences: [...entries].map(([id, entry]) => ({ id, subject: targets.get(id).label, preference: targets.get(id).options[entry.vote], ...entry })),
  }, null, 2);

  let stored;
  function save() {
    open.textContent = `My review · ${entries.size}`;
    try {
      if (localStorage.getItem(key) !== stored) {
        notice.textContent = 'Feedback changed elsewhere. This tab is unsaved. Export before reloading.';
        return;
      }
      const next = entries.size ? pack() : null;
      if (next) localStorage.setItem(key, next);
      else localStorage.removeItem(key);
      stored = next;
      notice.textContent = entries.size ? 'Saved in this browser' : 'Personal feedback';
    } catch {
      notice.textContent = 'Storage unavailable. Export before leaving.';
    }
  }

  function register(v, suffix, label, choice) {
    const id = v.id + '/' + suffix;
    const note = h('textarea', { rows: 2, placeholder: 'Add a comment…', 'aria-label': 'Comment on ' + label });
    const details = h('details', { class: 'review-note' }, h('summary', { text: 'Comment' }), note);
    const other = h('input', { type: 'text', placeholder: 'Your alternative', 'aria-label': 'Your alternative for ' + label, hidden: true });
    const radios = [];
    const otherIndex = choice?.options.length;
    const options = choice ? [...choice.options.map(o => o.text), 'Other', 'Defer'] : [];
    const refresh = () => {
      const entry = entries.get(id);
      for (const [i, radio] of radios.entries()) radio.checked = entry?.vote === i;
      other.hidden = !choice || entry?.vote !== otherIndex;
      other.value = entry?.alternative || '';
      note.value = entry?.note || '';
      details.firstChild.textContent = note.value ? 'Edit comment' : 'Comment';
    };
    const update = () => {
      const vote = radios.findIndex(r => r.checked);
      const entry = {};
      if (vote >= 0) entry.vote = vote;
      if (choice && vote === otherIndex) entry.alternative = other.value;
      if (note.value.trim()) entry.note = note.value;
      if (Object.keys(entry).length) entries.set(id, entry);
      else entries.delete(id);
      details.firstChild.textContent = entry.note ? 'Edit comment' : 'Comment';
      save();
    };
    note.addEventListener('input', update);
    other.addEventListener('input', update);
    targets.set(id, { v, label, options, otherIndex, refresh, jump: () => {
      dialog.close();
      goTo(v.id);
      details.open = true;
      note.focus();
      details.scrollIntoView({ block: 'center' });
    } });
    if (!choice) return details;

    const fields = options.map((text, i) => {
      const opt = choice.options[i];
      const input = h('input', { type: 'radio', name: id, id: id + '/' + i, autocomplete: 'off', onchange: () => {
        other.hidden = i !== otherIndex;
        update();
      } });
      radios.push(input);
      return h('div', { class: 'option' }, input,
        h('label', { for: input.id }, text, opt && opt.key === choice.pick ? [' ', h('span', { class: 'mark current', text: 'recommended' })] : null),
        opt?.follows ? h('div', { class: 'follows', text: opt.follows }) : null);
    });
    return h('fieldset', null, h('legend', { text: label }), fields, other,
      h('div', { class: 'row' }, button('Clear vote', () => {
        radios.forEach(r => { r.checked = false; });
        other.hidden = true;
        other.value = '';
        update();
      })), details);
  }

  function comments(v) {
    const names = new Map((v.nodes || v.states || v.actors || []).map(x => [x.id, x.label]));
    const paths = v.links || v.transitions || v.steps || [];
    const labels = [
      ...(v.nodes || v.states || []).map(named),
      ...paths.map((x, i) => `(${x.n ?? i + 1}) ${names.get(x.from)} → ${names.get(x.to)} · ${x.label || x.event}${x.guard ? ' [' + x.guard + ']' : ''}`),
      ...(v.rows || []).map((row, i) => `Row ${i + 1} · ${row[0]}`),
      ...(v.items || []),
    ];
    const notes = [v.title, ...labels].map((label, i) => register(v, 'note-' + i, label));
    const select = h('select', { 'aria-label': 'Comment target', onchange: () => show(select.selectedIndex) },
      [v.title, ...labels].map((text, i) => h('option', { text: i ? text : 'Whole view' })));
    function show(index) {
      notes.forEach((note, i) => { note.hidden = i !== index; });
      select.selectedIndex = index;
    }
    notes.forEach((note, i) => {
      const target = targets.get(v.id + '/note-' + i);
      const jump = target.jump;
      target.jump = () => { show(i); jump(); };
    });
    show(0);
    return h('div', { class: 'review-comments' }, labels.length ? select : null, notes);
  }

  function parse(raw) {
    const file = JSON.parse(raw);
    if (file?.reviewId !== data.reviewId || file.title !== data.title || file.scope !== data.scope || !Array.isArray(file.preferences)) throw Error('Use feedback exported from this exact review.');
    const result = new Map();
    for (const entry of file.preferences) {
      const target = targets.get(entry?.id);
      const vote = entry?.vote;
      if (!target || result.has(entry.id) || entry.subject !== target.label ||
          entry.preference !== target.options[vote] ||
          (vote !== undefined && (!Number.isInteger(vote) || vote < 0 || vote >= target.options.length)) ||
          (entry.note !== undefined && typeof entry.note !== 'string') ||
          (vote !== undefined && vote === target.otherIndex ? typeof entry.alternative !== 'string' : entry.alternative !== undefined) ||
          (vote === undefined && !entry.note?.trim())) throw Error('Invalid feedback entry.');
      result.set(entry.id, { vote, note: entry.note, alternative: entry.alternative });
    }
    return result;
  }

  function restore(values) {
    for (const [id, entry] of values) entries.set(id, entry);
    for (const target of targets.values()) target.refresh();
    open.textContent = `My review · ${entries.size}`;
  }

  function summary(values) {
    const list = h('div', { class: 'review-list' });
    if (!values.size) list.append('No feedback yet.');
    for (const [id, entry] of values) {
      const target = targets.get(id);
      list.append(h('section', null, button(target.v.title, target.jump),
        h('p', { text: target.label }),
        entry.vote !== undefined ? h('strong', { text: [target.options[entry.vote], entry.alternative].filter(Boolean).join(' · ') }) : null,
        entry.note ? h('p', { text: entry.note }) : null));
    }
    return list;
  }

  function download() {
    const url = URL.createObjectURL(new Blob([pack()], { type: 'application/json' }));
    h('a', { href: url, download: 'review-' + data.reviewId.slice(0, 10) + '.json' }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const file = h('input', { type: 'file', accept: '.json', 'aria-label': 'Open feedback file', onchange: async () => {
    const upload = file.files[0];
    if (!upload) return;
    file.value = '';
    comparison.replaceChildren();
    error.textContent = '';
    try {
      const values = parse(await upload.text());
      comparison.append(h('h3', { text: 'Separate feedback · ' + upload.name }), summary(values),
        button('Restore as mine on an empty desk', () => {
          if (entries.size) { error.textContent = 'Existing preferences kept. Restore only on an empty desk.'; return; }
          restore(values);
          save();
          summarize();
        }), button('Close comparison', () => comparison.replaceChildren()));
    } catch (e) { error.textContent = 'Cannot open feedback. ' + e.message; }
  } });
  function summarize() {
    error.textContent = '';
    status.textContent = notice.textContent;
    mine.replaceChildren(summary(entries));
    dialog.querySelector('textarea').value = pack();
  }
  const status = h('p', { class: 'hint' });
  const dialog = h('dialog', { class: 'review-summary', 'aria-label': 'My review' },
    h('div', { class: 'row' }, h('h2', { text: 'My review' }), button('Close', () => dialog.close())),
    h('p', { class: 'hint', text: 'Personal preferences only. Nothing posts to the PR. Export includes your notes, choices and the review scope.' }),
    h('div', { class: 'row' }, button('Export feedback', download), button('Compare or restore', () => file.click())),
    h('details', null, h('summary', { text: 'Show JSON for manual copy' }), h('textarea', { readonly: true, rows: 4, 'aria-label': 'Feedback JSON', onfocus: e => e.target.select() })),
    status, error, mine, comparison);
  file.hidden = true;
  dialog.append(file);
  function mount(rail) {
    rail.append(open, notice);
    document.body.append(dialog);
    try {
      const initial = localStorage.getItem(key);
      restore(initial ? parse(initial) : []);
      stored = initial;
      notice.textContent = stored ? 'Saved in this browser' : 'Personal feedback';
    } catch {
      open.textContent = 'My review';
      notice.textContent = 'Cannot load storage. Export before leaving.';
    }
  }
  function focusTarget(v, id) {
    const select = document.getElementById('v-' + v.id).querySelector('.review-comments select');
    select.selectedIndex = (v.nodes || v.states).findIndex(x => x.id === id) + 1;
    select.dispatchEvent(new Event('change'));
  }
  return { mount, comments, focusTarget, decisions: v => ({ facts: v.choices.map(c => register(v, 'choice-' + c.n, c.n + '. ' + c.question, c)) }) };
})();
