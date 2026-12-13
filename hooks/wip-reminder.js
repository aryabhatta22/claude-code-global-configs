#!/usr/bin/env node
// SessionStart hook: a leftover docs/wip/<TICKET-ID>.md means a ticket was left mid-way.
const fs = require('fs');
const path = require('path');
const projectDir = require('./_override')('wip-reminder.js');

let files = [];
try {
  // Strict name match (e.g. NS-12.md, PROJ-345.md) so a crafted filename can't inject text.
  files = fs.readdirSync(path.join(projectDir, 'docs', 'wip')).filter((f) => /^[A-Z][A-Z0-9]*-\d+\.md$/.test(f));
} catch {
  process.exit(0);
}
if (files.length === 0) process.exit(0);

const tickets = files.map((f) => f.replace(/\.md$/, '')).join(', ');
const message = `Unfinished ticket work in docs/wip/: ${tickets}. Resume or close it before starting new work.`;
process.stdout.write(
  JSON.stringify({
    systemMessage: message,
    hookSpecificOutput: { hookEventName: 'SessionStart', additionalContext: message },
  })
);
