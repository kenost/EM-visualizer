'use strict';
// Illustrative material attenuation at a single photon energy, NIST XCOM tables.
// Densities are representative assumptions, not patient-specific measurements.
const MATERIALS = {
  water: { label: 'Water (soft-tissue proxy)', massAttenuation: 0.2059, density: 1.0 },
  bone: { label: 'Cortical bone', massAttenuation: 0.3148, density: 1.85 }
};
function transmission(material, thicknessCm) {
  if (!Object.hasOwn(MATERIALS, material) || !Number.isFinite(thicknessCm) || thicknessCm < 0) throw new RangeError('Invalid material or thickness');
  const m = MATERIALS[material];
  return Math.exp(-m.massAttenuation * m.density * thicknessCm);
}
// Planck spectral radiance per unit frequency, W sr⁻¹ m⁻² Hz⁻¹.
function planckFrequency(hz, kelvin) {
  if (!Number.isFinite(hz) || hz <= 0 || !Number.isFinite(kelvin) || kelvin <= 0) throw new RangeError('Invalid frequency or temperature');
  const h = 6.62607015e-34, k = 1.380649e-23, c = 299792458;
  const x = h * hz / (k * kelvin);
  return x > 700 ? 0 : (2 * h * hz ** 3 / c ** 2) / Math.expm1(x);
}
// Qualitative broad-band guide, not a transmission calculation.
function atmosphereHint(wavelength, sunDegrees) {
  if (!Number.isFinite(wavelength) || wavelength <= 0 || !Number.isFinite(sunDegrees)) throw new RangeError('Invalid wavelength or sun elevation');
  if (sunDegrees <= 0) return 'Direct sunlight is below the horizon. Diffuse sky, terrestrial and other sources are not estimated.';
  if (wavelength >= 380e-9 && wavelength <= 780e-9) return 'Visible light: the atmosphere has a transmission window; clouds, aerosols and sun angle affect the amount reaching the ground.';
  if (wavelength < 280e-9) return 'Short UV, X-rays and gamma rays: atmospheric absorption is strong; ground-level radiation is not estimated.';
  if (wavelength >= 8e-6 && wavelength <= 14e-6) return 'Thermal infrared: an atmospheric window exists around 8–14 µm; water vapour, clouds and other conditions affect transmission.';
  return 'Atmospheric transmission depends on wavelength and conditions here; this prototype does not estimate it.';
}
if (typeof module !== 'undefined') module.exports = { MATERIALS, transmission, planckFrequency, atmosphereHint };
