# EM Visualizer — steg 1

Öppna `index.html` i en webbläsare. Ingen installation, nätanslutning eller server krävs. Projektet har inga externa beroenden.

Frekvensreglaget täcker 1 kHz–10²² Hz. Reglagets position motsvarar log₁₀(frekvensen i Hz), så samma avstånd ger samma frekvenskvot. Våglängden i vakuum beräknas som λ = c/f med c = 299 792 458 m/s (exakt). Bandgränserna är ungefärliga undervisningsgränser; mikrovågor visas som ett eget band trots att de också brukar räknas till radiovågor, och röntgen- och gammastrålning kan överlappa. Färgbandet visar relativa bandbredder på den valda logskalan, inte upplevd ljusstyrka.

Scenen är en fast SVG-illustration. Frekvensvalet påverkar inte färger, material eller belysning. Solen är en del av illustrationen och har ingen positionskontroll eller fysikmodell i detta steg.

## Test

```sh
node --test spectrum.test.js
```
