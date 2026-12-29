# Engineering calculators

Use `/tools` for problems with your own inputs. The [mechanics tools](mechanics-tools.md) include beam bending, axial loading, solid shafts and ballistic flight. The [thermal and fluid tools](thermal-tools.md) cover the ideal gas law, four gas processes, a straight pipe and four heat transfer models. The [converter](converter.md) shows each unit change with a worked check. Use `/reference` to match a lesson’s apparatus or find an input that would give a particular reading.

## Moving between the calculator and the rail

Open `/tools/beam`. Under **Simple supports · point load**, choose **Camera rail**. Check the span, load, modulus and rectangular section. Select **Swap width and depth**. The starting inputs become the comparison if none is already saved. Both stress and sag are magnitudes. Check the direction shown separately.

| Reading | Flat | On edge | Change |
| --- | ---: | ---: | ---: |
| Movement under the load | 3.125 mm | 0.1953125 mm | −2.9296875 mm |
| Peak bending stress | 37.5 MPa | 9.375 MPa | −28.125 MPa |
| Left pin reaction | 50 N | 50 N | 0 N |

The calculator uses the [same point-load model](../src/rail/model.ts) as the lab. **Copy to the rail lab** requires simple supports, one 100 N downward load, a 1 m span, E = 200 GPa and a 40 × 10 mm solid section in either orientation. A compatible comparison travels with it. The shot tests the 0.50 mm camera tolerance at midspan. The calculator’s stress and span limits apply only on its own page.

In the lab, set the orientation back to **Flat**. With a final camera position of 0.5 m, pause the run at 20%. Select **Check this frame in the beam calculator**. Confirm the 0.10 m mark before choosing **Use this frame**. This brings back the instantaneous load position, regardless of the target or drawing magnification. At 0.10 m the camera drops 0.405 mm. The largest sag anywhere on the rail is about 0.948 mm, 0.4255 m from the pin. A sensor at the load would miss that maximum.

## Preserving precision

In the general tools, a typed unit overrides the field menu. If that scale is in the menu, it also becomes the unit for the next bare number. Change the menu to convert the displayed reading without retyping it. Invalid edits remove the result until the model can be evaluated. **Keep for comparison** saves the inputs. Both readings and the difference are evaluated before display rounding. A change from 20 °C to 21 °C is +1.8 Δ°F. A rise from 8% to 12% is four percentage points.

In a lesson calculator, a suffix applies to that entry alone. A bare number uses the selected unit. For instance, enter `173.14159 mm` in the rail position box while its menu shows meters. The model keeps 0.17314159 m, even between slider steps. Moving the slider selects one of its steps. An invalid edit leaves the previous setting in force. Press Escape to restore its text.

At `/reference/01-01`, select **Convert to m** and **Compare with these values**. Change **Encoder display** to **Raw count as mm**. The panel has gone from 1.8 m to 1800 mm. The original reading remains visible and the change is zero. The faulty **Raw count as m** would label that same number as 1800 m. Check the tape before attributing a change on the panel to belt motion.

A displayed limit in another scale can be rounded. Copying its exact printed numeral back identifies that stop, including an explicit suffix in a different menu. Other entries keep their precision. A native value just outside the range is rejected. See [the stop checks](../tests/core/setting.test.ts) for converted labels, explicit units and entries on both sides of the limits.

When editing a setup, keep existing IDs, field names, units and example positions stable or migrate existing drafts first. Run `npm run tools:keys` if a setup’s field list or example count changes. Inspect [the generated shape list](../src/tools/keys.ts), which the workspace endpoint checks without loading the solver library. Run `npm run check` and `npm run e2e -- tests/browser/tools.spec.ts tests/browser/converter.spec.ts tests/browser/public.spec.ts`. The [rail cross-checks](../tests/tools/rail.test.ts) compare six model readings across both orientations and five points in a run.

## Working backward from a reading

Open `/reference/06-03#find-setting`. A camera follows a level rail. The dial shows 0.405 mm of sag under the carriage. Can the operator recover the position of the camera from that one reading?

### A camera at two marks

Use a pin at A, a roller at B and a uniform 1 m steel bar. The bar stays flat, with a section 40 mm wide by 10 mm deep and E = 200 GPa. A 100 N point load moves slowly. Ignore self-weight, contact deformation and motion of the supports. Let a be the distance from A and b = L − a. Downward sag is positive.

For a simply supported Euler–Bernoulli beam the sag under that load is P a² b² / (3 E I L), where I = width × depth³ / 12. Work in meters and newtons. The section gives I = 3.333333… × 10⁻⁹ m⁴. At midspan the result is 3.125 mm. The target is 12.96% of the midspan sag, so a b must be 36% of the midspan product, or 0.09 m². With a + b = 1 m, either 0.10 m or 0.90 m works.

Enter `100 mm` as an estimate. Check the reading, then search the range. Apply the other solution. Both settings give the requested sag, but the left support reaction P b / L changes from 90 N to 10 N. A force reading at A resolves the ambiguity. The [camera model](../src/rail/model.ts) and the [independent checks](../tests/guides/targets.test.ts) give two ways to verify the arithmetic.

