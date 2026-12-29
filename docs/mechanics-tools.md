# General mechanics calculators

The [mechanics catalog](../src/tools/mechanics.ts) supplies four general calculators, eight setups and 34 complete examples. These are analytic classroom models. A limit comparison applies only to the specified load, model and criteria. It cannot certify a machine or a structure.

| Route | Setup identifiers | Examples | Companion lesson |
| --- | --- | ---: | --- |
| `/tools/beam` | `simple-point`, `simple-uniform`, `fixed-point`, `fixed-uniform` | 13 | 06-03 · rail bending |
| `/tools/stress` | `round-bar` | 9 | 05-01 · engineering stress and strain |
| `/tools/torsion` | `power`, `torque` | 6 | 05-04 · shaft twist |
| `/tools/projectile-calc` | `flight` | 6 | 01-04 · release and arrival |

Use a case query such as `/tools/beam?case=fixed-point` to open a specific setup. Every example specifies every field. Selecting an example therefore gives the same experiment after any earlier edits. The [calculator engine](../src/tools/engine.ts) stores input text, units and the comparison values separately by case. It recomputes the results from those inputs. Each solver accepts the declared field units, converts to SI and returns unrounded readings. Menus and typed suffixes use the [shared unit registry](../src/bank/units.ts).

## Beam bending

Try **Quarter span**. A 10 kN load sits at 0.75 m on a 3 m beam. The 50 × 150 mm solid section has its 150 mm dimension vertical. The example uses E = 200 GPa. The pin and roller carry 7.5 kN and 2.5 kN respectively. The peak bending moment is 5.625 kN·m at the load. The load itself descends 1.125 mm. A dial indicator looking for the largest movement belongs farther right, at about 1.323 m. It would read about 1.398 mm in this model.

