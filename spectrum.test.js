"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const { sampleSpectrum, LIGHT_SPEED, MIN_LOG_HZ, MAX_LOG_HZ } = require("./spectrum.js");

test("slider endpoints span radio to gamma", () => {
  assert.deepEqual(sampleSpectrum(MIN_LOG_HZ), { hz: 1e3, meters: 299792.458, band: "Radio waves" });
  assert.equal(sampleSpectrum(MAX_LOG_HZ).hz, 1e22);
  assert.equal(sampleSpectrum(MAX_LOG_HZ).band, "Gamma rays");
});

test("representative wavelengths are classified across all bands", () => {
  const cases = [
    [10, "Radio waves"], [.1, "Microwaves"], [10e-6, "Infrared"],
    [550e-9, "Visible light"], [100e-9, "Ultraviolet"],
    [1e-9, "X-rays"], [1e-12, "Gamma rays"]
  ];
  for (const [meters, band] of cases) {
    const actual = sampleSpectrum(Math.log10(LIGHT_SPEED / meters));
    assert.equal(actual.band, band);
    assert.ok(Math.abs(actual.meters / meters - 1) < 1e-12);
  }
});

test("one decade means ten times the frequency and one tenth of the wavelength", () => {
  assert.equal(sampleSpectrum(11).hz / sampleSpectrum(10).hz, 10);
  assert.ok(Math.abs(sampleSpectrum(10).meters / sampleSpectrum(11).meters - 10) < 1e-12);
});
