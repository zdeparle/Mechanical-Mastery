import { useMemo, useState } from 'react'
import { digits } from '../format'
import type { Values } from '../types'
import { Estimate } from './Estimate'
import { LiveCheck } from './LiveCheck'
import { PairTable, Samples, signed } from './readings'
import { baseWatts, heaterSettings, heaterTest, heavy, spacings, standard, type TestCard } from './model'

const choices = [
  ['standard', 'Standard only'],
  ['heavy', 'Heavy only'],
  ['unknown', 'Still unknown'],
] as const
type Claim = (typeof choices)[number][0]

function conclusion(q: TestCard, claim: Claim) {
  if (q.verdict === 'unknown') {
    if (!q.change)
      return 'Both builds fit. The heater setting is unchanged. Separate reading errors can still produce a small difference.'
    return claim === 'unknown'
      ? 'Yes. Both builds fit both differences within the reading errors.'
      : 'Both builds still fit. A smaller miss does not rule out the other build.'
  }
  if (q.verdict === 'neither') return 'Neither build fits. Check the test conditions before using either model.'
  const winner = q.verdict === 'heavy' ? 'Heavy' : 'Standard'
  const other = q.verdict === 'heavy' ? q.a : q.b
  const time =
    Math.abs(other.first - q.first.difference) > Math.abs(other.second - q.second.difference)
      ? q.first.seconds
      : q.second.seconds
  return (
    (claim === q.verdict ? 'Yes. ' : '') +
    'Only ' +
    winner +
    ' fits. At ' +
    time +
    ' s the other prediction misses by ' +
    digits(other.miss, 3) +
    ' K, beyond the 0.20 K allowance.'
  )
}

function Evidence({ trial: q }: { trial: TestCard }) {
  const [claim, choose] = useState<Claim>()
  return (
    <div className="stack">
      <Samples first={q.first} second={q.second} />
      <p>
        Difference means repeat minus first run. A constant thermometer offset shared by both runs cancels. Each
        reading can still err independently by up to 0.10 K, including rounding. Allow ±0.20 K per difference.
      </p>
      <details className="fold">
        <summary>
          <span className="link">Predict a difference by hand</span>
        </summary>
        <p>
          For one build, subtract the first run’s energy balance from the repeat. Room temperature and steady
          electronics heat cancel. The difference d starts at zero and follows C × d′ = ΔP − Gd. Here ΔP ={' '}
          {signed(q.change, 0)} W and C/G = 75 s for either build. After t seconds, d(t) = (ΔP/G) × (1 − exp(−t/(75
          s))) in kelvins.
        </p>
      </details>
      <fieldset className="stack-tight">
        <legend>Which build fits both differences in this test?</legend>
        <div className="actions">
          {choices.map(([key, text]) => (
            <button
              type="button"
              key={key}
              aria-pressed={claim === key}
              className={claim === key ? 'primary' : 'secondary'}
              style={{ transition: 'none' }}
              onClick={() => choose(key)}
            >
              {text}
            </button>
          ))}
        </div>
      </fieldset>
      <div role="status" aria-label="Test conclusion" aria-atomic="true">
        {claim && <p className="inkline">{conclusion(q, claim)}</p>}
      </div>
      {claim && (
        <>
          <PairTable
            label="Predicted differences"
            headings={[q.first.seconds + ' s', q.second.seconds + ' s']}
            rows={[
              ['Standard (K)', signed(q.a.first, 3), signed(q.a.second, 3)],
              ['Heavy (K)', signed(q.b.first, 3), signed(q.b.second, 3)],
            ]}
          />
          <div className="stack-tight">
            <h3 className="minor">Could you rely on the same test next time?</h3>
            <p>
              The widest gap between predictions is <b>{digits(q.gap, 4)} K</b>. Two ±0.20 K bands just touch at a
              gap of 0.40 K.
            </p>
            <p>
              {q.goal
                ? 'The bands separate and the heater uses less power. This meets the test goal under the stated assumptions.'
                : q.separate
                  ? 'The bands separate. Can you keep them apart while turning the heater down from 6 W?'
                  : !q.change
                    ? 'The bands coincide. Create a power difference first. Waiting alone cannot separate these builds.'
                    : q.first.seconds === 120
                      ? 'The bands overlap even at the longest interval. Move the repeat heater farther from 6 W.'
                      : 'The bands overlap at both times. Try a larger power change or wait longer for the second reading.'}
            </p>
            {q.heater === 0 && <p>The heater is off. The electronics still generate heat.</p>}
          </div>
          <Estimate trial={q} />
        </>
      )}
    </div>
  )
}

export function HeaterTest({ values, position }: { values: Values; position: number }) {
  const [heater, setHeater] = useState(7)
  const [seconds, setSeconds] = useState(5)
  const trial = useMemo(() => heaterTest(heater, seconds), [heater, seconds])
  return (
    <div className="stack break-word" role="group" aria-label="Sealed camera test">
      <header className="stack-tight">
        <h2 className="minor">Which enclosure did the factory fit?</h2>
        <p className="caption">Ungraded simulation · One unknown camera</p>
        <p>
          Both builds have the same 75 s cooling time constant. Find a test that separates their predictions even
          at the measurement limits, using less than 6 W of heater power.
        </p>
      </header>
      <PairTable
        label="Supplier specifications"
        headings={['Standard', 'Heavy']}
        rows={[
          ['Capacity C (J/K)', String(standard.capacity), String(heavy.capacity)],
          ['Conductance G (W/K)', digits(standard.conductance, 2), digits(heavy.conductance, 2)],
        ]}
      />
      <p>
        The first run uses a {baseWatts} W heater. Keep the electronics on at their unknown, constant power. Match
        the initial case temperature, room temperature and airflow across runs. All heater power enters the case.
        Assume a uniform temperature and negligible radiation.
      </p>
      <div className="split">
        <label className="field">
          Repeat heater
          <select value={heater} onChange={(e) => setHeater(Number(e.currentTarget.value))}>
            {heaterSettings.map((w) => (
              <option key={w} value={w}>
                {w} W
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Read both runs at
          <select value={seconds} onChange={(e) => setSeconds(Number(e.currentTarget.value))}>
            {spacings.map((t) => (
              <option key={t} value={t}>
                {t} and {2 * t} s
              </option>
            ))}
          </select>
        </label>
      </div>
      <Evidence key={heater + '-' + seconds} trial={trial} />
      <LiveCheck values={values} position={position} change={trial.change} />
      <p className="small">
        Read{' '}
        <a target="_blank" rel="noreferrer" href="https://www.et.byu.edu/~vps/ME340/TABLES/5.1.pdf">
          BYU on lumped thermal capacity
        </a>{' '}
        and{' '}
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.itl.nist.gov/div898/handbook/mpc/section1/mpc113.htm"
        >
          NIST on measurement bias
        </a>
        .
      </p>
    </div>
  )
}
