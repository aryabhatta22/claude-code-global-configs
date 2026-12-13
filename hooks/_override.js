// A project's own .claude/hooks/<same name> wins: the global copy then does nothing.
const fs = require('fs');
const path = require('path');
module.exports = (name) => {
  const projectDir = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  if (fs.existsSync(path.join(projectDir, '.claude', 'hooks', name))) process.exit(0);
  return projectDir;
};
