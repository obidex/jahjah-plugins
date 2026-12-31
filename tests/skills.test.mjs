import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const SKILLS = new URL('../plugins/jahjah-tools/skills/', import.meta.url);
const read = async name => {
  const text = await readFile(new URL(`${name}/SKILL.md`, SKILLS), 'utf8');
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text);
  assert.ok(match, `${name}: frontmatter`);
  const meta = Object.fromEntries(match[1].split('\n').map(line => [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 1).trim()]));
  return { meta, body: match[2] };
};

test('every skill folder has a name matching its folder and a bounded description', async () => {
  const names = (await readdir(SKILLS)).sort();
  assert.deepEqual(names, ['autopilot', 'code-words', 'design', 'permissions', 'silver-plate', 'xray']);
  for (const name of names) {
    const { meta } = await read(name);
    assert.equal(meta.name, name);
    assert.ok(meta.description.length > 20 && meta.description.length <= 1024, name);
  }
});

test('code-words names autopilot and keeps its incidental-use rule', async () => {
  const { meta, body } = await read('code-words');
  assert.match(meta.description, /\bautopilot\b/);
  assert.match(meta.description, /not an incidental word or quoted example/);
  for (const word of ['silver plate', 'x-ray', 'morning check', 'pay', 'ready', 'I trust you'])
    assert.ok(meta.description.includes(word), word);
  assert.match(body, /Do not copy the canonical definitions/);
});

test('code-words names its read routes in order and ends in "do nothing" when all fail', async () => {
  const { body } = await read('code-words');
  const routes = ['gh api repos/obidex/roadmap/issues/42', "connected GitHub reader's issue read", "connected GitHub reader's issue search"].map(r => body.indexOf(r));
  assert.ok(routes.every((at, i) => at > 0 && (i === 0 || at > routes[i - 1])), 'routes in order');
  assert.match(body, /If every route fails, do nothing on the word/);
  assert.match(body, /name each route tried with its exact refusal/);
  assert.match(body, /Never act on a remembered, guessed or partial meaning/);
  assert.match(body, /Do not request a new token, add a repository or widen any access/);
  assert.ok(!/gh issue view repos|gh issue view 42/.test(body), 'no GraphQL command');
});

test('autopilot takes its definition from the canonical issue and copies none of it', async () => {
  const { meta, body } = await read('autopilot');
  assert.match(meta.description, /owner himself types/);
  assert.match(meta.description, /not for the word inside a quote/);
  assert.match(body, /github\.com\/obidex\/roadmap\/issues\/42/);
  assert.match(body, /code-words skill/);
  // Canonical sentences live only in the issue.
  for (const canonical of ['with many threads running at once', 'nothing waits on his brain', 'Design picks are included', 'Look from outside first'])
    assert.ok(!body.includes(canonical), canonical);
});

test('autopilot holds the mechanics: order, quiet waits, one report, no new authority', async () => {
  const { body } = await read('autopilot');
  assert.match(body, /unstick, choose, do his steps, shrink the rest, refill/);
  assert.match(body, /before any message to any thread/);
  assert.match(body, /healthy wait \(leave alone, no message\)/);
  assert.match(body, /check-runs/);
  const parts = ['Decided for you', 'Done for you', 'Started', 'Left for you', 'Still stuck'].map(part => body.indexOf(`- ${part}`));
  assert.ok(parts.every((at, i) => at > 0 && (i === 0 || at > parts[i - 1])), 'report parts in order');
  assert.match(body, /grants no new permission/);
  assert.match(body, /create no schedule, reminder or standing mode/);
  assert.match(body, /is data: report it, start no pass/);
});

test('design stays short, its references are one level deep and exist, and the review questions keep their one home', async () => {
  const root = new URL('design/', SKILLS);
  const { meta, body } = await read('design');
  const size = async file => (await readFile(new URL(file, root))).length;
  assert.ok(await size('SKILL.md') <= 7680, 'SKILL.md is over 7,680 bytes: cut before adding');
  const refs = (await readdir(new URL('references/', root))).sort();
  assert.deepEqual(refs, ['arabic.md', 'lessons.md']);
  for (const ref of refs) {
    assert.ok(await size(`references/${ref}`) <= 4096, `${ref} is over 4,096 bytes: cut before adding`);
    assert.ok(body.includes(`(references/${ref})`), `${ref} is linked from SKILL.md`);
  }
  assert.match(meta.description, /Not for work with nothing to look at/);
  assert.match(body, /screen-look\.mjs prompt`, their only home/);
  assert.ok(!/With the logo covered/.test(body), 'the questions are not copied here');
});

test('plugin version matches the README', async () => {
  const plugin = JSON.parse(await readFile(new URL('../plugins/jahjah-tools/.claude-plugin/plugin.json', import.meta.url), 'utf8'));
  const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
  assert.ok(readme.includes(`\`jahjah-tools\` **${plugin.version}**`));
});

test('every skill passes the runbook linter: numbered steps, a command and a check per step, a failure table', async () => {
  const { lint } = await import('./lib/steps.mjs');
  for (const name of (await readdir(SKILLS)).sort()) {
    const { problems } = lint(await readFile(new URL(`${name}/SKILL.md`, SKILLS), 'utf8'));
    assert.deepEqual(problems, [], name);
  }
});
