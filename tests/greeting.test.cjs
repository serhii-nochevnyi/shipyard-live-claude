'use strict';

const assert = require('assert');
const { greet } = require('../src/greeting.cjs');

assert.strictEqual(greet('Ada'), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.');
assert.strictEqual(greet('Ada', {}), 'Hello, Ada!');
assert.strictEqual(greet('Ada', null), 'Hello, Ada!');
assert.deepStrictEqual(['Ada', 'Bob'].map(greet), ['Hello, Ada!', 'Hello, Bob!']);
assert.strictEqual(greet('Ada', { style: 'shouting' }), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'Formal' }), 'Hello, Ada!');
assert.strictEqual(greet('Ada', { style: 'constructor' }), 'Hello, Ada!');
console.log('greeting: ok');
