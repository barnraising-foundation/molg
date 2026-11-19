import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { headline, SCORER, label, datesLine } from '../components/copy.ts';
import { parseLatestCheck } from '../components/latest-check.ts';

const text = segs => segs.map(s => s.text).join('');

test('approved headline, scorer note and label, word for word', () => {
  assert.equal(headline(18), 'of the way toward the 18 predictions in Machines of Loving Grace.');
  assert.equal(SCORER, 'Claude, an AI model from Anthropic (the company Dario Amodei runs), does the weekly scoring. Code caps how far a score can move, and every change is logged with its source.');
  assert.equal(label('Democratic Advantage'), 'Democracies Ahead in AI');
  assert.equal(label('Legal Systems'), 'Legal Systems');
});

test('both dates when the latest check came after the last change and changed nothing', () => {
  const segs = datesLine('2026-11-02', { date: '2026-11-16', noChanges: true });
  assert.equal(text(segs), 'Scores last changed November 2, 2026. The latest weekly check, on November 16, changed nothing.');
  assert.deepEqual(segs.filter(s => s.iso).map(s => s.iso), ['2026-11-02', '2026-11-16']);
});

test('the check date carries its year when the year differs', () => {
  assert.equal(text(datesLine('2026-12-28', { date: '2027-01-04', noChanges: true })),
    'Scores last changed December 28, 2026. The latest weekly check, on January 4, 2027, changed nothing.');
});

test('only the change date when the latest check changed scores or is not newer', () => {
  assert.equal(text(datesLine('2026-11-02', { date: '2026-11-02', noChanges: false })), 'Scores last changed November 2, 2026.');
  assert.equal(text(datesLine('2026-11-02', { date: '2026-11-02', noChanges: true })), 'Scores last changed November 2, 2026.');
  assert.equal(text(datesLine('2026-11-02', null)), 'Scores last changed November 2, 2026.');
});

test('the real data and audit log give the dates the page shows', () => {
  const { lastUpdated } = JSON.parse(readFileSync(new URL('../data/predictions.json', import.meta.url), 'utf-8'));
  const check = parseLatestCheck(readFileSync(new URL('../AUDIT-LOG.md', import.meta.url), 'utf-8'));
  const segs = datesLine(lastUpdated, check);
  assert.equal(segs[1].iso, lastUpdated);
  if (check.noChanges && check.date > lastUpdated) assert.equal(segs[4].iso, check.date);
});
