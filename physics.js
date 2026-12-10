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
if (typeof module !== 'undefined') module.exports = { MATERIALS, transmission, planckFrequency };
