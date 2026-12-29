import { useState } from 'react'
import { Fold } from '../ui/base'
import { Equation } from '../ui/math'
import { digits } from '../rigs/format'
import { crestNumbers, crestPair, residualText } from './ghost'
import { Data, Metrics } from './readouts'
import type { Metric, Report, Values } from './types'

/** The selected crest changes only the observation used for the estimate.
 * It never edits the recorded calibration or the submitted design. */
export function CrestGuide({ values, matched }: { values: Values; matched: boolean }) {
  const [cycles, choose] = useState(8)
  const { initial, observed, fitted } = crestPair(values.fitHz, values.fitZ, cycles)
  const height = digits(observed.height, 5)
  const predicted = digits(fitted.height, 5)
  const arrival = digits(observed.time * 1000, 4)
  const estimate = digits(fitted.time * 1000, 4)
  // The prompt compares the two printed readings. Only the unrounded RMS
  // of all samples determines whether a calibration meets the criterion.
  const cue = matched
    ? 'The release fit meets the RMS limit. Check how closely the later crests line up.'
    : height !== predicted
      ? fitted.height < observed.height
        ? 'Your crest is too low. Reduce the damping ratio to leave more motion after each cycle.'
        : 'Your crest is too high. Increase the damping ratio to lose more motion each cycle.'
      : arrival !== estimate
        ? fitted.time > observed.time
          ? 'The heights agree at this precision. Your crest arrives late. Raise the natural frequency.'
          : 'The heights agree at this precision. Your crest arrives early. Lower the natural frequency.'
        : 'These crests line up. Check the largest fit error in the full release record.'
  return (
    <div className="stack-tight">
      <label className="field">
        Compare crest 0 with
        <select value={cycles} onChange={(e) => choose(Number(e.currentTarget.value))}>
          {crestNumbers.map((n) => (
            <option key={n} value={n}>
              Crest {n}
            </option>
          ))}
        </select>
      </label>
      <p>
        Both traces start at {digits(initial, 3)} mm. Count positive crests so each interval spans a full
        cycle.
      </p>
      <div className="stack-tight">
        <p>
          <b>Simulated crest {cycles}</b> · {height} mm at {arrival} ms
        </p>
        <p>
          <b>Your crest {cycles}</b> · {predicted} mm at {estimate} ms
        </p>
        {fitted.time > 0.12 && <small>Your predicted crest lies beyond the 120 ms record.</small>}
        <p role="status">{cue}</p>
      </div>
      <Fold title="Estimate damping from two crests">
        <div className="stack-tight">
          <p>
            Compare the heights at their own peaks. Reading the fit when the simulated trace peaks can make a
            late crest look too short.
          </p>
          <p>
            Take the natural logarithm of the height ratio. Divide by{' '}
            {cycles === 1 ? 'one cycle' : cycles + ' cycles'} to find the logarithmic decrement δ, the loss in
            log amplitude per cycle.
          </p>
          <Equation
            value={String.raw`\delta=\frac{1}{${cycles}}\ln\frac{${digits(initial, 3)}}{${height}}`}
          />
          <p>Convert δ to the damping ratio ζ. Enter 100 times this fraction in the percent field.</p>
          <Equation value={String.raw`\zeta=\frac{\delta}{\sqrt{4\pi^2+\delta^2}}`} />
          <p>
            The simulated crests span {digits(observed.time, 7)} s. Divide the cycle count by this time for
            the damped frequency in Hz. Correct for damping to get the natural frequency.
          </p>
          <Equation value={String.raw`f_d=\frac{${cycles}}{${digits(observed.time, 7)}\,\mathrm{s}}`} />
          <Equation value={String.raw`f_n=\frac{f_d}{\sqrt{1-\zeta^2}}`} />
        </div>
      </Fold>
    </div>
  )
}

const calibration = ({ key }: Metric) => key === 'rms' || key.startsWith('fit')
const surface = ({ key }: Metric) => key.startsWith('face')

export function PrinterResults({ report, before }: { report: Report; before?: Report }) {
  const face = report.result.filter(surface)
  const residual = report.result.find((m) => m.key === 'residual')!
  const duration = report.result.find((m) => m.key === 'duration')!
  const matched = report.limits[0].pass
  return (
    <>
      <h3>Release of the original head</h3>
      <Data table={report.tables[0]} />
      <Metrics now={report.result.filter(calibration)} base={before?.result} />
      <h3 className="sub-rule">Selected head and drive</h3>
      <p>
        {matched
          ? 'These readings use the selected mass and stiffness. The force test drives the head directly with a 1 N sine wave. The frequency of peak displacement is independent of the split command. Compare the amplitudes under Test records.'
          : 'You can test a drive command now. Match the original release to see the selected head’s natural frequency, free ringing, force test and decay rate.'}
      </p>
      <Metrics now={report.result.filter((m) => !calibration(m) && !surface(m))} base={before?.result} />
      {face.length > 0 && (
        <section className="stack-tight sub-rule" aria-label="Surface inspection">
          <h3>Between the two edges</h3>
          <p>
            Inspect the 0.400 mm face from the first command deadline at 6 ms until just before the target
            falls at 13 ms. A late split still counts in this interval.
          </p>
          <Metrics now={face} base={before?.result} />
          <p>
            Select <b>Largest face error</b> in the replay. Compare that height error with the vibration
            envelope of {residualText(residual.value, 6)} mm at {digits(duration.value, 3)} ms. The 0.008 mm limit
            applies to the final envelope. This earlier height check is ungraded.
          </p>
        </section>
      )}
      <h3 className="sub-rule">Acceptance checks</h3>
    </>
  )
}
