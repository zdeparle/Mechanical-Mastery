import { useId, useMemo, useState } from 'react'
import { digits, readable } from '../format'
import type { Values } from '../types'
import { candidates, retest, retestFrame, sampledEstimate } from './model'

type Setup = { values: Values; position: number }
type Choice = 'light' | 'heavy' | 'equal'
const choices: [Choice, string][] = [
  ['light', 'A rings faster'],
  ['heavy', 'B rings faster'],
  ['equal', 'The frequencies still match'],
]
const replies: Record<Choice, string> = {
  light: 'A is lighter, but it also has a softer spring. B rings faster with the extra mass.',
  heavy: 'Yes. B loses a smaller fraction of its original frequency.',
  equal: 'Their bare ratios k/m match. Adding the same mass to unequal heads breaks that match. B rings faster.',
}
const advice = {
  offset: 'A started at +0.40 mm. Match that first sample before using the errors to judge the support.',
  frequency:
    'Fit the bare trace first. Crest spacing checks the damped frequency. Shrinking heights reveal the decay.',
  decay:
    'Your k/m matches A. Compare damping ratios next. Damping changes both the rate of decay and the crest spacing.',
  scaled: 'Your k/m and damping ratio match A. The bare motion agrees, but the repeat separates the two models.',
  match: 'Both releases match A. Try the Same ratio preset to see where B departs from A.',
}
const manual = 'https://www.egr.msu.edu/classes/me451/me451_labs/Fall_2015/ME451_MANUAL.pdf'

