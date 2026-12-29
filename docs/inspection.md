# What would change?

Each of the 48 laboratory experiments has one short, ungraded comparison. The learner predicts the direction of a reading after changing a single setting. The comparison uses the same [engineering library](rigs.md) as the open lab. It makes no claims about a physical prototype.

## A run on the camera rail

1. In `/lab/06-03`, leave the 100 N carriage at midspan and the rail flat. Open **What would change?** The proposed turn leaves the load, location and rail dimensions unchanged.
2. Predict the change in peak bending stress, then choose **Compare readings**. The instrument shows 37.5 MPa and 9.375 MPa. The second moment increases sixteenfold, while the distance to the outer fiber increases fourfold. The peak stress therefore falls to one quarter.
3. Try the same turn with the camera on the roller. Both bending readings are zero. This says nothing about local bearing stress at the wheel.
4. Return to the first comparison. It retains the first prediction until the actual lab inputs or run position change. The lab controls, saved baseline and grade remain untouched.

## Behavior and state

- Open **What would change?** beneath the instrument in a lab. Opening the panel pauses a moving run. Restarting playback while the panel stays open offers **Pause here**. A paused run supplies the actual controls and current replay fraction, including zero. The check never starts a replay or jumps to its end. One fraction can correspond to different clock times in experiments such as the brake stroke. The prompt identifies the time convention or names the full-run quantity.
- **What stays fixed** lists the remaining settings, including any active mode or selector. Each case names a valid pair of destinations for the chosen input. The farther one is used, with the upper destination winning at the midpoint. The proposed before and after settings are visible before prediction. A control at its end stop still has a usable comparison.
- The choices refer to signed values. A change from −6 to −2 m/s² is a rise. The pipe also offers **Reading unavailable**. Its Darcy factor has no value at zero flow, although the hydraulic loss at rest is zero. If only one side has a factor, the other side remains visibly unavailable and the interface omits the difference.
- Native radio buttons and a submit button separate the prediction from the response. The result shows both solver readings, the signed change when defined, applicable warnings, an explanation and a specific failure of the assumed model. Percentage readings differ in percentage points. Temperature drops are intervals, and the difference of two Celsius temperatures is displayed in Δ°C.
- Each experiment has two named alternative conditions. The check offers a contrasting response and lists the changes to the starting conditions before use. Unlisted settings carry over. A tied or unavailable case always has a follow-up with a visible change. Fourteen pairs reverse the direction of the response while preserving exactly the same initial and proposed input values.
- The local comparison has no progress key. Replacing a value, moving the scrubber or starting playback clears the prediction. A secondary case retains its own prediction during the same pause. Neither choice changes mastery, due dates, grading or the run list.

## Numerical treatment

The pure entry point is `inspectChange(rig, values, t)` in [inspect.ts](../src/inspection/inspect.ts). It normalizes the supplied controls and passes the same replay fraction to both solves. Each result preserves its original metric, warning and accompanying facts. Source links, signs, governing equations and the complete range remain in the lab’s model notes.

The module never infers a tie from rounded text. For example, a still-moving sled can have a smaller negative acceleration than a nearly identical run, and tiny positive stress remains distinguishable just inside a rail support. [displayPair](../src/inspection/display.ts) expands the number of significant figures until distinct readings display distinctly.

Some inputs have a known exact result which floating-point operations can obscure. Due north has zero east projection. Two equal waves half a cycle apart cancel. At first yield, plastic strain is zero. For sums and products [exact.ts](../src/inspection/exact.ts) evaluates the identity at the inputs’ decimal values using integer coefficients and powers of ten. It applies no tolerance interval. The original solver values remain in `before.reading` and `after.reading`. A proven identity affecting one side is recorded in that sample’s `exact` field. A shared identity is recorded in `identity`. When the correction changes a reading, **Numerical precision** explains it and exposes the raw values. The finite precision of the underlying solvers still applies away from these identities.

## Engineering and editorial review

These checks belong to the comparison exercise. They supplement the model cards and [chapter design reviews](design.md). The observations are based on simulations and source review, without independent instructor or hardware sign-off.

