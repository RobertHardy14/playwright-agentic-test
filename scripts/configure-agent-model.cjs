const { readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const agentsDir = join(__dirname, '..', '.codex', 'agents');
const settings = 'model = "gpt-6.2-sol"\nmodel_reasoning_effort = "low"\n';

for (const role of ['planner', 'generator', 'healer']) {
  const file = join(agentsDir, `playwright_test_${role}.toml`);
  const definition = readFileSync(file, 'utf8');
  if (!definition.startsWith(settings))
    writeFileSync(file, settings + definition, 'utf8');
}
