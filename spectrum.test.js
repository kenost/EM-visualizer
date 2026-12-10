"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { sampleSpectrum, LIGHT_SPEED, MIN_LOG_HZ, MAX_LOG_HZ } = require("./spectrum.js");

test("reglagets ändpunkter täcker radio till gamma", () => {
  assert.deepEqual(sampleSpectrum(MIN_LOG_HZ), { hz: 1e3, meters: 299792.458, band: "Radiovågor" });
  assert.equal(sampleSpectrum(MAX_LOG_HZ).hz, 1e22);
  assert.equal(sampleSpectrum(MAX_LOG_HZ).band, "Gammastrålning");
});

test("representativa våglängder kategoriseras i samtliga band", () => {
  const cases = [
    [10, "Radiovågor"], [.1, "Mikrovågor"], [10e-6, "Infrarött"],
    [550e-9, "Synligt ljus"], [100e-9, "Ultraviolett"],
    [1e-9, "Röntgenstrålning"], [1e-12, "Gammastrålning"]
  ];
  for (const [meters, band] of cases) {
    const actual = sampleSpectrum(Math.log10(LIGHT_SPEED / meters));
    assert.equal(actual.band, band);
    assert.ok(Math.abs(actual.meters / meters - 1) < 1e-12);
  }
});

test("ett decennium innebär tio gånger frekvens och en tiondel av våglängden", () => {
  assert.equal(sampleSpectrum(11).hz / sampleSpectrum(10).hz, 10);
  assert.ok(Math.abs(sampleSpectrum(10).meters / sampleSpectrum(11).meters - 10) < 1e-12);
});
