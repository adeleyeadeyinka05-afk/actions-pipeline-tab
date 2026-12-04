'use client';
// Testing the codes functions

const test = require('node:test');
const assert = require('node:assert/strict');
const calc = require('../src/calculator');

test('Add return the sum of two numbers', () => {
  assert.equal(calc.add(2, 3), 5);
});

test('Substract return the difference', () => {
  assert.equal(calc.subtract(10, 4), 6);
});

test('ApplyDiscount applies a percentage discount', () => {
  assert.equal(calc.applyDiscount(5000, 15), 4250);
});

test('applyDiscount rejects out of range percentages', () => {
  assert.throws(() => calc.applyDiscount(100, 20), RangeError);
  assert.throws(() => calc.applyDiscount(100, -2), RangeError);
});
