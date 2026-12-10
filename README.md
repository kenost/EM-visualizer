# EM Visualizer — Stage 1

Open `index.html` in a browser. No installation, network connection or server is required. The project has no external dependencies.

The frequency slider spans 1 kHz–10²² Hz. Its position represents log₁₀(frequency in Hz), so equal distances correspond to equal frequency ratios. Vacuum wavelength is calculated as λ = c/f, with c = 299,792,458 m/s (exact). Band boundaries are approximate teaching conventions; microwaves are shown separately although they are also commonly classified as radio waves, and X-ray and gamma-ray ranges can overlap. The colour strip shows relative band widths on the selected logarithmic scale, not perceived brightness.

The scene is a static SVG illustration. Frequency selection does not change colours, materials or lighting. The sun is part of the illustration and has no position control or physics model in this stage.

## Tests

```sh
node --test spectrum.test.js
```

## Stage 2: initial physical models

The garden remains a reference image: no frequency-dependent landscape rendering is claimed. The thermal experiment calculates ideal blackbody spectral radiance per unit frequency using Planck's law at the selected frequency and a chosen temperature. It assumes emissivity 1 and does not model reflected radiation or a detector. The 60 keV narrow-beam transmission experiment uses Beer–Lambert attenuation and NIST mass attenuation coefficients for water (0.2059 cm²/g) and cortical bone (0.3148 cm²/g), using assumed densities of 1 and 1.85 g/cm³ respectively. Water is only a rough soft-tissue proxy. It omits scatter, anatomical geometry and detector response; it is not medical advice.

Sources: [NIST water](https://physics.nist.gov/PhysRefData/XrayMassCoef/ComTab/water.html), [NIST cortical bone](https://physics.nist.gov/PhysRefData/XrayMassCoef/ComTab/bone.html). Sun position, atmosphere, artificial illumination and frequency-dependent material imagery remain future work; the current stage does not represent their simulation.

## Schematic scene modes

The scene remains a reference in the visible range. Between 8 and 14 µm it changes to a hand-assigned false-colour illustration: warm people and cooler surroundings. This is a conceptual thermal contrast only, not a computed image, measured temperatures or emissivity model. Other frequencies are explicitly marked as not modelled, with the reference image dimmed. A sun-elevation control moves the illustrated sun and dims the visible scene at night; it does not calculate shadows, atmosphere or temperature history. A scenario selector distinguishes natural daylight from a hypothetical local source. The local-source mode only keeps the visible reference illustration bright at night; it does not calculate source intensity, irradiation or a scene response. An atmospheric guide describes broad windows qualitatively and does not calculate transmission, cloud cover or solar irradiance. Quantitative material-specific rendering and a simulated artificial spectrum remain unimplemented. Atmospheric context: [NASA: introduction to the electromagnetic spectrum](https://science.nasa.gov/ems/01_intro/).
