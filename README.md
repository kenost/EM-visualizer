# EM Visualizer — Stage 1

Open `index.html` in a browser. No installation, network connection or server is required. The project has no external dependencies.

The frequency slider spans 1 kHz–10²² Hz. Its position represents log₁₀(frequency in Hz), so equal distances correspond to equal frequency ratios. Vacuum wavelength is calculated as λ = c/f, with c = 299,792,458 m/s (exact). Band boundaries are approximate teaching conventions; microwaves are shown separately although they are also commonly classified as radio waves, and X-ray and gamma-ray ranges can overlap. The colour strip shows relative band widths on the selected logarithmic scale, not perceived brightness.

The scene is a static SVG illustration. Frequency selection does not change colours, materials or lighting. The sun is part of the illustration and has no position control or physics model in this stage.

## Tests

```sh
node --test spectrum.test.js
```
