import { ArrowRight } from 'lucide-react'
import { digits, Link, readable, useRoute } from '../core/route'
import { useSaved } from '../core/vault'
import { useJourney } from '../core/shelf'
import { Back, Fold, Journal, Mark, Slider, Tag } from '../ui/base'
import { Select } from '../ui/controls'
import { Equation } from '../ui/math'
import { gaugePath, readGauge, stopLink, stationText } from '../rail/transfer'
import {
  survey,
  alarmFeedback,
  alarms,
  alarmNames,
  freshSurvey,
  initialSpot,
  checkPark,
  bounds,
  type Spot,
  type SurveyDraft,
} from '../rail/stations'

const side = (edge: boolean) => (edge ? 'On edge' : 'Flat')
const mm = (x: number) => readable(x, 4) + ' mm'
const reference = survey(false, 100, 100)
const surveyAt = (s: Spot) => survey(s.edge, s.carriage, s.probe)

export function RailSurvey() {
  const { query } = useRoute()
  const frame = readGauge(query)
  const [s, save] = useSaved<SurveyDraft>('rail-survey', freshSurvey)
  const patch = (p: Partial<SurveyDraft>) => save((v) => ({ ...v, ...p }))
  const { prediction, opened, spot, baseline } = s
  const set = (p: Partial<Spot>) => save((v) => ({ ...v, spot: { ...v.spot, ...p } }))
  const row = surveyAt(spot)
  const { edge, carriage, probe } = spot
  const hint = frame ? { edge: frame.edge, carriage: frame.carriage, probe: frame.probe } : null
  const change = (next: Spot) =>
    save((old) => ({ ...old, spot: next, opened: true, prediction: old.prediction || 'unsure' }))
  const destination = stopLink(edge, carriage, probe, frame)
  const transferable = destination.includes('&c=')
  useJourney({
    id: '06-03',
    name: 'One gauge, two readings',
    route: frame?.url ?? gaugePath,
    detail: opened
      ? side(edge) + ' · carriage at ' + mm(carriage) + ' · probe at ' + mm(probe)
      : 'Can a gauge under the camera miss the largest drop?',
    minutes: opened ? 4 : 7,
  })
  function reveal() {
    patch({ prediction: prediction || 'unsure', opened: true, spot: initialSpot })
    requestAnimationFrame(() => document.getElementById('scanner-results')?.focus())
  }
  return (
    <div className="page flow">
      <div className="between">
        <Back href={frame?.back ?? '/lesson/06-03'}>
          {!frame || frame.back === '/lesson/06-03' ? 'Night shoot' : 'Return to the lab'}
        </Back>
        <div className="row">
          <Mark id="rail-survey" title="One gauge, two readings" />
          <Journal id="rail-survey" title="One gauge, two readings" />
        </div>
      </div>
      <header className="stack">
        <Tag>Field test / 06.03</Tag>
        <h1>One gauge, two readings</h1>
        <p className="lead">
          One gauge follows the camera. A laser scans the entire rail. Each sounds an alarm if it detects more
          than 0.50 mm of downward movement. Will they agree?
        </p>
      </header>
      {!opened ? (
        <section className="split head-rule">
          <div className="stack">
            <h2>The rehearsal</h2>
            <p>
              The camera stops 100 mm from the pin at A. The roller at B is 1,000 mm from A. The camera is the
              only load, a downward force of 100 N. The 40 × 10 mm bar lies flat with 10 mm vertical.
            </p>
            <p>
              Take the steel’s elastic modulus as 200 GPa. Assume small, static bending of a uniform rail.
              Ignore contact effects, weight, shear and vibration.
            </p>
            <Fold title="Where do the instruments look?">
              <p>
                The gauge reads a single point directly below the camera. The laser finds the largest drop
                anywhere along the rail while the carriage is stationary. Both use the unloaded rail as zero.
              </p>
            </Fold>
          </div>
          <div className="stack">
            <fieldset className="choices">
              <legend>Which alarm will sound in this rehearsal?</legend>
              {alarms.map(([id, title]) => (
                <label key={id}>
                  <input
                    type="radio"
                    name="alarm"
                    checked={prediction === id}
                    onChange={() => patch({ prediction: id })}
                  />
                  {title}
                </label>
              ))}
            </fieldset>
            <div className="actions">
              <button className="primary" onClick={reveal}>
                Check the readings <ArrowRight size={17} />
              </button>
            </div>
            {frame && (
              <p className="caption">
                The frame you brought from the workshop is ready to try after the rehearsal.
              </p>
            )}
          </div>
        </section>
      ) : (
        <>
          <div className="split head-rule">
            <section className="stack">
              <h2 id="scanner-results" tabIndex={-1}>
                Move the probe
              </h2>
              {hint && (
                <div className="inkline stack-tight">
                  <span>
                    From the workshop · {side(hint.edge)} · {mm(hint.carriage)} from A
                  </span>
                  <div className="actions">
                    <button className="secondary" onClick={() => change(hint)}>
                      Use this frame
                    </button>
                  </div>
                </div>
              )}
              <p>
                Place the camera, then move just the probe. Measure both positions from the left support. Only
                the carriage loads the beam.
              </p>
              <Select
                label="Rail orientation"
                options={[
                  [0, 'Flat'],
                  [1, 'On edge'],
                ]}
                value={Number(edge)}
                set={(v) => set({ edge: !!v })}
              />
              <Slider
                label="Carriage from A"
                value={carriage}
                min={0}
                max={1000}
                step={1}
                unit="mm"
                edit
                entryText={stationText}
                set={(carriage) => set({ carriage })}
              />
              <Slider
                label="Probe from A"
                value={probe}
                min={0}
                max={1000}
                step={1}
                unit="mm"
                edit
                entryText={stationText}
                set={(probe) => set({ probe })}
              />
              <div className="actions">
                <button className="secondary" onClick={() => set({ probe: carriage })}>
                  Under the camera
                </button>
                <button
                  className="secondary"
                  disabled={row.place === null}
                  onClick={() => set({ probe: row.place! })}
                >
                  Find the low point
                </button>
              </div>
              <div className="actions">
                <button className="link" onClick={() => patch({ baseline: spot })}>
                  {baseline ? 'Replace comparison' : 'Keep for comparison'}
                </button>
                <button className="link" onClick={() => change(initialSpot)}>
                  Restore rehearsal
                </button>
              </div>
            </section>
            <section className="stack">
              <h2>Watch both instruments</h2>
              <div className="stack" role="status" aria-atomic="true">
                <dl className="ledger">
                  <div>
                    <dt>Camera drop</dt>
                    <dd>{digits(row.model.sag, 5)} mm</dd>
                  </div>
                  <div>
                    <dt>Probe drop</dt>
                    <dd>{digits(row.reading, 5)} mm</dd>
                  </div>
                  <div>
                    <dt>Largest drop</dt>
                    <dd>{digits(row.peak, 5)} mm</dd>
                  </div>
                </dl>
                <p className="inkline">
                  <b>{alarmNames(row)}</b>{' '}
                  {row.place === null
                    ? 'At a support the load goes straight into the support. Every point stays level.'
                    : 'The rail is lowest ' +
                      mm(row.place) +
                      ' from A. The largest bending moment is under the camera at ' +
                      mm(carriage) +
                      '.'}
                </p>
              </div>
              <p>
                The camera gauge travels with the load. The probe stays at the position you choose. The
                scanner compares all stations, including both supports.
              </p>
              {baseline && <Comparison saved={baseline} now={spot} clear={() => patch({ baseline: null })} />}
              <Fold title="Check the setup and assumptions">
                <p>
                  A 100 N point load moves slowly along a uniform steel rail with E = 200 GPa. A is a pin and
                  B a roller 1 m away. The 40 × 10 mm rectangle is 10 mm deep when flat and 40 mm deep on
                  edge. Each trial uses a fixed load position and an unloaded horizontal reference.
                </p>
                <p>
                  The elastic bending model omits rail weight, shear, local contact, rotation of the camera
                  head and vibration. All readings are simulated.
                </p>
              </Fold>
            </section>
          </div>
          <div className="split head-rule">
            <section className="stack">
              <h2 className="subhead">The original prediction</h2>
              <p>
                At the 100 mm mark on the flat rail you chose “{alarms.find(([id]) => id === prediction)?.[1]}
                ”. {alarmFeedback(prediction)}
              </p>
              <p>
                In that rehearsal the camera drops {mm(reference.model.sag)}. The lowest point is{' '}
                {mm(reference.place!)} from A and drops {digits(reference.peak, 5)} mm.
              </p>
              <Fold title="Why isn’t the lowest point under the load?">
                <p>
                  The bending moment tells you where the curve bends most sharply on this uniform rail. A low
                  point needs zero slope. The beam can still be heading down as it passes the load.
                </p>
                <p>
                  With the camera in the left half, measure the camera distance a from A and the probe
                  distance u from B. On the long segment to the right of the camera, the downward drop is
                </p>
                <Equation value={String.raw`w(u)=\frac{Pa u}{6LEI}\left(L^2-a^2-u^2\right)`} />
                <p>
                  Differentiate with respect to u. The slope vanishes when 3u² = L² − a². Subtract u from the
                  span L to get the station from A. Reflect the result when the load is on the right. For a
                  centered load the two locations coincide.
                </p>
                <Link className="link" href="/lesson/02-02">
                  Review the local slope
                </Link>
              </Fold>
              <button
                className="link"
                onClick={() => patch({ opened: false, prediction: '', checked: false })}
              >
                Repeat the rehearsal
              </button>
            </section>
            <Parking s={s} patch={patch} />
          </div>
          <section className="head-rule stack">
            <h2>What if the probe pushed back?</h2>
            <p>
              Replace the noncontact probe with a stop. If it takes some of the load, the shape of the rail
              changes. Will the low point stay where you just found it?
            </p>
            {!transferable ? (
              <p className="caption">
                To transfer this setup, choose a camera mark from 1 to 999 mm and a probe mark from 100 to 900
                mm. You can also start with a centered load.
              </p>
            ) : (
              <p className="caption">
                Ready to copy · {side(edge)} · camera at {mm(carriage)} · stop at {mm(probe)}
              </p>
            )}
            <div className="actions">
              <Link className="primary" href={destination}>
                {!transferable ? 'Try the center stop' : 'Test a stop here'} <ArrowRight size={17} />
              </Link>
              <Link className="link" href="/harder/06-03">
                Try a different section
              </Link>
            </div>
          </section>
        </>
      )}
    </div>
  )
}

