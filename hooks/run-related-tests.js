#!/usr/bin/env node
// PostToolUse hook (Edit|Write): after a source file changes, run only its related tests.
// Jest or Vitest for JS/TS (from the project's node_modules), pytest for Python.
// No test tool found → does nothing. Never uses a shell, so the path can't run commands.
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const projectDir = require('./_override')('run-related-tests.js');
// Opt-in: running a repo's test tools runs that repo's code. Only projects listed (one
// absolute path per line) in ~/.claude/trusted-test-repos.txt — outside any repo, so a
// cloned repo cannot trust itself. Once trusted, its own python/uv/conftest are trusted too.
// Case-fold only on Windows, where paths are case-insensitive.
const norm = (p) => {
  try {
    const r = fs.realpathSync(p).replace(/\\/g, '/');
    return process.platform === 'win32' ? r.toLowerCase() : r;
  } catch { return null; }
};
let trusted = [];
try {
  trusted = fs.readFileSync(path.join(require('os').homedir(), '.claude', 'trusted-test-repos.txt'), 'utf8')
    .split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map(norm);
} catch { process.exit(0); }
const here = norm(projectDir);
if (!here || !trusted.includes(here)) process.exit(0); // a missing path never matches

let input = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (c) => { input += c; });
process.stdin.on('end', () => {
  let data;
  try { data = JSON.parse(input || '{}'); } catch { process.exit(0); }
  const filePath = (data.tool_input && data.tool_input.file_path) || '';
  // Strict allowlist: plain path characters only.
  if (!/^[A-Za-z0-9_\-./\\: ]+$/.test(filePath) || /node_modules/.test(filePath)) process.exit(0);

  const run = (cmd, args) => {
    const r = spawnSync(cmd, args, { stdio: 'inherit', cwd: projectDir });
    process.exit(r.status ?? 0);
  };
  const bin = (...p) => {
    const f = path.join(projectDir, 'node_modules', ...p);
    return fs.existsSync(f) ? f : null;
  };

  if (/\.(js|jsx|ts|tsx|mjs|cjs)$/.test(filePath)) {
    const jest = bin('jest', 'bin', 'jest.js');
    if (jest) run(process.execPath, [jest, '--findRelatedTests', filePath, '--passWithNoTests']);
    const vitest = bin('vitest', 'vitest.mjs');
    if (vitest) run(process.execPath, [vitest, 'related', filePath, '--run', '--passWithNoTests']);
    process.exit(0);
  }

  if (filePath.endsWith('.py')) {
    const base = path.basename(filePath, '.py');
    // The edited file is itself a test, or has test_<name>.py / <name>_test.py beside it or in tests/.
    const isTest = /^test_|_test$/.test(base);
    const candidates = isTest ? [filePath] : [
      path.join(path.dirname(filePath), `test_${base}.py`),
      path.join(path.dirname(filePath), `${base}_test.py`),
      path.join(projectDir, 'tests', `test_${base}.py`),
    ];
    const tests = candidates.filter((f) => fs.existsSync(f));
    if (tests.length === 0) process.exit(0);
    if (fs.existsSync(path.join(projectDir, 'uv.lock'))) run('uv', ['run', 'pytest', '-q', ...tests]);
    run('python', ['-m', 'pytest', '-q', ...tests]);
  }
  process.exit(0);
});
