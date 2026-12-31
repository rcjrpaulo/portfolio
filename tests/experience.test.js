import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { yearsOfExperience } from '../js/experience.js';

const em = (ano, mes, dia) => new Date(ano, mes - 1, dia);

describe('anos de experiência', () => {
  it('só completa mais um ano em setembro', () => {
    assert.equal(yearsOfExperience(em(2026, 8, 31)), 9);
    assert.equal(yearsOfExperience(em(2026, 9, 1)), 10);
  });

  it('não muda na virada do ano', () => {
    assert.equal(yearsOfExperience(em(2026, 12, 31)), 10);
    assert.equal(yearsOfExperience(em(2027, 1, 1)), 10);
  });
});
