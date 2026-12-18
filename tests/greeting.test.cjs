'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { greet } = require('../src/greeting.cjs');

assert.strictEqual(greet('Ada'), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!', 'explicit casual');
assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.', 'formal');
assert.strictEqual(greet('Ada', {}), 'Hello, Ada!', 'empty options');
assert.strictEqual(greet('Ada', undefined), 'Hello, Ada!', 'undefined options');
assert.strictEqual(greet('Ada', null), 'Hello, Ada!', 'null options');
assert.deepStrictEqual(['Ada', 'Bob'].map(greet), ['Hello, Ada!', 'Hello, Bob!'], 'map passes index');
assert.deepStrictEqual(Object.keys(require('../src/greeting.cjs')), ['greet'], 'export shape');
assert.doesNotMatch(
  fs.readFileSync(path.join(__dirname, '..', 'src', 'greeting.cjs'), 'utf8'),
  /require\(/,
  'no new dependency'
);
console.log('greeting: ok');
