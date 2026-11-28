'use strict';

const assert = require('assert');
const { test } = require('node:test');
const { greet } = require('../src/greeting.cjs');

test('default greeting is unchanged', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
});

test('casual style returns the casual greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('formal style returns the formal greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
});

test('existing callers keep the casual greeting', () => {
  assert.strictEqual(greet('Ada', undefined), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', { style: undefined }), 'Hello, Ada!');
  assert.deepStrictEqual(['Ada', 'Grace'].map(greet), ['Hello, Ada!', 'Hello, Grace!']);
});

test('unknown style falls back to the casual greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'shouting' }), 'Hello, Ada!');
});

test('public surface is only greet', () => {
  assert.deepStrictEqual(Object.keys(require('../src/greeting.cjs')), ['greet']);
});
