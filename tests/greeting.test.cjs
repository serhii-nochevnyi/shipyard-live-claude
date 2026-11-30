'use strict';

const assert = require('assert');
const greeting = require('../src/greeting.cjs');
const { greet } = greeting;

assert.strictEqual(greet('Ada'), 'Hello, Ada!', 'default');
assert.strictEqual(greet('Ada', { style: 'casual' }), 'Hello, Ada!', 'casual');
assert.strictEqual(greet('Ada', { style: 'formal' }), 'Good day, Ada.', 'formal Ada');
assert.strictEqual(greet('Grace', { style: 'formal' }), 'Good day, Grace.', 'formal Grace');
assert.strictEqual(greet('Ada', {}), 'Hello, Ada!', 'empty options');
assert.strictEqual(greet('Ada', { style: undefined }), 'Hello, Ada!', 'undefined style');
assert.strictEqual(greet('Ada', null), 'Hello, Ada!', 'null options');
assert.deepStrictEqual(['Ada', 'Grace'].map(greet), ['Hello, Ada!', 'Hello, Grace!'], 'map');
assert.strictEqual(greet('Ada', { style: 'shouty' }), 'Hello, Ada!', 'unrecognised style');
assert.deepStrictEqual(Object.keys(greeting), ['greet'], 'exports');
console.log('greeting: ok');
