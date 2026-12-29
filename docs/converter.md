# Unit converter

Open `/tools/converter?unit=mm%5E4&to=in%5E4`. The input is a second moment of area. Try `4.162314256e5 mm^4`. The result is 1 in⁴. “Check the scale” applies the 25.4 mm per inch factor four times. The bending axis must stay the same. The linked lesson explains why moving the axis would change the quantity.

## Using the handbook

Select **Quantity type**, **From unit** and **To unit**. A bare number uses the displayed source. An entry like `2.5e-3 ft` changes the source to feet and leaves that scale active for the next bare number. Choosing a source explicitly retains the coefficient. If a pasted unit belongs to another quantity, the page offers a deliberate switch and carries over the entry. Invalid text clears the result and calculation.

**Swap units** uses the unrounded result as the next input. A second swap without intervening edits restores the original entry, including the exponent and typed unit. **Compare other units** shows the same reading on the other available scales. Choosing a row makes it the target and returns keyboard focus to the selector. Significant digits and scientific notation affect the display. They do not specify instrument accuracy.

The optional `unit` and `to` query parameters accept symbols and recognized spellings. For example, `/tools/converter?unit=mm&to=in` opens with one millimeter in inches. Duplicate, unavailable or incompatible choices produce a notice and an empty field. URL parameters never supply the numerical input. The worksheet lives in component state. Entries are absent from calculator drafts, grades, bookmarks and network requests made by the converter.

## What the 44 quantities cover

The original twelve types remain available. Length, area, volume, mass, force, pressure, energy, power, torque, speed, flow and temperature now sit alongside the quantities used by the workshop, including fluid properties and thermal coefficients. Each quantity has an original numerical example, a check on its physical interpretation and a lesson link.

| Handbook group | Quantities | Unit choices | Example |
| --- | ---: | ---: | --- |
| Size and mass | 6 | 50 | Compare a half-thousandth of an inch with a fit allowance in micrometers. |
| Motion and time | 9 | 50 | Turn a spindle ramp in rpm/s into a change in rad/s over three seconds. |
| Loads, energy and deformation | 10 | 78 | Decide whether a pull of 45 lbf clears a nominal 200 N threshold. |
| Fluids | 7 | 44 | Use density to relate centistokes to centipoise at one temperature. |
| Heat and thermodynamics | 12 | 47 | Compare a coolant rise in Fahrenheit degrees with a thermometer reading. |

There are 270 menu entries. Some share a scale, including cP and mPa·s. Counts such as teeth and paths have no alternate scale. The menus keep those counts in their own calculators.

## Engineering conventions

- A pound of mass uses `lbm` or `lb`. A pound-force uses `lbf`. One international inch is 25.4 mm, one avoirdupois pound is 0.45359237 kg and standard gravity is 9.80665 m/s². The [NIST Guide to the SI conversion tables](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) give the reference units and factors. Actual weight requires local gravity.
- `US gal` holds 231 in³ or 128 US fluid ounces. An imperial gallon holds 160 imperial fluid ounces. [NIST Handbook 133, Appendix E](https://www.nist.gov/system/files/documents/2025/12/23/2026_NIST_HB133_AppendixE-20251222.pdf#page=25) distinguishes both systems. The [UK Weights and Measures Act, Schedule 1](https://www.legislation.gov.uk/ukpga/1985/72/schedule/1/part/VI/paragraph/wrapper1n2?view=plain) gives 4.54609 L for the imperial gallon. The old implicit US gallon now has an explicit system. Bare `gal` and `gpm` require a choice.
- Torque and work keep separate menus. A newton-meter can describe work when the quantity explicitly says so. Reporting energy in joules and torque in newton-meters makes that choice visible. See [NIST Guide to the SI, chapter 4](https://www.nist.gov/pml/special-publication-811/nist-guide-si-chapter-4-two-classes-si-units-and-si-prefixes). Mechanical horsepower uses 550 ft·lbf/s and metric horsepower uses 75 kgf·m/s. The thermal tables use the International Table Btu and the thermochemical calorie, as distinguished in [Appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9).
- A pressure conversion keeps the reference fixed. For a gauge reading, add the local atmospheric pressure separately to get absolute pressure. A Torr is exactly 101325/760 Pa under the [NIST SP 811 definition](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=200349#page=23). For conventional mercury columns the model uses density 13,595.1 kg/m³ and standard gravity, giving 133.322387415 Pa per mmHg. This rounds to 133.3224 Pa in the [NIST conventional pressure table](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9). The two results can look identical at six significant digits.
- For a thermometer reading, 0 K, −273.15 °C, −459.67 °F and 0 °R identify the same lower limit. A signed rise or drop uses `ΔK`, `Δ°C`, `Δ°F` or `Δ°R`. The keyboard spelling `delta F` also works. In a difference the zero point cancels. A temperature rate also includes the denominator’s time unit.
- Dynamic viscosity uses Pa·s. Kinematic viscosity uses m²/s. The [NIST conversion tables](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9) give 1 cP = 0.001 Pa·s and 1 cSt = 10⁻⁶ m²/s. To move between those two properties, use density at the same state. A specific heat capacity is per unit mass. A whole-body heat capacity requires the mass as well.

## Computation and checks

The single unit vocabulary lives in `src/bank/units.ts`. The standalone catalog only picks labels, examples and lesson links. The converter uses `quantityParts` to retain the literal, `unitDetails` to match aliases, `parseQuantity` to read the number and `convertQuantity` for scale and offset changes. Work and moment selectors remain dimensionally distinct. Graded temperature-difference prompts can still supply the meaning of a written bare degree. In the standalone converter the learner explicitly chooses a reading or a difference.

For lengths, all current scale factors are integer multiples of a nanometer. Dividing once after multiplication where that count is a safe integer keeps 1 ft, 12 in and 304.8 mm on the same coordinate. Smaller fractions and very large values retain direct factors. The four temperature scales share explicit anchors at absolute zero and 0 °C to avoid cancellation errors. Finite floating-point arithmetic still limits extreme magnitudes. A nonfinite result or a nonzero linear conversion that underflows to zero raises a range error.

- `tests/tools/converter-units.test.ts` checks each selector against independent SI factors, then all 2,120 ordered pairs at three inputs each, including reverse readings, written units and links. Reference values check shared dimensions, both horsepower conventions, gallons, Btu factors, centipoise, centistokes, conventional pressure columns and fourth powers.
- `tests/tools/converter.test.ts` checks the original coverage, all 44 example results, physical distinctions, pasted aliases, malformed entries and query parameters, extreme values and exact double swaps. It resolves 60 convertible unit spellings across all 48 labs and 23 calculator cases. The shutter example in lesson 02-02 checks 40% of move time against the model’s reported 1.6 seconds. The 10-04 pump drive instead uses a percentage of rated speed.
- `tests/browser/converter.spec.ts` runs five journeys across Chromium, Firefox and WebKit. Chromium exercises every worked example at 320 px, checks a light invalid state and dark expanded state with axe, and checks for horizontal overflow with forced colors and enlarged main text. All engines check the fourth-power status link, keyboard editing, comparison rows, unit repairs, privacy of typed values and long numbers from 320 to 1920 px. These are automated browser checks. They do not measure learner outcomes or replace a screen reader walkthrough.

Run `node --import tsx --test tests/tools/converter*.test.ts tests/bank/units.test.ts tests/core/calculator.test.ts` and, against a running local server, `MM_TEST_URL=http://127.0.0.1:5274 npm run e2e -- tests/browser/converter.spec.ts`.
