import { ArrowRight } from 'lucide-react'
import { digits, Link, readable, useRoute } from '../core/route'
import { useSaved } from '../core/vault'
import { useJourney } from '../core/shelf'
import { Back, Fold, Journal, Mark, Slider, Tag } from '../ui/base'
import { Select } from '../ui/controls'
import { Equation } from '../ui/math'
import { gaugePath, readStop, scanOrigin, stopPath, stationText, stopLink } from '../rail/transfer'
import {
  profile,
  configuration,
  stand,
  startStand,
  type Stand,
  type StandResult,
  type Support,
} from '../rail/contact'
import { experiments, forceFeedback, models, ruleFeedback, startingDraft } from '../rail/standLesson'
import type { StandDraft } from '../rail/benchSchema'

const mm = (n: number) => readable(n, 6) + ' mm'
const N = (n: number) => readable(n, 4) + ' N'
const side = (edge: boolean) => (edge ? 'On edge' : 'Flat')
const options: [Support, string][] = [
  ['rigid', 'Rigid'],
  [32, 'Spring'],
  [0, 'Removed'],
]

function move(id: string) {
  requestAnimationFrame(() => {
    const node = document.getElementById(id)
    node?.focus({ preventScroll: true })
    node?.scrollIntoView({ block: 'start', behavior: 'instant' })
  })
}