### Two solutions within the last step

Choose **Set your own target** on the same rail. Keep the flat orientation, set the run position to 50.1% and request 3.12499 mm under the carriage. The final mark x controls the position a in this frame through a = 0.501 x. Both answers lie between the 0.99 and 1.00 m slider stops.

| Final mark | Camera in this frame | Pin reaction |
| ---: | ---: | ---: |
| 0.99674161 m | 0.49936754 m | 50.06325 N |
| 0.99926638 m | 0.50063246 m | 49.93675 N |

For a general run fraction t greater than zero, let C be the midspan sag. On this 1 m rail, write x in meters. Invert the sag s as x = (1 ± √(1 − √(s/C))) / (2t). Keep only marks in [0, 1]. At 3.125 mm the two marks coincide at 0.5 / 0.501 ≈ 0.998004 m. The [numerical regression](../tests/core/inverse.test.ts) checks 920 combinations of frame, orientation and target against this independent inverse, including tangencies and out-of-range cases.

### Using a different target

**Try a case** fixes every control except the named one at the initial values and evaluates the rig at the end of its run. **Set your own target** uses the current calculator settings and frame. The disclosure lists the controls that stay fixed. A reading can disappear in another operating regime. A missing reading contributes no value to the search.

A rounded observation can agree at the printed precision while missing the numerical target. For example, [the release case](../src/course/targets.ts) gives about 79.58 Hz. With 80 kN/m stiffness, using exactly 79.58 Hz gives 319.980 g to six significant figures. A 320 g mass gives 79.57747 Hz, which rounds to the same reading. The calculator acknowledges the rounding and preserves the more precise model target for the search.

A typed quantity can include a compatible unit. A bare number uses the unit beside that field. The calculator preserves the model values when the display scale changes. Temperatures and temperature differences use separate conversions. See [unit checks](bank.md#calculator-unit-checks).

Selecting a result applies the complete set of inputs and the evaluation time. When there is no comparison on the desk, the previous settings become the comparison. The link to the lab carries this calculation into a separate experiment. Open the ordinary lab link to return to any previous free exploration. The search and estimate earn no independent credit.

### When one reading cannot identify a setting

- At `/reference/08-01`, vary output teeth to request −475 rpm. A direct mesh with 18 driver teeth at +1200 rpm gives −480 rpm for 45 teeth and about −469.565 rpm for 46. A fractional tooth is unavailable.
- At `/reference/06-01`, vary the cut to request zero shear. With the 100 N load centered, the shear jumps from +50 to −50 N. The coincident cut reads the right side.
- At `/reference/08-03`, vary external pull to request zero clamp. With 12 kN preload and a 0.25 bolt fraction, contact runs out at 12 / (1 − 0.25) = 16 kN. Larger pulls keep clamp at zero. Bolt tension distinguishes the loads.
- At `/reference/10-03`, set supply flow to zero. The Darcy factor disappears. Request a factor of 1 by varying supply flow at the end of the run. The laminar model gives Re = 64. A 12 mm bore and ν = 10⁻⁶ m²/s imply 0.03619115 L/min, below the first sampling step. At the start of the run every setting gives zero flow, so the factor remains unavailable.

### Numerical limits

The [search](../src/core/inverse.ts) evaluates whole-number choices exhaustively within the supported range. For a continuous control it samples a grid and the current setting or a matching estimate. It approaches missing boundaries from the available side, bisects crossings and inspects local turns, including the first and last intervals. Equal neighboring readings can hide a peak between them. The search checks the midpoint of an isolated equal pair. A jump can change the sign of the error without ever reaching the target. Every reported setting must produce a finite forward reading within ±10⁻⁷ × max(1, |target|) in the rig’s original output unit.

The [feedback checks](../tests/guides/target-feedback.test.ts) verify a second observable in each of the eight two-solution cases. They also cover all 16 rounded questions and the distinction between missing, constant and unreachable readings. When a target falls between two available readings, a search with no match can show the nearest checked readings on either side.

Numerical agreement says nothing about instrument precision. The search can miss narrow or disconnected solutions. It stops at 1,800 distinct evaluations, reports unavailable samples and shows at most eight matches. It yields between batches in the browser. Changing the target, frame or fixed inputs cancels an obsolete calculation.

### Reviewing a new question

1. In [the target list](../src/course/targets.ts), choose one numeric control and one reading available at the end of the initial run. Give the required data, reference direction and enough precision to reproduce the target.
2. Work out the answer independently and add it to [the reference cases](../tests/guides/targets.test.ts). For multiple roots, name another observation that distinguishes the configurations.
3. Run `node --import tsx --test tests/guides/targets.test.ts tests/guides/target-feedback.test.ts tests/core/calculator.test.ts tests/core/measurement.test.ts tests/core/inverse.test.ts tests/core/setting.test.ts tests/bank/units.test.ts`. Then run `npm run audit:content`. The inventory counts authored targets separately from verified settings.
4. Build and run `npm run e2e -- tests/browser/calculator.spec.ts tests/browser/inverse.spec.ts`. Check an estimate in another unit, the result at both end stops, an unreachable target and the return from the lab.
