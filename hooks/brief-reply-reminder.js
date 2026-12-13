#!/usr/bin/env node
// UserPromptSubmit hook. Prepends a short "keep it brief" reminder to every turn,
// and if the PREVIOUS reply ran long, says so by number. The signal lands before
// the next reply is written, so nothing is ever sent twice (the old Stop-hook
// version blocked after the fact and left both copies visible).
const fs = require('fs');
require('./_override')('brief-reply-reminder.js');
const WORD_LIMIT = 220;

let input = null;
try { input = JSON.parse(fs.readFileSync(0, 'utf8')); } catch { process.exit(0); }

let note =
  'Reply reminder: under 200 words, lead with the answer, at most 2 headings, no preamble. ' +
  'Cut any sentence that does not change what the reader does next.';

try {
  if (input && input.transcript_path) {
    const lines = fs.readFileSync(input.transcript_path, 'utf8').trim().split('\n');
    for (let i = lines.length - 1; i >= 0; i--) {
      let o;
      try { o = JSON.parse(lines[i]); } catch { continue; }
      if (o.type !== 'assistant') continue;
      const c = o.message && o.message.content;
      if (!Array.isArray(c)) break;
      const text = c.filter((b) => b && b.type === 'text').map((b) => b.text).join('\n\n');
      const words = (text.replace(/```[\s\S]*?```/g, ' ').match(/\S+/g) || []).length;
      const headings = (text.match(/^#{1,6}\s/gm) || []).length;
      if (words > WORD_LIMIT || headings > 2) {
        note += ` Your previous reply was ${words} words / ${headings} headings — cut harder this time.`;
      }
      break;
    }
  }
} catch { /* ignore */ }

process.stdout.write(note);
process.exit(0);