| Experiment | One change and one reading | Distinction checked |
| --- | --- | --- |
| 01-01 | Run time → raw encoder | The millimeter count precedes the panel’s unit label. No counts accumulate at release. |
| 01-02 | Belt speed → east velocity | Reversing the east component reverses the trend. A heading of ±90° gives exact zero. |
| 01-03 | Return speed → displacement | At the reversal itself the tray has had no time to travel back. |
| 01-04 | Chute height → signed arrival error | The two contacts can fall on opposite legs. The replay cursor does not move the arrival reading. |
| 02-01 | Third velocity marker → interval average | A window ending before the affected ramps excludes the change. |
| 02-02 | Halfway velocity → outgoing acceleration | The marker ends one ramp and starts the next, so the response reverses at halfway. |
| 02-03 | Third velocity marker → distance | Reversing through zero can shorten travel even with equal speed at the marker. |
| 02-04 | Speed ceiling → farthest stop | The acceleration bound can exhaust the available time before either ceiling is reached. |
| 03-01 | Isolated body → horizontal force sum | Separating the load changes the mass included in the sum. Exact cable and drag balance survives the change. |
| 03-02 | Brake force → signed acceleration | A stronger brake can already be off while a weaker one is still slowing the sled. |
| 03-03 | Stopping stroke → power on the sled | Compare equal fractions of the stops and retain the negative work sign. |
| 03-04 | Pulse shape → stroke | Symmetric pulses give the same stroke. A front-loaded ramp reduces it. |
| 04-01 | Pull magnitude → applied moment | A through-pivot pull leaves the independent couple. A downward pull makes a negative contribution. |
| 04-02 | Support spacing → pin reaction | Crossing the lamp with the roller can reverse the required anchor force. |
| 04-03 | Base span → tie tension | At a fixed rise and vertical load, a shallower roof needs more horizontal thrust. |
| 04-04 | Friction coefficient → push reached | Slip, lift and requested force compete. More grip cannot correct a moment imbalance. |
| 05-01 | Original area → engineering stress | Extension is an independent measured input. The area conversion is N/mm² to MPa. |
| 05-02 | Young’s modulus → accumulated plastic strain | At fixed yield stress the stiffer specimen can yield at less strain. Unloading preserves the set. |
| 05-03 | Area of A → force in B | B carries no load at first engagement. More stiffness in A can leave B slack. |
| 05-04 | Bore fraction → peak shear stress | The bore is a diameter fraction and its effect on polar moment is fourth order. |
| 06-01 | Cut location → cut shear | Shear at the point force uses the value just to its right. |
| 06-02 | Stem width → centroid height | Check by subtracting the missing rectangles from the outer envelope. |
| 06-03 | Rail orientation → bending stress | Stress falls fourfold at midspan. Both orientations give zero at a support. |
| 06-04 | End restraint → Euler threshold | The effective length doubles when two pins give way to a cantilever. |
| 07-01 | Pulley radius → belt velocity | Check both directions and the instant of motor reversal. |
| 07-02 | Pulley radius → belt force | Match the radius product to rotor inertia divided by head mass. Flag an optimum beyond either control limit. |
| 07-03 | Damping → signed position error | An instantaneous crossing or negative peak cannot identify the decay envelope. |
| 07-04 | Split delay → steady amplitude | A single command ignores the delay. Equal periodic commands can cancel exactly. |
| 08-01 | Idler → delivered power | An ideal extra mesh changes direction while preserving power magnitude. |
| 08-02 | Nut factor spread → maximum stretch | The smallest nut factor gives the largest tension and stretch. |
| 08-03 | Preload → bolt tension | Once both setups lose clamp, they agree even at high initial tension. |
| 08-04 | Bolt load fraction → worst fatigue index | Opening can hold the high tension fixed while the low tension rises and the stress swing shrinks. |
| 09-01 | Volume → inventory | The response depends on whether the gas can cross the system boundary. |
| 09-02 | Volume ratio → stored energy | Isothermal, isobaric and adiabatic paths can give all three trends. |
| 09-03 | Order of operations → work so far | Intermediate states differ. Only the completed paths guarantee the same endpoint. |
| 09-04 | Recovery → entropy generated | Regenerated heat changes the irreversible reservoir transfer while the gas follows the same loop. |
| 10-01 | Density → gauge pressure head | A vented surface cancels density. The two signs of cover pressure give opposite effects. |
| 10-02 | Bore → mean speed | Hold branch flow fixed, including its zero endpoint. |
| 10-03 | Flow → Darcy factor | Preserve the absent channel at zero and the interpolation warning between Reynolds numbers 2,300 and 4,000. |
| 10-04 | Resistance of B → flow through A | More resistance in one branch can help its neighbor while reducing total flow. |
| 11-01 | Contact resistance → joint temperature drop | The steady heat rate is prescribed and common to the series path. |
| 11-02 | Fin efficiency → temperature rise | A bare base has no added area for an efficiency change to affect. |
| 11-03 | Emissivity → net radiation | A colder receiver gains heat when both emission and absorption increase. |
| 11-04 | Air-side coefficient → temperature | A powered cold start can reverse the ordering as the case warms above ambient. |
| 12-01 | Service temperature → minimum gap | Apply each expansion coefficient to its own extreme size and preserve exact contact. |
| 12-02 | Strip tolerance → minimum gap | Count both strips. A tighter production stack leaves the individual gauge indication alone. |
| 12-03 | Path count → wall margin | One more full perimeter uses one pitch on each wall. The margin is per side. |
| 12-04 | Upper service temperature → current tight gap | The shared-coefficient model can grow the wrong gap. Show its fixture discrepancy and any extrapolation. |

