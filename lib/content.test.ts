import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getAbout,
  getAchievements,
  getFeaturedProjects,
  getIndexProjects,
  getProfile,
  getProjects,
  stack,
} from './data';
import { en } from './i18n/en';
import { id } from './i18n/id';
import { LOCALES } from './i18n/types';

test('every locale resolves profile, projects, stack and achievements', () => {
  for (const locale of LOCALES) {
    assert.ok(getProfile(locale).name.length > 0);
    assert.ok(getProjects(locale).length >= 8);
    assert.ok(stack.length >= 5);
    assert.ok(getAchievements(locale).length >= 5);
    assert.ok(getAbout(locale).paragraphs.length >= 2);
  }
});

test('every project carries a tagline, description, status and tags', () => {
  for (const locale of LOCALES) {
    for (const project of getProjects(locale)) {
      assert.ok(project.tagline.length > 0, `${project.slug} tagline`);
      assert.ok(project.description.length > 0, `${project.slug} description`);
      assert.ok(project.status.length > 0, `${project.slug} status`);
      assert.ok(project.tags.length > 0, `${project.slug} tags`);
      assert.ok(project.year.length === 4, `${project.slug} year`);
    }
  }
});

test('featured and index projects partition the full list', () => {
  for (const locale of LOCALES) {
    const all = getProjects(locale);
    const featured = getFeaturedProjects(locale);
    const index = getIndexProjects(locale);
    assert.equal(featured.length + index.length, all.length);
    assert.ok(featured.every((project) => project.featured));
    assert.ok(index.every((project) => !project.featured));
  }
});

test('every featured project shows a measured metric', () => {
  for (const locale of LOCALES) {
    for (const project of getFeaturedProjects(locale)) {
      assert.ok(project.metric, `${project.slug} missing metric`);
      assert.ok(project.metric!.value.length > 0);
      assert.ok(project.metric!.label.length > 0);
    }
  }
});

test('achievements keep documented events and non-empty results', () => {
  for (const locale of LOCALES) {
    for (const record of getAchievements(locale)) {
      assert.ok(record.title.length > 0, `${record.id} title`);
      assert.ok(record.event.length > 0, `${record.id} event`);
      assert.ok(record.result.length > 0, `${record.id} result`);
    }
  }
});

test('the Beeonic third place is stated exactly as awarded', () => {
  const win = getAchievements('en').find((record) => record.id === 'beeonic-2026');
  assert.ok(win);
  assert.equal(win!.result, '3rd place');
  assert.equal(win!.credential, '015/EKS/EVENT/ASBE/XI/2026');
});

test('both dictionaries expose the same key structure', () => {
  const walk = (value: unknown, path: string): string[] => {
    if (Array.isArray(value)) return value.length ? [`${path}[]`] : [];
    if (value && typeof value === 'object') {
      return Object.keys(value as Record<string, unknown>).flatMap((key) =>
        walk((value as Record<string, unknown>)[key], `${path}.${key}`),
      );
    }
    return [path];
  };

  assert.deepEqual(walk(id, '').sort(), walk(en, '').sort());
});

test('no dictionary string contains an em or en dash', () => {
  const strings = (value: unknown): string[] => {
    if (typeof value === 'string') return [value];
    if (Array.isArray(value)) return value.flatMap(strings);
    if (value && typeof value === 'object') {
      return Object.values(value as Record<string, unknown>).flatMap(strings);
    }
    return [];
  };

  for (const dictionary of [en, id]) {
    for (const text of strings(dictionary)) {
      assert.ok(!text.includes('\u2014'), `em dash in: ${text}`);
      assert.ok(!text.includes('\u2013'), `en dash in: ${text}`);
    }
  }
});
