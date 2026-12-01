'use strict';

const assert = require('assert');
const { test } = require('node:test');
const { greet } = require('../src/greeting.cjs');

test('casual style is the default and can be explicit', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('formal style', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
});

test('existing call shapes keep the casual output', () => {
  assert.strictEqual(greet('Ada', undefined), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', { style: undefined }), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
  assert.deepStrictEqual(['Ada', 'Bob'].map(greet), ['Hello, Ada!', 'Hello, Bob!']);
});

test('unsupported style falls back to casual', () => {
  assert.strictEqual(greet('Ada', { style: 'bogus' }), 'Hello, Ada!');
});
