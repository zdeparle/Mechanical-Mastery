# Working backward from a reading

Open `/reference/06-03#find-setting`. A camera follows a level rail. The dial shows 0.405 mm of sag under the carriage. Can the operator recover the position of the camera from that one reading?

## A camera at two marks

Use a pin at A, a roller at B and a uniform 1 m steel bar. The bar stays flat, with a section 40 mm wide by 10 mm deep and E = 200 GPa. A 100 N point load moves slowly. Ignore self-weight, contact deformation and motion of the supports. Let a be the distance from A and b = L − a. Downward sag is positive.

For a simply supported Euler–Bernoulli beam the sag under that load is P a² b² / (3 E I L), where I = width × depth³ / 12. Work in meters and newtons. The section gives I = 3.333333… × 10⁻⁹ m⁴. At midspan the result is 3.125 mm. The target is 12.96% of the midspan sag, so a b must be 36% of the midspan product, or 0.09 m². With a + b = 1 m, either 0.10 m or 0.90 m works.

Enter `100 mm` as an estimate. Check the reading, then search the range. Apply the other solution. Both settings give the requested sag, but the left support reaction P b / L changes from 90 N to 10 N. A force reading at A resolves the ambiguity. The [camera model](../src/rail/model.ts) and the [independent checks](../tests/guides/targets.test.ts) give two ways to verify the arithmetic.

## Using a different target

**Try a case** fixes every control except the named one at the initial values and evaluates the rig at the end of its run. **Set your own target** uses the current calculator settings and frame. The disclosure lists the controls that stay fixed. A reading can disappear in another operating regime. A missing reading contributes no value to the search.

A typed quantity can include a compatible unit. A bare number uses the unit beside that field. The calculator preserves the model values when the display scale changes. Temperatures and temperature differences use separate conversions. See [unit checks](bank.md#calculator-unit-checks).

Selecting a result applies the complete set of inputs and the evaluation time. When there is no comparison on the desk, the previous settings become the comparison. The link to the lab carries this calculation into a separate experiment. Open the ordinary lab link to return to any previous free exploration. The search and estimate earn no independent credit.

## Numerical limits

The [search](../src/core/inverse.ts) evaluates whole-number choices exhaustively within the supported range. For a continuous control it samples a grid, bisects crossings and inspects local minima of the distance to the target. It can find tangencies and two crossings inside one interval. A jump can change the sign of the error without ever reaching the target. Every reported setting must produce a finite forward reading within ±10⁻⁷ × max(1, |target|) in the rig’s original output unit.

Numerical agreement says nothing about instrument precision. The search can miss narrow or disconnected solutions. It stops at 1,800 distinct evaluations, reports unavailable samples and shows at most eight matches. It yields between batches in the browser. Changing the target, frame or fixed inputs cancels an obsolete calculation.

## Reviewing a new question

1. In [the target list](../src/course/targets.ts), choose one numeric control and one reading available at the end of the initial run. Give the required data, reference direction and enough precision to reproduce the target.
2. Work out the answer independently and add it to [the reference cases](../tests/guides/targets.test.ts). For multiple roots, name another observation that distinguishes the configurations.
3. Run `node --import tsx --test tests/guides/targets.test.ts tests/core/calculator.test.ts tests/bank/units.test.ts`. Then run `npm run audit:content`. The inventory counts authored targets separately from verified settings.
4. Build and run `npm run e2e -- tests/browser/calculator.spec.ts`. Check an estimate in another unit, the result at both end stops, an unreachable target and the return from the lab.