function Comparison({ saved, now, clear }: { saved: Spot; now: Spot; clear: () => void }) {
  const a = surveyAt(saved),
    b = surveyAt(now)
  const entries = [
    ['Section', side(saved.edge), side(now.edge)],
    ['Camera from A', mm(saved.carriage), mm(now.carriage)],
    ['Probe from A', mm(saved.probe), mm(now.probe)],
    ['Camera drop', mm(a.model.sag), mm(b.model.sag)],
    ['Probe drop', mm(a.reading), mm(b.reading)],
    ['Largest drop', mm(a.peak), mm(b.peak)],
    ['Low point from A', a.place === null ? 'Level' : mm(a.place), b.place === null ? 'Level' : mm(b.place)],
  ]
  return (
    <div className="stack-tight">
      <div className="scroll">
        <table>
          <caption>Two simulated takes</caption>
          <thead>
            <tr>
              <th scope="col">Reading</th>
              <th scope="col">Saved</th>
              <th scope="col">Now</th>
            </tr>
          </thead>
          <tbody>
            {entries.map(([k, l, r]) => (
              <tr key={k}>
                <th scope="row">{k}</th>
                <td>{l}</td>
                <td>{r}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="link" onClick={clear}>
        Clear comparison
      </button>
    </div>
  )
}

function Parking({ s, patch }: { s: SurveyDraft; patch: (p: Partial<SurveyDraft>) => void }) {
  const check = s.checked ? checkPark(s.mark) : null
  return (
    <section className="stack">
      <h2 className="subhead">Where can the crew park?</h2>
      <p>
        Use the flat rail. Start at A and travel toward the center. Find the last whole millimeter mark where
        neither alarm sounds. This is a parking test. The director still needs the actual shot at midspan.
      </p>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault()
          if (s.mark.trim()) patch({ checked: true })
        }}
      >
        <label className="field">
          Last clear mark from A, mm
          <input
            value={s.mark}
            onChange={(e) => patch({ mark: e.target.value, checked: false })}
            maxLength={100}
            inputMode="decimal"
          />
        </label>
        <div className="actions">
          <button className="primary" disabled={!s.mark.trim()}>
            Check this mark
          </button>
        </div>
        <div role="status">{check && <p className="inkline">{check.message}</p>}</div>
      </form>
      {check?.correct && (
        <button
          className="secondary"
          onClick={() => {
            patch({
              spot: { edge: false, carriage: 1000 - bounds.scan.last, probe: 1000 - bounds.scan.last },
            })
            document.getElementById('scanner-results')?.focus()
          }}
        >
          Test the matching mark near B
        </button>
      )}
      <Fold title="Show both boundaries">
        <p>
          The camera first reaches the limit {mm(bounds.camera.limit)} from A. The full-span scanner gets
          there much earlier at {mm(bounds.scan.limit)}. Both readings rise as the carriage approaches
          midspan. Start from B and the distances repeat in reverse.
        </p>
      </Fold>
    </section>
  )
}