export function RailStand() {
  const { query } = useRoute(),
    frame = readStop(query),
    origin = scanOrigin(query)
  const [d, save] = useSaved<StandDraft>('rail-stand', startingDraft)
  const patch = (p: Partial<StandDraft>) => save((v) => ({ ...v, ...p }))
  const change = (trial: Partial<Stand>) => save((old) => ({ ...old, trial: { ...old.trial, ...trial } }))
  const { trial, rule, opened, worked, estimate } = d
  const { loadAt, stopAt, stiffness, edge, gap } = trial
  const r = stand(trial)
  const taken = frame && { ...startStand, edge: frame.edge, loadAt: frame.loadAt, stopAt: frame.stopAt }
  const atProbe =
    taken &&
    taken.loadAt === loadAt &&
    taken.stopAt === stopAt &&
    taken.edge === edge &&
    taken.stiffness === stiffness &&
    taken.gap === gap
  const launch = (p?: Stand) => {
    patch({ opened: true, rule: rule || 'skip', trial: p ?? startStand })
    move('stand-controls')
  }
  useJourney({
    id: '06-03',
    route: frame?.url ?? (origin ? stopLink(false, 0, 0, origin) : stopPath),
    name: 'The third support',
    detail: opened
      ? side(edge) + ' · camera at ' + mm(loadAt) + ' · stop at ' + mm(stopAt)
      : 'What can equilibrium tell you about a third support?',
    minutes: opened ? 5 : 9,
  })
  return (
    <div className="page flow">
      <div className="between">
        <Back href={origin?.url ?? gaugePath}>Return to the gauges</Back>
        <div className="row">
          <Mark id="rail-stop" title="The third support" />
          <Journal id="rail-stop" title="The third support" />
        </div>
      </div>
      <header className="stack">
        <Tag>Statics / 04.02 + 06.03</Tag>
        <h1>The third support</h1>
        <p className="lead">
          The crew slides a stop under the rail. If the camera is centered, does each support carry a third of
          the load?
        </p>
      </header>
      {!opened ? (
        <div className="split head-rule">
          <section className="stack">
            <h2 tabIndex={-1} id="center-start">
              Start with the gap
            </h2>
            <p>
              Two level seats, A and B, are 1,000 mm apart. The unloaded rail rests on them. A rigid stop C
              sits 0.50 mm below the rail at midspan. The camera applies 100 N downward directly above C.
            </p>
            <p>
              The flat section is 40 mm wide and 10 mm tall. Use E = 200 GPa. Without the stop, the center
              would drop 3.125 mm. At that point, a 1 N upward force would remove 0.03125 mm of drop.
            </p>
            <Assumptions />
            {taken && (
              <div className="inkline stack">
                <p>
                  Your scanner trial has the camera at {mm(taken.loadAt)} and the probe at {mm(taken.stopAt)}.
                  You can investigate it separately from this centered example.
                </p>
                <button className="secondary" onClick={() => launch(taken)}>
                  Start with the probe position
                </button>
              </div>
            )}
          </section>
          <section className="stack">
            <h2>What determines the force?</h2>
            <fieldset className="choices">
              <legend>Choose a way to solve for the vertical reactions.</legend>
              {models.map(([id, text]) => (
                <label key={id}>
                  <input
                    type="radio"
                    name="rule"
                    checked={id === rule}
                    onChange={() => patch({ rule: id })}
                  />
                  {text}
                </label>
              ))}
            </fieldset>
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault()
                launch()
              }}
            >
              <label className="field">
                Your estimate of the upward force at C, N
                <input
                  value={estimate}
                  onChange={(e) => patch({ estimate: e.target.value })}
                  maxLength={100}
                  inputMode="decimal"
                  aria-describedby="force-tolerance"
                />
              </label>
              <small id="force-tolerance">Optional · within 0.05 N · equivalent force units accepted</small>
              <div className="actions">
                <button className="primary">
                  Check the center case <ArrowRight size={17} />
                </button>
              </div>
            </form>
            <Fold
              title="Give me a hint"
              whenOpened={() => {
                if (!worked) patch({ worked: true })
              }}
            >
              <p>
                Imagine removing the stop. Put back a single upward force at C. Increase it until the
                predicted drop just matches the gap.
              </p>
            </Fold>
          </section>
        </div>
      ) : (
        <>
          <div className="split head-rule">
            <section className="stack">
              <h2 id="stand-controls" tabIndex={-1}>
                Set the stop
              </h2>
              {taken && (
                <div className="inkline stack-tight">
                  <p>
                    From the scanner · {side(taken.edge)} · camera at {mm(taken.loadAt)} · rigid stop at{' '}
                    {mm(taken.stopAt)} · 0.50 mm gap
                  </p>
                  {atProbe ? (
                    <b>Using the scanner setup</b>
                  ) : (
                    <button className="secondary" onClick={() => change(taken)}>
                      Restore the scanner setup
                    </button>
                  )}
                </div>
              )}
              <label className="field">
                Try another setup
                <select
                  value=""
                  onChange={(e) => {
                    const entry = experiments[Number(e.target.value)]
                    if (entry && e.target.value) change(entry[1])
                  }}
                >
                  <option value="" disabled>
                    Choose a preset
                  </option>
                  {experiments.map(([name], i) => (
                    <option value={i} key={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <p>
                Measure from A. The sliders follow whole millimeter marks. Type a position to place the camera
                or stop between marks. The camera applies 100 N downward.
              </p>
              <Select
                label="Rail orientation"
                options={[
                  [0, 'Flat'],
                  [1, 'On edge'],
                ]}
                value={Number(edge)}
                set={(v) => change({ edge: !!v })}
              />
              <Slider
                label="Camera from A"
                min={1}
                max={999}
                step={1}
                value={loadAt}
                edit
                entryText={stationText}
                set={(loadAt) => change({ loadAt })}
                unit="mm"
              />
              <Select
                label="Support at C"
                options={options}
                value={stiffness === 'rigid' ? 'rigid' : stiffness === 0 ? 0 : 32}
                set={(stiffness) => change({ stiffness })}
              />
              <Slider
                label="Stop from A"
                min={100}
                max={900}
                step={1}
                value={stopAt}
                edit
                entryText={stationText}
                set={(stopAt) => change({ stopAt })}
                unit="mm"
                disabled={stiffness === 0}
              />
              <Slider
                label="Unloaded gap"
                min={0}
                max={4}
                step={0.001}
                value={gap}
                unit="mm"
                edit
                set={(gap) => change({ gap })}
                disabled={stiffness === 0}
              />
              {stiffness !== 'rigid' && stiffness > 0 && (
                <Slider
                  label="Stop stiffness"
                  min={1}
                  max={10000}
                  value={stiffness}
                  edit
                  set={(stiffness) => change({ stiffness })}
                  unit="N/mm"
                />
              )}
              <Assumptions />
            </section>
            <Readout r={r} />
          </div>
          <div className="split head-rule">
            <section className="stack">
              <h2 className="subhead">Your center prediction</h2>
              <p>
                {rule === 'skip' ? (
                  'You left the method open.'
                ) : (
                  <>For the original centered load, you chose “{models.find(([k]) => k === rule)?.[1]}”</>
                )}{' '}
                {ruleFeedback(rule)}
              </p>
              <p>
                {estimate.trim() && (
                  <>
                    You entered <b>{estimate}</b>.{' '}
                  </>
                )}
                {forceFeedback(estimate)} {worked && 'You opened the hint.'}
              </p>
              <p>
                The stop needs to remove 3.125 − 0.50 = 2.625 mm of drop. At 0.03125 mm per newton it supplies
                84 N. The two ends share the remaining 16 N equally.
              </p>
              <div className="actions">
                <button
                  className="secondary"
                  onClick={() => {
                    change(startStand)
                    move('stand-controls')
                  }}
                >
                  Restore the center case
                </button>
                <button
                  className="link"
                  onClick={() => {
                    patch({ opened: false })
                    move('center-start')
                  }}
                >
                  Edit the prediction
                </button>
              </div>
              <small>
                This is an open exercise. Inspecting the answers here has no effect on a graded test.
              </small>
            </section>
            <section className="stack">
              <h2 className="subhead">Try to lift an end</h2>
              <p>
                Place the camera 250 mm from A. Put a rigid stop at 500 mm and close the gap. If all seats
                stay in contact, what direction does B have to push?
              </p>
              <div className="actions">
                <button
                  className="secondary"
                  onClick={() => {
                    change({ ...startStand, loadAt: 250, gap: 0 })
                    move('stand-controls')
                  }}
                >
                  Try the quarter mark
                </button>
              </div>
              <Link className="link" href="/lesson/04-02">
                Review supports and equilibrium
              </Link>
              <Link className="link" href="/lesson/05-03">
                Work with compatible displacements
              </Link>
              <Link className="link" href="/harder/06-03">
                Change the section under a bracket
              </Link>
            </section>
          </div>
        </>
      )}
    </div>
  )
}

function Assumptions() {
  return (
    <Fold title="How the rail is supported">
      <p>
        A and B are level seats at 0 and 1,000 mm. They can push up, never pull down. Each allows free
        rotation. A separate horizontal guide holds the rail laterally and supplies no vertical force or
        moment. The adjustable stop C can push only after its gap closes.
      </p>
      <p>
        Use a uniform steel bar, either 40 mm wide by 10 mm deep or turned on edge, with E = 200 GPa.
        Deflection is positive downward. Vertical reactions are positive upward.
      </p>
      <p>
        Each position is a separate static experiment. The model assumes small deflections, linear elastic
        bending, rigid end seats and a frictionless point contact. It omits weight, local deformation, shear,
        torsion, impact and vibration. Results are simulated.
      </p>
    </Fold>
  )
}

function Readout({ r }: { r: StandResult }) {
  const { A, B, C, atStop, atCamera, free, flex, remaining, state, compression, input } = r
  const { stopAt, loadAt, stiffness, gap } = input
  const shape = profile(r)
  const released = state === 'liftA' ? 'A' : state === 'liftB' ? 'B' : null
  const before = released === 'A' ? r.trialA : r.trialB
  const up = released === 'A' ? -r.leftDrop : -r.rightDrop
  const allowed = shape.max <= 0.5 + 1e-12
  return (
    <section className="stack">
      <h2>Follow the load</h2>
      <div role="status" aria-atomic="true" className="stack">
        <dl className="ledger">
          <div>
            <dt>A · left</dt>
            <dd>{N(A)}</dd>
          </div>
          <div>
            <dt>C · stop</dt>
            <dd>{N(C)}</dd>
          </div>
          <div>
            <dt>B · right</dt>
            <dd>{N(B)}</dd>
          </div>
        </dl>
        <div className="inkline stack-tight">
          <b>{configuration[state]}</b>
          {released ? (
            <p>
              Holding both ends down would require a reaction of {N(before)} at {released}. A seat cannot
              pull. The rail lifts {mm(up)} clear of that seat. The other two contacts carry the load.
            </p>
          ) : state === 'absent' ? (
            <p>
              Only the end supports carry load. The reading at C is the free drop at the last stop position.
            </p>
          ) : state === 'open' ? (
            <p>
              The rail drops {mm(free)} at C. A gap of {mm(remaining!)} remains. The stop contributes no
              force.
            </p>
          ) : state === 'touch' ? (
            <p>The free drop matches the gap. The rail just touches C with zero reaction there.</p>
          ) : (
            <p>
              The rail drops {mm(atStop)} at C.{' '}
              {stiffness === 'rigid'
                ? 'The rigid stop limits movement at this point.'
                : 'The gap closes and the spring compresses ' + mm(compression) + '.'}{' '}
              {(A === 0 || B === 0) && 'An end can still touch while carrying zero load.'}
            </p>
          )}
        </div>
        <p>
          The camera drops <b>{mm(atCamera)}</b>.{' '}
          {shape.flat ? (
            'The entire beam remains level.'
          ) : (
            <>
              The greatest drop is <b>{mm(shape.max)}</b> at {shape.lowest.map(mm).join(' and ')} from A.
            </>
          )}{' '}
          {allowed ? 'The full span stays within 0.50 mm.' : 'Part of the span exceeds 0.50 mm.'}
        </p>
      </div>
      <Fold title="Check both equilibrium equations">
        <p>
          Vertical forces must sum to zero. About A, the 100 N camera turns clockwise. B and C supply
          counterclockwise moments. Distances below are in mm.
        </p>
        <Equation value={String.raw`R_A+R_C+R_B=100\ \mathrm{N}`} />
        <Equation value={String.raw`1000 R_B+c R_C=100 a`} />
        <p>
          Here a = {mm(loadAt)} and c = {mm(stopAt)}. The upward forces sum to {N(A + B + C)}. Their combined
          moment about A is {digits((1000 * B + stopAt * C) / 1000, 4)} N·m, matching the camera’s clockwise
          moment.
        </p>
        <p>
          Taking moments about B gives no new information. If all three contacts carry load, only the
          deformation of the rail and stop can tell us how the load divides.
        </p>
      </Fold>
      <Fold title="Calculate the stop reaction">
        <p>
          With C removed, the rail drops {mm(free)} at that station. Each newton upward there takes away{' '}
          {digits(flex, 8)} mm. Call the drop d, the movement per newton f and the initial gap g.
        </p>
        {state === 'absent' ? (
          <p>There is no third contact in this setup.</p>
        ) : (
          <>
            <p>
              First assume both end seats stay in contact. If d exceeds g, the rail and the top of the stop
              must move together. The spring takes an extra R<sub>C</sub>/k of movement. For a rigid stop, set
              1/k to zero.
            </p>
            <Equation value={String.raw`d-fR_C=g+R_C/k`} />
            <Equation value={String.raw`R_C=\max\left(0,\frac{d-g}{f+1/k}\right)`} />
            <p>
              With a {mm(gap)} gap{' '}
              {stiffness === 'rigid' ? 'and a rigid stop' : 'and a ' + readable(stiffness) + ' N/mm spring'},
              that first calculation gives {N(r.requested)} at C.
            </p>
            {released ? (
              <>
                <p>
                  This trial would make the reaction at {released} negative. Release that end and solve the
                  two remaining reactions by equilibrium.
                </p>
                <Equation
                  value={released === 'B' ? String.raw`R_C=100a/c` : String.raw`R_C=100(1000-a)/(1000-c)`}
                />
                <p>
                  The corrected value is {N(C)}. The unloaded tail extends in a straight line from the last
                  contact. Its rotation determines how far the free end rises.
                </p>
              </>
            ) : (
              <p>
                The trial gives no negative end reactions. It satisfies both equilibrium and the gap
                condition.
              </p>
            )}
          </>
        )}
      </Fold>
      <Fold title="Inspect the displacements">
        <div className="scroll">
          <table>
            <caption>Simulated drop in mm · negative means upward</caption>
            <thead>
              <tr>
                <th scope="col">Station</th>
                <th scope="col">From A, mm</th>
                <th scope="col">Drop, mm</th>
              </tr>
            </thead>
            <tbody>
              {(
                [
                  ['A', 0],
                  ['Camera', loadAt],
                  ['C', stopAt],
                  ['B', 1000],
                ] as const
              ).map(([label, x]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{readable(x, 4)}</td>
                  <td>{digits(r.deflection(x), 6)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The lowest point can move when a stop carries load. The calculation checks the ends and every
          section where the slope becomes zero.
        </p>
      </Fold>
      <Fold title="Where the method comes from">
        <p>
          The{' '}
          <a
            className="link"
            href="https://eng.libretexts.org/Bookshelves/Civil_Engineering/Structural_Analysis_(Udoeyo)/01%253A_Chapters/1.10%253A_Force_Method_of_Analysis_of_Indeterminate_Structures"
          >
            force method
          </a>{' '}
          turns one reaction into an unknown load. The{' '}
          <a
            className="link"
            href="https://web.mit.edu/kjb/www/Principal_Publications/Stability_and_Patch_Test_Performance_of_Contact_Discretizations_and_a_New_Solution_Algorithm.pdf#page=2"
          >
            unilateral contact conditions
          </a>{' '}
          rule out pulling at a seat or passing through it.
        </p>
      </Fold>
    </section>
  )
}
