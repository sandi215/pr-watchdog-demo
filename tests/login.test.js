'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { login } = require('../src/login');

test('login helper exists', () => {
  assert.equal(typeof login, 'function');
});
