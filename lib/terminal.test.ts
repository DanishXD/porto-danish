import assert from 'node:assert/strict';
import test from 'node:test';
import { getAbout, getAchievements, getProfile, getProjects, stack } from './data';
import { en } from './i18n/en';
import { id } from './i18n/id';
import { runCommand, type TerminalContent } from './terminal';
import type { Locale } from './i18n/types';

const contentFor = (locale: Locale): TerminalContent => ({
  profile: getProfile(locale),
  projects: getProjects(locale),
  about: getAbout(locale),
  stack,
  achievements: getAchievements(locale),
});

test('help lists every command with its description', () => {
  const output = runCommand('help', en, contentFor('en'));

  assert.equal(output.length, en.terminal.help.length);
  assert.ok(output.some((line) => line.text.startsWith('whoami')));
  assert.ok(output.some((line) => line.text.startsWith('cat projects/')));
});

test('whoami prints the localized identity', () => {
  const output = runCommand('whoami', en, contentFor('en'));
  const profile = getProfile('en');

  assert.deepEqual(
    output.map((line) => line.text),
    [profile.name, profile.role, profile.tagline],
  );
});

test('ls projects and cat projects/<slug> expose project records', () => {
  const content = contentFor('id');
  const listing = runCommand('ls projects', id, content);
  const project = content.projects[0];
  const detail = runCommand(`cat projects/${project.slug}`, id, content);

  assert.ok(listing.some((line) => line.text === `${project.slug}.md`));
  assert.equal(detail[0].text, `# ${project.title}`);
  assert.ok(detail.some((line) => line.text.startsWith(id.terminal.stackLabel)));
});

test('unknown commands return an error and a help hint', () => {
  const output = runCommand('sudo rm -rf /', id, contentFor('id'));

  assert.equal(output.length, 2);
  assert.equal(output[0].error, true);
  assert.match(output[0].text, new RegExp(id.terminal.commandNotFound));
  assert.equal(output[1].text, id.terminal.typeHelp);
});

test('commands are whitespace-normalized and empty input is ignored', () => {
  assert.deepEqual(runCommand('   ', en, contentFor('en')), []);
  assert.equal(
    runCommand('  cat   about.txt  ', en, contentFor('en')).length,
    getAbout('en').paragraphs.length,
  );
});

test('cat achievements.log prints a line per record', () => {
  const content = contentFor('en');
  const output = runCommand('cat achievements.log', en, content);

  assert.equal(output.length, content.achievements.length);
  assert.ok(output.every((line) => !line.error));
  assert.ok(
    output.some((line) => line.text.includes('3rd place') && line.text.includes('Beeonic')),
  );
});

test('the barca easter egg is preserved', () => {
  const output = runCommand('barca', en, contentFor('en'));

  assert.deepEqual(output, [{ text: en.terminal.barca }]);
});
