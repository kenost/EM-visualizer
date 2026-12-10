'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { transmission, planckFrequency } = require('./physics.js');
test('zero thickness transmits the full beam', () => assert.equal(transmission('water', 0), 1));
test('water and bone attenuation use the stated coefficients and densities', () => {
  assert.ok(Math.abs(transmission('water', 1) - Math.exp(-0.2059)) < 1e-12);
  assert.ok(Math.abs(transmission('bone', 1) - Math.exp(-0.3148 * 1.85)) < 1e-12);
  assert.ok(transmission('bone', 1) < transmission('water', 1));
});
test('invalid inputs are rejected', () => {
  assert.throws(() => transmission('water', -1));
  assert.throws(() => transmission('unobtainium', 1));
  assert.throws(() => planckFrequency(0, 300));
});
test('thermal radiance is positive and rises with temperature', () => {
  assert.ok(planckFrequency(3e13, 300) > 0);
  assert.ok(planckFrequency(3e13, 400) > planckFrequency(3e13, 300));
  assert.equal(planckFrequency(1e22, 300), 0);
});