## Verification and extension

Run `node --import tsx --test tests/inspection/*.test.ts`. The equation suite checks each side with separately written calculations. These include a fixed-point pipe friction calculation, a half-angle harmonic response, an algebraic parallel-flow calculation, and a midpoint integration with refinement for nonlinear radiation. The contract suite checks all 219 controls, both named conditions for each case and 1,152 seeded manual setups. The precision and limit suites include the two sides of physical transitions and explicitly missing outputs.

For a local server, the optional command `MM_TEST_URL=http://127.0.0.1:5274 node --import tsx tests/inspection/workshop.ts` exercises the guest interface. Use `MM_BROWSER_CHANNEL=chromium` for bundled Chromium, `MM_INSPECTION_IDS=06-03,10-03` to select a subset and `MM_INSPECTION_AXE=1` to include accessibility scans. The runner blocks outside requests, uses a temporary profile, compares local record revisions and captures no media.

The workshop check exercises keyboard predictions, saved comparison retention and replay controls. It checks both sets of readings between 320 and 1,440 CSS pixels. A narrow-screen check caught a long label squeezing the fixed volume ratio in 09-04. Values now keep their width while longer labels wrap. The [browser tests](../tests/browser/inspection.spec.ts) also exercise lazy opening, focus when switching cases, the zero-flow Darcy limit and a change in rail orientation.

To add a case, register its stable lesson ID in the relevant chapter file under `src/inspection`. Select one control, two reachable destinations and a single solver channel. Write the physical setup, an interpretation that survives changes of direction or contact, a concrete limit, and two revised setups whose predictions differ. Declare a missing reading only where the model intentionally omits it. Add an independent equation and a boundary test before including the case in the course audit.

## Equal fatigue indices

Two different tightening conditions can put the same demand on the joint. At 11 N·m and zero nut-factor spread, a pull from 4.5 to 8 kN gives U = 17/58 at both C = 0.20 and C = 0.40. A floating-point subtraction once classified the difference as a fall of about 5.55 × 10⁻¹⁷. The comparison now evaluates the equivalent expression proportional to nine times maximum bolt tension minus seven times minimum tension at both ends of the preload range. It works with exact decimal inputs and a common scale. The displayed stresses and index still come from the shared model.

Over 1,734,425 combinations of grid inputs the separate integer check found 47,868 ties, including 30 that the old comparison misclassified. The [regression cases](../tests/inspection/mount.test.ts) check exact ties and small torque changes in either direction.
