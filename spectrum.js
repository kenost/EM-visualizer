"use strict";

const LIGHT_SPEED = 299_792_458;
const MIN_LOG_HZ = 3;
const MAX_LOG_HZ = 22;
const SPECTRUM = [
  { label: "Radio waves", upperHz: 3e8, color: "#7d9ecc" },
  { label: "Microwaves", upperHz: 3e11, color: "#91bad3" },
  { label: "Infrared", upperHz: LIGHT_SPEED / (780e-9), color: "#c27b70" },
  { label: "Visible light", upperHz: LIGHT_SPEED / (380e-9), color: "linear-gradient(90deg, #eb6e64, #f8d76e, #87cf7f, #77a6ef, #c48cec)" },
  { label: "Ultraviolet", upperHz: LIGHT_SPEED / (10e-9), color: "#ac8ddb" },
  { label: "X-rays", upperHz: LIGHT_SPEED / (0.01e-9), color: "#8d9bcf" },
  { label: "Gamma rays", upperHz: Infinity, color: "#eac085" }
];

function sampleSpectrum(logHz) {
  const hz = 10 ** logHz;
  return { hz, meters: LIGHT_SPEED / hz, band: SPECTRUM.find(({ upperHz }) => hz < upperHz).label };
}

const formatter = new Intl.NumberFormat("en-GB", { maximumSignificantDigits: 3 });
const scientific = new Intl.NumberFormat("en-GB", { notation: "scientific", maximumSignificantDigits: 3 });
const hzUnits = [[1e18, "EHz"], [1e15, "PHz"], [1e12, "THz"], [1e9, "GHz"], [1e6, "MHz"], [1e3, "kHz"], [1, "Hz"]];
const meterUnits = [[1e3, "km"], [1, "m"], [1e-2, "cm"], [1e-3, "mm"], [1e-6, "µm"], [1e-9, "nm"], [1e-12, "pm"], [1e-15, "fm"]];

function formatQuantity(value, units) {
  const unit = units.find(([scale]) => value >= scale);
  if (!unit) return `≈ ${scientific.format(value)} ${units === meterUnits ? "m" : "Hz"}`;
  const [scale, label] = unit;
  return `≈ ${formatter.format(value / scale)} ${label}`;
}

if (typeof document !== "undefined") {
  const frequency = document.querySelector("#frequency");
  const band = document.querySelector("#band");
  const hz = document.querySelector("#frequency-hz");
  const wavelength = document.querySelector("#wavelength");
  const strip = document.querySelector("#band-strip");
  let previous = MIN_LOG_HZ;
  for (const { upperHz, color } of SPECTRUM) {
    const end = Math.min(MAX_LOG_HZ, Math.log10(upperHz));
    const segment = document.createElement("span");
    segment.style.width = `${100 * (end - previous) / (MAX_LOG_HZ - MIN_LOG_HZ)}%`;
    segment.style.background = color;
    strip.appendChild(segment);
    previous = end;
  }
  const scene = document.querySelector('#scene');
  const sun = document.querySelector('#sun-angle');
  const illumination = document.querySelector('#illumination');
  const sunGraphic = document.querySelector('#sun');
  const modeTitle = document.querySelector('#mode-title');
  const modeDetail = document.querySelector('#mode-detail');
  const unsupported = document.querySelector('#unsupported');
  const sceneLabel = document.querySelector('.fixed');
  function updateScene() {
    const wavelength = LIGHT_SPEED / (10 ** Number(frequency.value));
    const mode = wavelength >= 380e-9 && wavelength <= 780e-9 ? 'visible'
      : wavelength >= 8e-6 && wavelength <= 14e-6 ? 'thermal' : 'unsupported';
    scene.dataset.mode = mode;
    unsupported.hidden = mode !== 'unsupported';
    const angle = Number(sun.value);
    document.querySelector('#sun-value').value = `${angle}°`;
    sunGraphic.setAttribute('transform', `translate(0 ${(45 - angle) * 2.4})`);
    sunGraphic.style.opacity = angle < 0 ? '0' : '1';
    const artificial = illumination.value === 'artificial';
    scene.classList.toggle('night', angle < 0 && mode === 'visible' && !artificial);
    document.querySelector('#illumination-note').textContent = artificial
      ? 'A hypothetical local source is selected. In visible light it keeps the illustration bright at night; source intensity and spectral response are not simulated. No source is activated in reality.'
      : 'Natural daylight is selected. The visible illustration is dimmed below the horizon; the change is illustrative, not a measured brightness.';
    document.querySelector('#atmosphere-note').textContent = artificial
      ? 'Local source: the atmospheric path from the Sun is not applied. Source–object and object–detector transmission are not modelled.'
      : atmosphereHint(wavelength, angle);
    if (mode === 'visible') {
      sceneLabel.textContent = 'Visible-light reference';
      modeTitle.textContent = 'Visible-light reference.';
      modeDetail.textContent = 'The fixed illustration is not a calibrated photograph; its colours do not resolve individual visible wavelengths.';
    } else if (mode === 'thermal') {
      sceneLabel.textContent = 'Schematic false colour';
      modeTitle.textContent = 'Illustrative thermal contrast, not a prediction.';
      modeDetail.textContent = 'Warm-coloured people and cooler surroundings are assigned by hand. This is not a temperature measurement or a Planck calculation per pixel; temperature, emissivity, reflections and shadows are not modelled.';
    } else {
      sceneLabel.textContent = 'No image model';
      modeTitle.textContent = 'No scene model at this frequency.';
      modeDetail.textContent = 'The dimmed reference image does not show how the scene would appear in this band.';
    }
  }
  sun.addEventListener('input', updateScene);
  illumination.addEventListener('change', updateScene);
  const temp = document.querySelector('#temperature');
  const thickness = document.querySelector('#thickness');
  const material = document.querySelector('#material');
  function updateExperiments() {
    const t = Number(temp.value), d = Number(thickness.value);
    document.querySelector('#temp-value').value = `${t} K`;
    document.querySelector('#thickness-value').value = `${d.toFixed(1)} cm`;
    document.querySelector('#radiance').textContent = scientific.format(planckFrequency(10 ** Number(frequency.value), t));
    document.querySelector('#transmission').textContent = `${(100 * transmission(material.value, d)).toFixed(2)}%`;
  }
  [temp, thickness, material].forEach(el => el.addEventListener('input', updateExperiments));
  function update() {
    const sample = sampleSpectrum(Number(frequency.value));
    band.value = sample.band;
    hz.value = formatQuantity(sample.hz, hzUnits);
    wavelength.value = formatQuantity(sample.meters, meterUnits);
    updateExperiments();
    updateScene();
    frequency.setAttribute("aria-valuetext", `${hz.value}, ${sample.band}, wavelength ${wavelength.value}`);
  }
  frequency.addEventListener("input", update);
  update();
}
if (typeof module !== "undefined") module.exports = { sampleSpectrum, LIGHT_SPEED, MIN_LOG_HZ, MAX_LOG_HZ };
