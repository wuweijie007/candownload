import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const [repository = '.', output = 'resource-upload-dates.json', revision = 'HEAD'] = process.argv.slice(2);
const git = (...args) => execFileSync('git', ['-C', repository, ...args], {
  encoding: 'utf8', maxBuffer: 16 * 1024 * 1024,
});
const head = git('rev-parse', '--verify', '--end-of-options', `${revision}^{commit}`).trim();
const history = git('log', '--first-parent', '--full-history', '--reverse', '--diff-filter=AM',
  '--format=%H%x09%cI', head, '--', 'resources.json').trim().split('\n').filter(Boolean);

const earliest = new Map();
for (const line of history) {
  const [commit, date] = line.split('\t');
  const uploadedAt = new Date(date).toISOString();
  const { resources } = JSON.parse(git('show', `${commit}:resources.json`));
  for (const { resourceId } of resources) {
    if (!earliest.has(resourceId)) earliest.set(resourceId, uploadedAt);
  }
}
const uploadedAt = Object.fromEntries([...earliest].sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(output, JSON.stringify({ schemaVersion: 1, uploadedAt }, null, 2) + '\n');
