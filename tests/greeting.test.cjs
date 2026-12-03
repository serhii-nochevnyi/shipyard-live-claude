'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { greet } = require('../src/greeting.cjs');

test('default style returns the casual greeting', () => {
  assert.strictEqual(greet('Ada'), 'Hello, Ada!');
});

test('empty options and undefined style default to casual', () => {
  assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', { style: undefined }), 'Hello, Ada!');
});

test('casual style returns the casual greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
});

test('formal style returns the formal greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
});

test('existing callers keep the current output', () => {
  assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
  assert.strictEqual(greet('Ada', 'formal'), 'Hello, Ada!');
  assert.deepStrictEqual(['Ada', 'Bo'].map(greet), ['Hello, Ada!', 'Hello, Bo!']);
});

test('unrecognized style falls back to the casual greeting', () => {
  assert.strictEqual(greet('Ada', { style: 'shouty' }), 'Hello, Ada!');
});

test('module exports only greet', () => {
  assert.deepStrictEqual(Object.keys(require('../src/greeting.cjs')), ['greet']);
});
