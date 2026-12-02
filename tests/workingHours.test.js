const test = require('node:test');
const assert = require('node:assert/strict');
const { isWithinWorkingHours } = require('../middleware/workingHours');

test('allows Monday at 09:00 in Tunisia', () => {
  assert.equal(isWithinWorkingHours(new Date('2026-11-30T08:00:00.000Z')), true);
});

test('allows Friday at 16:59 in Tunisia', () => {
  assert.equal(isWithinWorkingHours(new Date('2026-12-04T15:59:00.000Z')), true);
});

test('rejects access before 09:00', () => {
  assert.equal(isWithinWorkingHours(new Date('2026-11-30T07:59:00.000Z')), false);
});

test('rejects access at 17:00', () => {
  assert.equal(isWithinWorkingHours(new Date('2026-11-30T16:00:00.000Z')), false);
});

test('rejects access on Saturday', () => {
  assert.equal(isWithinWorkingHours(new Date('2026-12-05T10:00:00.000Z')), false);
});
