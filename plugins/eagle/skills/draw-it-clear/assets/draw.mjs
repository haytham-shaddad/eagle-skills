#!/usr/bin/env node
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const MMDC = '@mermaid-js/mermaid-cli@11.17.1';
const SETTLE_MS = 10000;
const LIMIT_MS = 15 * 60 * 1000;

const ROLES = {
  '#a00010': ['--background', ['background', 'mainBkg', 'primaryColor', 'secondaryColor', 'tertiaryColor', 'edgeLabelBackground', 'clusterBkg', 'actorBkg', 'labelBoxBkgColor']],
  '#a00020': ['--border', ['primaryBorderColor', 'secondaryBorderColor', 'tertiaryBorderColor', 'nodeBorder', 'clusterBorder', 'actorBorder', 'labelBoxBorderColor', 'noteBorderColor', 'activationBorderColor']],
  '#a00030': ['--foreground', ['primaryTextColor', 'secondaryTextColor', 'tertiaryTextColor', 'textColor', 'titleColor', 'nodeTextColor', 'actorTextColor', 'signalTextColor', 'labelTextColor', 'loopTextColor', 'noteTextColor', 'classText']],
  '#a00040': ['--muted-foreground', ['lineColor', 'actorLineColor', 'signalColor', 'sequenceNumberColor']],
  '#a00050': ['--muted', ['noteBkgColor', 'activationBkgColor']],
};

const MERMAID = {
  theme: 'base',
  handDrawnSeed: 1,
  themeVariables: {
    darkMode: false,
    fontFamily: 'system-ui, sans-serif',
    fontSize: '16px',
    ...Object.fromEntries(Object.entries(ROLES).flatMap(([hex, [, names]]) => names.map((n) => [n, hex]))),
  },
};

const PAINT = /(<style[^>]*>)([\s\S]*?)(<\/style>)|(\s(?:style|fill|stroke|stop-color|flood-color|color)=")([^"]*)(")/g;
const COLOR = /(?<![\w-])(#[0-9a-f]{6}|rgba?\([^)]*\)|hsla?\([^)]*\))(?![\w-])/gi;

function rgba(literal) {
  const s = literal.toLowerCase();
  if (s[0] === '#') return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)).concat(1);
  const parts = s.slice(s.indexOf('(') + 1, -1).split(/[\s,/]+/).filter(Boolean);
  const [a, b, c] = parts.map(parseFloat);
  const alpha = parts[3] == null ? 1 : parseFloat(parts[3]) / (parts[3].endsWith('%') ? 100 : 1);
  if (s.startsWith('rgb')) return [a, b, c, alpha];
  const l = c / 100, k = (n) => (n + a / 30) % 12, m = (b / 100) * Math.min(l, 1 - l);
  return [0, 8, 4].map((n) => Math.round(255 * (l - m * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))))).concat(alpha);
}

const SENTINELS = new Map(Object.entries(ROLES).map(([hex, [token]]) => [rgba(hex).slice(0, 3).join(), token]));

const recolour = (css) => css.replace(COLOR, (literal) => {
  const [r, g, b, a] = rgba(literal);
  const token = SENTINELS.get([r, g, b].join());
  if (!token) return literal;
  return a >= 1 ? `var(${token})` : `color-mix(in srgb, var(${token}) ${Math.round(a * 100)}%, transparent)`;
});

export const toTokens = (svg) => svg.replace(PAINT, (...m) => m[1] ? m[1] + recolour(m[2]) + m[3] : m[4] + recolour(m[5]) + m[6]);

function visualPage(summary, svg) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<div class="ui-header"><div class="ui-title">${esc(summary)}</div></div>\n<style>.diagram { display: flex; justify-content: center; padding: 8px 0 16px; } .diagram svg { height: auto; }</style>\n<div class="diagram">${svg}</div>\n`;
}

function browser() {
  if (process.env.PUPPETEER_EXECUTABLE_PATH) return process.env.PUPPETEER_EXECUTABLE_PATH;
  const pf = [process.env['ProgramFiles(x86)'], process.env.ProgramFiles, process.env.LOCALAPPDATA].filter(Boolean);
  const candidates = {
    win32: pf.flatMap((p) => [join(p, 'Microsoft/Edge/Application/msedge.exe'), join(p, 'Google/Chrome/Application/chrome.exe')]),
    darwin: ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge', '/Applications/Chromium.app/Contents/MacOS/Chromium'],
    linux: ['/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/microsoft-edge'],
  }[process.platform] ?? [];
  return candidates.find((p) => existsSync(p));
}

function stop(child, profile) {
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    spawnSync('powershell', ['-NoProfile', '-Command', `Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.CommandLine -and $_.CommandLine.Contains('${profile.replace(/'/g, "''")}') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }`], { stdio: 'ignore' });
  } else {
    try { process.kill(-child.pid, 'SIGKILL'); } catch {}
    spawnSync('pkill', ['-KILL', '-f', profile], { stdio: 'ignore' });
  }
}

