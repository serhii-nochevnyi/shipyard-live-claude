'use strict';

const { test } = require('node:test');
const assert = require('assert');
const { greet } = require('../src/greeting.cjs');

test('default style is casual', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', undefined), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
});

test('casual style', () => {
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('formal style', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
});

test('existing callers keep the casual output', () => {
  assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
  assert.deepStrictEqual(['Ada', 'Bob'].map(greet), ['Hello, Ada!', 'Hello, Bob!']);
});

test('unrecognised style falls back to casual', () => {
  assert.strictEqual(greet('Ada', { style: 'shout' }), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', { style: 'Formal' }), 'Hello, Ada!');
});

test('export shape is unchanged', () => {
  assert.deepStrictEqual(Object.keys(require('../src/greeting.cjs')), ['greet']);
});
