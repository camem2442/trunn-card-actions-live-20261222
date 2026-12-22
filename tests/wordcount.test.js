const test = require('node:test');
const assert = require('node:assert/strict');
const { countWords } = require('../src/wordcount.js');

test('countWords counts multiple words', () => {
  assert.equal(countWords('hello world'), 2);
});

test('countWords handles extra whitespace', () => {
  assert.equal(countWords('  hello   world  again '), 3);
});

test('countWords treats null input as empty', () => {
  assert.equal(countWords(null), 0);
});

test('countWords treats undefined input as empty', () => {
  assert.equal(countWords(undefined), 0);
});

test('countWords returns 0 for empty input', () => {
  assert.equal(countWords(''), 0);
});