// mmdc can stay running after its last output, whether it finished or failed on a diagram; once it has written
// something, stop it when nothing new appears for SETTLE_MS.
function runMmdc(cmd, args, work) {
  return new Promise((resolveRun) => {
    const child = spawn(cmd, args, { stdio: 'inherit', detached: process.platform !== 'win32', env: { ...process.env, PUPPETEER_SKIP_DOWNLOAD: '1' } });
    const started = Date.now();
    let seen = 0, changed = started;
    const timer = setInterval(() => {
      const count = readdirSync(work).filter((f) => f.startsWith('out')).length;
      if (count !== seen) { seen = count; changed = Date.now(); }
      if ((seen && Date.now() - changed > SETTLE_MS) || Date.now() - started > LIMIT_MS) {
        clearInterval(timer); stop(child, join(work, 'profile')); resolveRun(existsSync(join(work, 'out.md')) ? 0 : 1);
      }
    }, 500);
    child.on('error', (e) => { clearInterval(timer); resolveRun(e); });
    child.on('exit', (code) => { clearInterval(timer); resolveRun(code); });
  });
}

async function main() {
  const [dir, ...rest] = process.argv.slice(2);
  if (!dir || rest.length) { console.error('Usage: node draw.mjs DIR, where DIR holds diagrams.md and diagrams.json from build.mjs --target amp'); return 2; }
  const out = resolve(dir);
  let views;
  try { views = JSON.parse(readFileSync(join(out, 'diagrams.json'), 'utf8')); } catch (e) { console.error(`${join(out, 'diagrams.json')}: ${e.message}`); return 1; }
  const visuals = join(out, 'visuals');
  rmSync(visuals, { recursive: true, force: true });
  if (!views.length) { console.log('The desk has no diagrams.'); return 0; }
  const executablePath = browser();
  if (!executablePath) { console.error('No Chrome, Edge or Chromium found. Set PUPPETEER_EXECUTABLE_PATH to one, or publish the document without visuals.'); return 1; }
  const work = join(out, '.draw');
  rmSync(work, { recursive: true, force: true });
  mkdirSync(work, { recursive: true });
  const root = process.platform === 'linux' && process.getuid?.() === 0;
  writeFileSync(join(work, 'puppeteer.json'), JSON.stringify({ executablePath, headless: 'new', userDataDir: join(work, 'profile'), args: root ? ['--no-sandbox'] : [] }));
  writeFileSync(join(work, 'mermaid.json'), JSON.stringify(MERMAID));
  const args = ['-y', MMDC, '-i', join(out, 'diagrams.md'), '-o', join(work, 'out.md'), '-p', join(work, 'puppeteer.json'), '-c', join(work, 'mermaid.json'), '-b', 'transparent', '-q'];
  const [cmd, cmdArgs] = process.platform === 'win32' ? [process.execPath, [join(dirname(process.execPath), 'node_modules/npm/bin/npx-cli.js'), ...args]] : ['npx', args];
  const status = await runMmdc(cmd, cmdArgs, work);
  if (status instanceof Error) console.error(`mmdc failed: ${status.message}`);
  mkdirSync(visuals, { recursive: true });
  const missing = [];
  views.forEach(({ id, title, summary }, i) => {
    const svg = join(work, `out-${i + 1}.svg`);
    if (!existsSync(svg)) { missing.push(id); return; }
    writeFileSync(join(visuals, `${id}.html`), visualPage(summary, toTokens(readFileSync(svg, 'utf8'))));
    console.log(`${id}\t${title}\t${join(visuals, `${id}.html`)}`);
  });
  rmSync(work, { recursive: true, force: true });
  if (missing.length) { console.error(`mmdc drew no diagram for ${missing.map((id) => `"${id}"`).join(', ')}. Keep those views as Mermaid source.`); return 1; }
  return status === 0 ? 0 : 1;
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) main().then((code) => { process.exitCode = code; });
