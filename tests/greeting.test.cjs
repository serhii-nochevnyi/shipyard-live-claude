'use strict';

const assert = require('assert');
const { test } = require('node:test');
const { greet } = require('../src/greeting.cjs');

test('default call returns the casual greeting', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
});

test('casual style returns the casual greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('formal style returns the formal greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
  assert.strictEqual(greet('Grace', { style: 'formal' }), 'Good day, Grace.');
});

test('existing callers keep the casual greeting', () => {
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', undefined), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', 1), 'Hello, Ada!');
  assert.deepStrictEqual(['Ada', 'Grace'].map(greet), ['Hello, Ada!', 'Hello, Grace!']);
});