function Readings({ name, rows }: { name: string; rows: [string, string, string][] }) {
  return (
    <table>
      <caption className="sr">{name}</caption>
      <thead>
        <tr>
          <th scope="col">Reading</th>
          <th scope="col">Bare</th>
          <th scope="col">+50 g</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([label, a, b]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>{a}</td>
            <td>{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function rms(mm: number) {
  return mm > 0 && mm < 0.00001 ? '< 0.00001' : digits(mm, 5)
}

function Current({ values, position }: Setup) {
  const { mass, stiffness, amplitude, damping } = values
  const pair = useMemo(
    () => retest({ mass, stiffness, amplitude, damping }),
    [mass, stiffness, amplitude, damping],
  )
  const { bare, loaded } = pair,
    frame = retestFrame(pair, position)
  return (
    <section className="stack-tight">
      <h3 className="minor">Your controls at {readable(frame.ms, 4)} ms</h3>
      <p>
        The bare head uses your settings. The repeat keeps your spring and damper ({readable(bare.c, 4)} N·s/m).
        Both start at your selected offset, with zero velocity.
      </p>
      <Readings
        name="Current controls compared with a rigidly attached 50 g mass"
        rows={[
          ['Total mass (kg)', readable(bare.head.mass, 6), readable(loaded.head.mass, 6)],
          ['Damping ratio', readable(bare.head.damping, 6), readable(loaded.head.damping, 6)],
          ['Damped frequency (Hz)', digits(bare.fd, 4), digits(loaded.fd, 4)],
          ['Offset (mm)', digits(frame.bareMm, 5), digits(frame.loadedMm, 5)],
          ['RMS error (mm)', rms(bare.rms), rms(loaded.rms)],
        ]}
      />
      <p>
        Move the <strong>Run position</strong> slider to compare offsets. Both root mean square errors use all 481
        samples, every 0.25 ms from release through 120 ms. Each column compares against A under the same load,
        even with Reference hidden.
      </p>
      <p className="inkline">{advice[pair.diagnosis]}</p>
    </section>
  )
}

function Peaks({ cycles }: { cycles: number }) {
  const [guess, choose] = useState<number>()
  const { bare, loaded, mass, stiffness, stepMs, gapSteps } = useMemo(() => sampledEstimate(cycles), [cycles])
  const closest = Math.abs(mass - 0.2) < Math.abs(mass - 0.25) ? 0.2 : 0.25
  return (
    <>
      <Readings
        name="Positive crests sampled on head A"
        rows={[
          ['Elapsed time (ms)', digits(bare.ms, 2), digits(loaded.ms, 2)],
          ['Height (mm)', digits(bare.peakMm, 6), digits(loaded.peakMm, 6)],
        ]}
      />
      <p>
        Use the time t in seconds and crest height x in mm. Over {cycles === 1 ? 'one cycle' : cycles + ' cycles'},
        the damped frequency is {cycles}/t in Hz. The decay rate is α = ln(0.40 mm/x)/t.
      </p>
      <p>
        Multiply by 2π to get the damped angular frequency in rad/s. Square the result and add α² to get the
        squared natural angular frequency u. For the bare head, u = (2π × {cycles}/t)² + α² = k/m. With 0.050 kg
        added, u falls to k/(m + 0.050 kg).
      </p>
      <p>
        Eliminate k to find the bare mass.
        <br />m = 0.050 kg × u<sub>loaded</sub> / (u<sub>bare</sub> − u<sub>loaded</sub>)
      </p>
      <fieldset className="stack-tight">
        <legend>Which label is closer to the mass these samples imply?</legend>
        <div className="actions">
          {[0.2, 0.25].map((kg) => (
            <button
              type="button"
              className={guess === kg ? 'primary' : 'secondary'}
              // Swapping ink and paper through a crossfade loses text contrast.
              style={{ transition: 'none' }}
              key={kg}
              aria-pressed={guess === kg}
              onClick={() => choose(kg)}
            >
              {digits(kg, 2)} kg
            </button>
          ))}
        </div>
      </fieldset>
      <div role="status" aria-label="Mass estimate" aria-atomic="true">
        {guess !== undefined && (
          <p className="inkline">
            {guess === closest ? 'Yes.' : 'Check the time span.'} The estimate is <b>{digits(mass, 4)} kg</b>,
            closer to {digits(closest, 2)} kg.{' '}
            {cycles === 1
              ? 'One interval makes A look more like B. Compare four cycles.'
              : 'Try the other spans. A longer window can still give a slightly larger error.'}
          </p>
        )}
      </div>
      {guess !== undefined && (
        <div className="stack-tight">
          <Readings
            name="Decay and frequency estimates from the sampled crests"
            rows={[
              ['Frequency (Hz)', digits(bare.fd, 4), digits(loaded.fd, 4)],
              ['Decay (s⁻¹)', digits(bare.decay, 4), digits(loaded.decay, 4)],
              ['u (s⁻²)', digits(bare.omega2, 1), digits(loaded.omega2, 1)],
              ['Damper (N·s/m)', digits(bare.c, 3), digits(loaded.c, 3)],
            ]}
          />
          <p>
            Using the unrounded estimates gives k = m × u<sub>bare</sub> ≈ {digits(stiffness * 1000, 0)} N/m, or{' '}
            {digits(stiffness, 2)} kN/m. The damper estimates c = 2 × total mass × α should agree for exact crest
            readings.
          </p>
          <p>
            The chosen peaks are {gapSteps} sample intervals apart. A one-sample shift of {stepMs} ms is{' '}
            {readable(100 / gapSteps, 1)}% of that time difference. Timing errors matter when you subtract the two
            values of u. Exact crest times and heights recover 0.20 kg and 80 kN/m.
          </p>
        </div>
      )}
    </>
  )
}

function Timing() {
  const [cycles, setCycles] = useState(1)
  return (
    <details className="fold">
      <summary>
        <span className="link">Can the samples point to the wrong mass?</span>
      </summary>
      <div className="stack">
        <p>
          Set the scale reading aside. Use only A’s two simulated records. Start at the +0.40 mm release and count
          later positive crests. Use the highest nearby sample. A true crest can fall between samples.
        </p>
        <label className="field">
          Count from release
          <select value={cycles} onChange={(e) => setCycles(Number(e.currentTarget.value))}>
            <option value="1">First positive crest</option>
            <option value="4">Fourth positive crest</option>
            <option value="8">Eighth positive crest</option>
          </select>
        </label>
        <Peaks key={cycles} cycles={cycles} />
        <p className="small">
          Michigan State ME 451 on{' '}
          <a target="_blank" rel="noreferrer" href={manual + '#page=11'}>
            free decay
          </a>{' '}
          and{' '}
          <a target="_blank" rel="noreferrer" href={manual + '#page=18'}>
            known added masses
          </a>
          .
        </p>
      </div>
    </details>
  )
}

export function MassRetest({ values, position }: Setup) {
  const id = useId()
  const [choice, select] = useState<Choice>()
  const [checked, show] = useState(false)
  return (
    <div className="stack break-word" role="group" aria-label="Added mass test">
      <header className="stack-tight">
        <h2 className="minor">Can motion alone tell these heads apart?</h2>
        <p className="caption">Ungraded simulation · Two fixed models</p>
        <p>Both heads ring at {digits(candidates.bareHz, 4)} Hz. Their entire displacement records match.</p>
        <ul>
          <li>
            <b>A</b> carries 0.20 kg on an 80 kN/m spring.
          </li>
          <li>
            <b>B</b> carries 0.25 kg on a 100 kN/m spring.
          </li>
        </ul>
        <p id={id + '-test'}>
          Both start from rest at +0.40 mm with damping ratio 0.020. Attach 50 g rigidly to each and repeat the
          release from the same offset. Each support keeps its stiffness and viscous damper. The attachment adds no
          damping.
        </p>
      </header>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault()
          if (choice) show(true)
        }}
      >
        <fieldset aria-describedby={id + '-test'}>
          <legend>Which head has the higher damped frequency with the extra 50 g?</legend>
          <div className="choices">
            {choices.map(([key, label]) => (
              <label key={key}>
                <input
                  type="radio"
                  name={id}
                  value={key}
                  checked={choice === key}
                  onChange={() => {
                    select(key)
                    show(false)
                  }}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <button className="secondary" type="submit" disabled={!choice}>
          Check the repeat
        </button>
      </form>
      <div role="status" aria-label="Frequency result" aria-atomic="true">
        {checked && choice && (
          <p className="inkline">
            {replies[choice]} A drops to <b>{digits(candidates.lightHz, 4)} Hz</b> and B to{' '}
            <b>{digits(candidates.heavyHz, 4)} Hz</b>.
          </p>
        )}
      </div>
      {checked && (
        <>
          <p>
            The added 50 g increase A’s mass by 25% and B’s by 20%. Each damper keeps its own coefficient c, so the
            damping ratio ζ = c/(2√(km)) falls. The repeat traces differ by {digits(candidates.heavyError, 6)} mm
            RMS. If the attachment stiffens the support or introduces a second mode, the change can no longer be
            attributed to added mass alone.
          </p>
          <Current values={values} position={position} />
          <details className="fold">
            <summary>
              <span className="link">Compare the mass slider with a rigid attachment</span>
            </summary>
            <div className="stack-tight">
              <p>
                Start with A and change only <strong>Toolhead mass</strong> to 0.25 kg. The controls keep ζ at
                0.020, as in the revised 07-04 challenge. This implies a stronger damper. Its coefficient c rises
                from {digits(candidates.lightC, 4)} to {digits(candidates.sliderC, 4)} N·s/m.
              </p>
              <p>
                At the same total mass, the slider gives {digits(candidates.sliderHz, 4)} Hz. With the rigid
                attachment c stays fixed, ζ falls to {digits(candidates.loadedRatio, 6)} and A rings at{' '}
                {digits(candidates.lightHz, 4)} Hz.
              </p>
            </div>
          </details>
          <Timing />
        </>
      )}
    </div>
  )
}
