'use strict';

const assert = require('assert');
const { greet } = require('../src/greeting.cjs');

assert.strictEqual(greet('Ada'), 'Hello, Ada!');
assert.deepStrictEqual(Object.keys(require('../src/greeting.cjs')), ['greet']);
assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'shout' }), 'Hello, Ada!');
assert.deepStrictEqual(['Ada', 'Bob'].map(greet), ['Hello, Ada!', 'Hello, Bob!']);
assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
console.log('greeting: ok');
