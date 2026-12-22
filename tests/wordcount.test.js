'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { countWords } = require('../src/wordcount');

test('counts multiple words', () => {
  assert.equal(countWords('hello world'), 2);
});

test('ignores extra whitespace', () => {
  assert.equal(countWords('  a  b   c  '), 3);
});

test('returns 0 for null input', () => {
  assert.equal(countWords(null), 0);
});

test('returns 0 for empty input', () => {
  assert.equal(countWords(''), 0);
});

test('returns 0 for undefined input', () => {
  assert.equal(countWords(undefined), 0);
});

test('counts words separated by mixed whitespace', () => {
  assert.equal(countWords('alpha\tbeta\ngamma'), 3);
});
