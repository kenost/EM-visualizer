'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { transmission, planckFrequency, atmosphereHint } = require('./physics.js');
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

test('atmospheric guidance distinguishes daylight, night and strong UV absorption', () => {
  assert.match(atmosphereHint(550e-9, 45), /transmission window/);
  assert.match(atmosphereHint(100e-9, 45), /absorption is strong/);
  assert.match(atmosphereHint(10e-6, 45), /atmospheric window/);
  assert.match(atmosphereHint(550e-9, -1), /below the horizon/);
  assert.throws(() => atmosphereHint(-1, 45));
});
