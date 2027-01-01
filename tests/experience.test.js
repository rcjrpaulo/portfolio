import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { yearsOfExperience } from '../js/experience.js';

const on = (year, month, day) => new Date(year, month - 1, day);

describe('years of experience', () => {
  it('only completes one more year in September', () => {
    assert.equal(yearsOfExperience(on(2026, 8, 31)), 9);
    assert.equal(yearsOfExperience(on(2026, 9, 1)), 10);
  });

  it('does not change at the turn of the year', () => {
    assert.equal(yearsOfExperience(on(2026, 12, 31)), 10);
    assert.equal(yearsOfExperience(on(2027, 1, 1)), 10);
  });
});
