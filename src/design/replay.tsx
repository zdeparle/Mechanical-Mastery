import { useEffect, useState } from 'react'
import { Link, shortDate } from '../core/route'
import { useSaved, useVault } from '../core/vault'
import type { SavedRun } from '../core/shelf'
import type { Rig } from '../rigs/types'
import { Fold, type Note } from '../ui/base'
import { MetricList } from '../ui/rig'
import { Select, useTransport } from '../ui/controls'
import { Checks, Differences } from './decision'
import { checked, labels } from './evaluate'
import { station } from './moment'
import { address, noteId, pinned, questions, replayChanges, same, type Saved } from './records'
import { controls, trial } from './trial'
import { transfer } from './conditions'

function failureNote(saved: Saved, t: number, text: string): Note {
  const d = saved.record
  return {
    id: noteId(d),
    title: d.title + ' · ' + station(d.skill, saved.evaluation.a, t),
    text,
    route: address(d, false, t),
  }
}

function Timeline({ saved, rig, at }: { saved: Saved; rig: Rig; at: number }) {
  const { record: d, evaluation: ev } = saved
  const [pin, store] = useSaved('note:' + noteId(d), failureNote(saved, ev.moment.at, ''))
  const frame = pin?.text ? pinned(d, pin.route) : undefined
  const text = frame === undefined ? '' : pin.text
  const [t, set] = useState(at)
  const player = useTransport(t, rig.duration, set)
  const [clip, loop] = useState<{ begin: number; end: number; started: boolean } | null>(null)
  const now = player.t
  const live = rig.solve(saved.values, now)
  const mark = (u: number) => station(d.skill, ev.a, u)
  const seek = (u: number) => {
    loop(null)
    player.seek(u)
  }
  const replay = (u: number) => {
    const begin = Math.max(0, Math.min(0.88, u - 0.06))
    player.seek(begin)
    player.speed(0.25)
    loop({ begin, end: Math.min(1, begin + 0.12), started: false })
  }
  useEffect(() => {
    if (!clip) return
    if (!clip.started) {
      loop({ ...clip, started: true })
      player.play()
    } else if (now >= clip.end) {
      player.seek(clip.end)
      loop(null)
    } else if (!player.playing) loop(null)
  }, [clip, player.playing, now])
  const reverse = () => {
    loop(null)
    player.speed(-player.rate)
    if (!player.playing && ((player.rate > 0 && now === 0) || (player.rate < 0 && now === 1)))
      player.seek(1 - now)
  }
  const done = player.rate > 0 ? now >= 1 : now <= 0
  return (
    <section className="stack">
      <h4>
        {ev.moment.label} · {mark(ev.moment.at)}
      </h4>
      <p>{ev.moment.detail}</p>
      <MetricList result={live} />
      <p>{live.description}</p>
      <div className="stack-tight">
        <label className="field">
          Saved run position · {mark(now)}
          <input
            type="range"
            min={0}
            max={1}
            step=".0001"
            value={now}
            aria-label="Saved run position"
            aria-valuetext={mark(now)}
            onChange={(e) => seek(e.currentTarget.valueAsNumber)}
          />
        </label>
        <div className="between">
          <div className="actions">
            <button
              type="button"
              className="secondary"
              onClick={() => {
                loop(null)
                player.toggle()
              }}
            >
              {player.playing ? 'Pause saved run' : done ? 'Replay full run' : 'Play saved run'}
            </button>
            <button type="button" className="link" aria-pressed={player.rate < 0} onClick={reverse}>
              Reverse saved run
            </button>
          </div>
          <Select<number>
            label="Saved run speed"
            value={Math.abs(player.rate)}
            options={[
              [0.25, '¼×'],
              [0.5, '½×'],
              [1, '1×'],
              [2, '2×'],
            ]}
            set={(n) => {
              loop(null)
              player.speed(Math.sign(player.rate) * n)
            }}
          />
        </div>
      </div>
      <div className="actions">
        <button type="button" className="link" onClick={() => seek(ev.moment.at)}>
          Show decision reading
        </button>
        <button type="button" className="link" onClick={() => replay(ev.moment.at)}>
          Replay the decision
        </button>
      </div>
      {clip && (
        <small role="status">
          Short replay · {mark(clip.begin)} to {mark(clip.end)} at quarter speed
        </small>
      )}
      <div className="stack-tight">
        <label className="field">
          {ev.a.feasible ? 'What would you measure on the real machine?' : 'Why did this design fail?'}
          <textarea
            rows={2}
            maxLength={6000}
            value={text}
            onFocus={() => seek(now)}
            onChange={(e) => store(failureNote(saved, frame ?? now, e.target.value))}
          />
        </label>
        {frame === undefined ? (
          <small>Write a note at a useful reading. Your notebook will return to that frame.</small>
        ) : (
          <>
            <small>Saved at {mark(frame)}. The submitted review stays unchanged.</small>
            <div className="actions">
              <button type="button" className="link" onClick={() => seek(frame)}>
                Show noted reading
              </button>
              <button type="button" className="link" onClick={() => replay(frame)}>
                Replay noted reading
              </button>
              <button
                type="button"
                className="link"
                onClick={() => {
                  seek(now)
                  store(failureNote(saved, now, text))
                }}
              >
                Move note to this reading
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

function ChangedResult({saved}:{saved:Saved}){
  const changes=replayChanges(saved)
  if(!changes.length)return null
  return <div className="stack-tight inkline">
    <strong>The current calculation gives a different result.</strong>
    <p>Your saved answers and settings are intact. This replay checks them with the current model.</p>
    <div className="scroll">
      <table aria-label="Checks that changed">
        <thead><tr><th scope="col">Check</th><th scope="col">When saved</th><th scope="col">Now</th></tr></thead>
        <tbody>{changes.map(c=><tr key={c.check}>
          <th scope="row">{c.check}</th><td>{c.original?'Pass':'Revise'}</td><td>{c.current?'Pass':'Revise'}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </div>
}

function Summary({ saved, which, rig }: { saved: Saved; which: string; rig: Rig }) {
  const { record: d, evaluation: ev, assessment: s } = saved
  return (
    <div className="stack-tight">
      <h4>
        {which} · {d.twist ? 'Changed requirement' : 'Original brief'}
      </h4>
      <small>
        {shortDate(saved.at)} · {ev.a.feasible ? 'Pass' : 'Revise'}
      </small>
      <ChangedResult saved={saved}/>
      <p>{controls(rig, saved.values)}</p>
      <p>{ev.a.reason}</p>
      {s ? (
        <small>
          Evidence {checked(s)}/3 · {s.answer.choice ? labels[s.answer.choice] : 'No recommendation'} ·{' '}
          {s.supported ? 'With feedback or examples' : 'First pass'}
        </small>
      ) : (
        <small>Saved before the evidence checks.</small>
      )}
    </div>
  )
}

function Compare({ saved, first, rig }: { saved: Saved; first: Saved; rig: Rig }) {
  const same = first.record.id === saved.record.id
  const changed = first.record.twist !== saved.record.twist
  const carried = changed
    ? trial(rig, transfer(rig, first.values, saved.record.twist), saved.record.twist)
    : undefined
  return (
    <section className="stack sub-rule">
      <h3 id="design-comparison" tabIndex={-1}>
        Compare with the first design
      </h3>
      {same ? (
        <p>This is the first submission for this machine. Save another design to compare them.</p>
      ) : (
        <>
          <div className="review-questions">
            <Summary saved={first} which="First" rig={rig} />
            <Summary saved={saved} which="Selected" rig={rig} />
          </div>
          {carried && (
            <div className="stack-tight">
              <p>
                These runs used different requirements. The middle column keeps your first choices and changes
                only the conditions fixed by the selected brief.
              </p>
              <p className="inkline">
                <b>First choices under the selected brief · {carried.feasible ? 'Pass' : 'Revise'}</b> ·{' '}
                {carried.reason}
              </p>
              {rig.id === '11-04' && (
                <small>
                  This comparison carries over the entered convection coefficient. A new airflow condition
                  needs its own measurement.
                </small>
              )}
            </div>
          )}
          <Differences
            before={first.evaluation.a.result}
            between={carried?.result}
            after={saved.evaluation.a.result}
            caption="Complete runs at their final positions"
            headings={['First', 'Selected']}
          />
          <Link href={address(first.record)}>Inspect the first submission</Link>
        </>
      )}
    </section>
  )
}

export function Replay({
  saved,
  rig,
  first,
  at,
  copy,
}: {
  saved: Saved
  rig: Rig
  first: Saved
  at: number
  copy: () => void
}) {
  const { record: d, evaluation: ev, assessment: s } = saved
  const run = useVault().get<SavedRun>('run:' + d.run)
  const linked = run && run.id === d.run && run.skill === d.skill && same(run.values, saved.values)
  return (
    <section className="flow head-rule">
      <div className="stack-tight">
        <h3 id="design-replay" tabIndex={-1} className="break-word">
          Saved review · {d.title}
        </h3>
        <small>
          {shortDate(saved.at)} · {ev.a.feasible ? 'Meets the constraints' : 'Needs revision'}
        </small>
        {s && <small>{s.version === 1
          ? 'B follows the original comparison for these settings.'
          : 'This review uses both setups as saved.'}</small>}
        <ChangedResult saved={saved}/>
        <p>{d.twist ? rig.challenge!.twist : rig.challenge!.brief}</p>
        {d.twist && (
          <Fold title="Original requirements for this saved review">
            <p>{rig.challenge!.brief}</p>
          </Fold>
        )}
        <p className="caption">{controls(rig, saved.values)}</p>
        <p className="inkline">{ev.a.reason}</p>
        <div className="actions">
          <Link href={address(d, true)}>Compare with the first design</Link>
          {linked && <Link href={'/lab/' + d.skill + '?run=' + d.run}>Replay in the lab</Link>}
          <button type="button" className="link" onClick={copy}>
            Use these settings for a new trial
          </button>
        </div>
      </div>
      <Timeline saved={saved} rig={rig} at={at} />
      {s ? (
        <Checks ev={ev} score={s} rig={rig} />
      ) : (
        <p>
          This review predates the evidence checks. Its saved run and written reasoning are still available.
        </p>
      )}
      <Fold title="Submitted reasoning">
        <div className="stack">
          {questions.map(([k, p]) => (
            <div key={k} className="stack-tight">
              <b>{p}</b>
              <p style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                {d[k] || 'No response recorded.'}
              </p>
            </div>
          ))}
          <small>
            {d.checked ? 'Self-reviewed by the learner.' : 'No self-review recorded.'} The writing carries no
            automatic grade.
          </small>
        </div>
      </Fold>
      <Compare saved={saved} first={first} rig={rig} />
    </section>
  )
}