The [beam solver](../src/tools/mechanics/beam.ts) calls the [rail model](../src/rail/model.ts) for simple supports and one point force. Let `s` be the shorter of the two support distances. On the longer segment, measure `u` from the farther support. The deflection there is proportional to `u(L² − s² − u²)`. The derivative vanishes at `u = √((L² − s²)/3)`. Convert that coordinate back to the left origin before evaluating the displacement. At the force itself, use the factored expression `Pa²(L − a)²/(3EIL)` to retain small values near a support. The derivation uses the [Illinois elastic curve and boundary conditions](https://mechref.engr.illinois.edu/sol/deflection.html) and the [Purdue ME 323 beam tables](https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2024/02/ME-323-Craig-Superposition-Tables.pdf).

The other three cases use the same rectangular second moment `I = bh³/12` and [outer fiber stress](https://mechref.engr.illinois.edu/sol/bending.html) `|M|h/(2I)`. Positive loads and deflections point down. Reactions count up and positive external couples act counterclockwise. Positive internal moment means sagging.

| Setup | Internal moment at the critical section | Signed deflection at the station of greatest movement |
| --- | --- | --- |
| Simple supports, uniform w | wL²/8 at midspan | 5wL⁴/(384EI) at midspan |
| Cantilever, point P | −Pa at the wall | Pa²(3L − a)/(6EI) at the tip |
| Cantilever, uniform w | −wL²/2 at the wall | wL⁴/(8EI) at the tip |

For a cantilever loaded halfway out, the straight tail adds motion because the loaded segment has rotated. In **Motor halfway out**, the load moves 4 mm and the tip moves 10 mm. Cutting off the unloaded tail changes the tip reading while leaving the wall moment unchanged.

A zero load or a point force directly on a support leaves the whole span flat. Both peak coordinates and the span-to-movement ratio then have no single finite answer. The model retains the reactions and reports zero bending. Under uplift, the pin-and-roller solution requires restraints against separation. The example limits of 250 MPa and L/360 are editable exercise inputs. A short, deep member deserves a [separate check for shear deformation](https://web.mst.edu/~jthomas/classes/2211/lessons/deflection/instructions/index.html).

Equal dimensions entered in feet and inches can arrive a few binary digits apart. At the right endpoint and the simple span’s midpoint, the calculation uses the exact station if the discrepancy is within eight machine epsilons times the larger coordinate. It reports that alignment and leaves the input text intact. There is no minimum distance from the left support. Near midspan, the load and the nearest zero slope can give virtually identical movements. The solver compares the two candidates and rejects an ordering error exceeding arithmetic roundoff.

## Axial stress and factor of safety

The [bar solver](../src/tools/mechanics/bar.ts) preserves the sign of F through stress, strain and change in length. It uses the original area of the solid bar and the [axial stiffness EA/L](https://mechref.engr.illinois.edu/sol/axial.html). To check first yield, enter a positive strength for the actual direction of loading and a required factor of at least one. The available factor is `Sᵧ/|σ|` and the permitted force magnitude is `ASᵧ/n` for the required factor n. These follow the [Purdue normal stress and allowable stress equations](https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2025/04/Equation_sheet_FINAL_EXAM.pdf).

With a 15 kN pull, 12 mm diameter, 2 m length, E = 200 GPa and Sᵧ = 250 MPa, the nominal stress is 132.629 MPa and the extension is 1.326 mm. A factor of two permits 125 MPa. This tie can stay elastic and still miss the requirement. With no force, the available factor is undefined because its denominator vanishes. The allowable force remains finite.

The eight named material examples retain the previous workshop’s illustrative stiffness and strength pairs. They are teaching inputs without stock certificates or grade guarantees. Establish the actual condition, loading direction, environment and applicable limits before drawing engineering conclusions. The calculation marks elastic extrapolation beyond yield, rejects shortening equal to or greater than the entire bar length, and warns that [compression can cause buckling](https://mechref.engr.illinois.edu/sol/buckling.html). A short-term extension cannot predict [long-term polymer creep](https://www.open.edu/openlearn/science-maths-technology/chemistry/introduction-polymers/content-section-5.3).

## Shaft torque and twist

The [drive solver](../src/tools/mechanics/drive.ts) keeps a common right-hand sign for end torque, spin and twist. With known power, it divides mechanical power in watts by angular velocity in radians per second. With a specified torque, it multiplies that torque by angular velocity to find power. A braking torque produces negative power at the driven end. A held shaft can carry 80 N·m at zero power. Zero speed and zero power alone leave torque undetermined. See [OpenStax on rotational power](https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion).

For a solid shaft, `J = πd⁴/32`. The magnitudes of the torque limits are `2Jτ_allow/d` from shear and `GJφ_allow/L` from total twist in radians. The smaller controls. At 10 kW and 1,500 rpm the direct drive transmits 63.662 N·m. With d = 30 mm, L = 1 m and G = 79 GPa the shear is about 12.008 MPa and the twist is 0.581°. Halving speed at the same power exceeds the example 1° twist allowance while shear stays below 60 MPa. Both limits are editable. The angle applies to the entire shaft. See the [Illinois derivation for circular shafts](https://mechref.engr.illinois.edu/sol/torsion.html).

## Projectile motion

The [flight solver](../src/tools/mechanics/flight.ts) uses a level landing surface at y = 0. Launch speed and height can be zero, gravity must be positive and the launch angle spans −90° to 90°. The vertical velocity at release is v. Define the downward speed at contact as `D = √(v² + 2gh)`. For a rising release the time is `(v + D)/g`. For a descending release it uses `2h/(D − v)`, which avoids subtracting two nearly equal speeds. The launch point is the apex when v is nonpositive. A surface release without lift-off has contact at t = 0. The two exactly vertical angles give exactly zero horizontal travel. These conventions follow [OpenStax projectile motion](https://openstax.org/books/university-physics-volume-1/pages/4-3-projectile-motion).

The starting calculation uses the workshop’s 9.81 m/s². **Standard gravity** recovers the earlier calculator’s 9.80665 m/s², the conventional value in [NIST Guide to the SI, Appendix B.9](https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b9). At 25 m/s and 45° over level ground, the predicted ranges differ by about 21.76 mm. Drag and spin are excluded from both calculations.

## Numerical and teaching checks

Run `node --import tsx --test tests/tools/mechanics*.test.ts`. Run `node --import tsx --test tests/tools/*.test.ts` to include the shared engine, converter and thermal tools.

- [The beam tests](../tests/tools/mechanics-beam.test.ts) integrate real and unit-load bending moments using two-point Gaussian quadrature on each polynomial segment. They find the zero slope independently by bisection and check 384 signed setups. See [University of Memphis on virtual work for beams](https://www.ce.memphis.edu/3121/notes/pdfs/notes_08b.pdf).
- [The solids tests](../tests/tools/mechanics-solids.test.ts) check axial work against stored energy, integrate a linear radial shear field, exercise all four power quadrants and compare with the tensile coupon and shaft lessons.
- [The flight tests](../tests/tools/mechanics-flight.test.ts) independently bracket and solve 257 contact events, check energy, and exercise vertical, grazing, descending and zero-speed releases.
- [The contract tests](../tests/tools/mechanics.test.ts) cover the examples, equations, unit menus, input errors, missing fields, saved comparisons and arithmetic limits. A null reading carries a reason. Invalid inputs and unresolved magnitudes raise a range error.

The solver compares limits before display rounding. The shared transition check accounts only for floating-point cancellation at the scale of the operands. The teaching cautions for span-to-depth at or below 10, predicted slope at or above 0.1, or strain magnitude at or above 1% invite a review of model assumptions. They do not establish design allowables. All checks above concern computation and interpretation. They provide no physical test evidence.
