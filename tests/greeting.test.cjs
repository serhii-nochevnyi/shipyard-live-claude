'use strict';

const { test } = require('node:test');
const assert = require('assert');
const { greet } = require('../src/greeting.cjs');

test('casual is the default style', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
});

test('casual style returns the current output', () => {
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('formal style returns Good day, <name>.', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
  assert.strictEqual(greet('Grace', { style: 'formal' }), 'Good day, Grace.');
});

test('existing call patterns keep the current output', () => {
  assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', undefined), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', { style: 'shouty' }), 'Hello, Ada!');
  assert.deepStrictEqual(['Ada', 'Bob'].map(greet), ['Hello, Ada!', 'Hello, Bob!']);
});

test('greeting module exports only greet', () => {
  assert.deepStrictEqual(Object.keys(require('../src/greeting.cjs')), ['greet']);
});
