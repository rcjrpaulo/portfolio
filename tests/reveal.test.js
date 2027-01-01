import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { revealOnScroll } from '../js/reveal.js';
import { openPage } from './support.js';

describe('sections that show up on scroll', () => {
  it('observes all of them and only shows the one that entered the screen', () => {
    const { window, document, scroll } = openPage();
    revealOnScroll(window);
    const sections = [...document.querySelectorAll('.reveal')];

    assert.deepEqual([...scroll.observed], sections);
    assert.equal(scroll.options.threshold, 0.08);

    scroll.show(sections[0], false);
    assert.equal(document.querySelectorAll('.reveal.in').length, 0);

    scroll.show(sections[1]);
    assert.deepEqual([...document.querySelectorAll('.reveal.in')], [sections[1]]);
  });

  it('stops observing after showing', () => {
    const { window, document, scroll } = openPage();
    revealOnScroll(window);
    const [first] = document.querySelectorAll('.reveal');

    scroll.show(first);

    assert.equal(scroll.observed.has(first), false);
  });
});
