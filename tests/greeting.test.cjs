'use strict';

const test = require('node:test');
const assert = require('assert');
const { greet } = require('../src/greeting.cjs');

test('casual style is the default', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
});

test('casual style returns the current greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('formal style returns Good day, <name>.', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
});

test('non-object options keep the casual greeting', () => {
  assert.strictEqual(greet('Ada', undefined), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
  assert.deepStrictEqual(['Ada', 'Bob'].map(greet), ['Hello, Ada!', 'Hello, Bob!']);
});

test('unrecognized style falls back to the casual greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'pirate' }), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', { style: undefined }), 'Hello, Ada!');
});
