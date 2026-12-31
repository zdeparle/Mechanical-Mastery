import { useEffect, useImperativeHandle, useMemo, useState, type ReactNode, type RefObject } from 'react'
import { Play, Pause, RotateCcw } from 'lucide-react'
import { useSaved } from '../core/vault'
import { Select, useTransport, type Transport } from '../ui/controls'
import { Illustration, LiftLimits } from './plates'
import type { Case, Report, Values } from './types'
import type { Submission } from './review'
import { Metrics } from './readouts'
import { clipWindow, physicalTime, pinAt, pinId, readPin } from './timeline'

type ReplayProps = {
  c: Case
  report: Report
  baseline?: Report
  value: number
  onStop?: (t: number) => void
  review?: Submission
  cursor?: RefObject<Transport | null>
  recordKey?: string
  main?: boolean
  v: Values
  opening?: ReactNode
  setup?: ReactNode
}

type PinProps = {
  review: Submission
  report: Report
  t: number
  seek: (to: number) => void
  clip: (at: number) => void
}
function ReplayNote({ review, report, t, seek, clip }: PinProps) {
  const [stored, set] = useSaved('note:' + pinId(review), pinAt(review, report, review.draft.t, ''))
  const pinned = readPin(review, stored, report)
  const text = pinned === undefined ? '' : stored.text
  const update = (value: string, at: number) => set(pinAt(review, report, at, value))
  const time = pinned === undefined || !text ? undefined : pinned
  return (
    <div className="stack-tight sub-rule">
      <label className="field">
        {review.score.feasible ? 'What would you verify on the machine?' : 'Why did this trial fail?'}
        <textarea
          rows={3}
          maxLength={6000}
          value={text}
          onFocus={() => seek(t)}
          onChange={(e) => update(e.target.value, time ?? t)}
        />
      </label>
      {time === undefined ? (
        <small>
          Pause at a useful reading and write a note. It will reopen at this instant from your notebook.
        </small>
      ) : (
        <>
          <small>
            Saved at {physicalTime(report, time)}. Changes to this note leave your submitted review intact.
          </small>
          <div className="actions">
            <button type="button" className="link" onClick={() => seek(time)}>
              Show noted frame
            </button>
            <button type="button" className="link" onClick={() => clip(time)}>
              Replay noted moment
            </button>
            <button
              type="button"
              className="link"
              onClick={() => {
                seek(t)
                update(text, t)
              }}
            >
              Move note to this frame
            </button>
          </div>
        </>
      )}
    </div>
  )
}

/** All controls share one physical clock. Bounded replays stop automatically
 * and never start on arrival, including when opened from a timestamped note.
 */
export function Frame({
  c,
  report,
  baseline,
  value,
  onStop,
  review,
  cursor,
  main,
  recordKey,
  v,
  opening,
  setup,
}: ReplayProps) {
  const [local, setLocal] = useState(value)
  // Saved reviews and worked examples have local clocks. Only a working
  // draft owns a deferred, profile-bound cursor write on navigation.
  const player = useTransport(onStop ? value : local, c.playSeconds, onStop ?? setLocal, onStop && recordKey)
  const [clip, setClip] = useState<{ start: number; end: number; ready: boolean } | null>(null)
  // A named jump is deliberate. Leave the live region quiet while the
  // transport plays or the learner uses the slider's own value feedback.
  const [jump, setJump] = useState<{ at: number; name: string; report: Report } | null>(null)
  const t = player.t
  useImperativeHandle(cursor, () => player, [player])
  const seek = (at: number, name?: string) => {
    setClip(null)
    setJump(c.id === 'ghost' && name ? { at, name, report } : null)
    player.seek(at)
  }
  const begin = (at: number) => {
    setJump(null)
    const window = clipWindow(at)
    player.seek(window.start)
    player.speed(0.25)
    setClip({ ...window, ready: false })
  }
  useEffect(() => {
    if (!clip) return
    if (!clip.ready) {
      // Commit forward direction before playing from the left endpoint.
      setClip({ ...clip, ready: true })
      player.play()
    } else if (t >= clip.end) {
      player.seek(clip.end)
      setClip(null)
    } else if (!player.playing) setClip(null)
  }, [t, clip, player.playing])
  const reverse = () => {
    setClip(null)
    player.speed(-player.rate)
    if (!player.playing && ((player.rate > 0 && t === 0) || (player.rate < 0 && t === 1))) player.seek(1 - t)
  }
  const complete = player.rate > 0 ? t >= 1 : t <= 0
  const time = useMemo(() => physicalTime(report, t), [report, t])
  const readings = useMemo(() => report.live(t), [report, t])
  const old = useMemo(() => baseline?.live(t), [baseline, t])
  const Heading = opening ? 'h2' : 'h3'
  return (
    <section
      className="stack"
      style={{ width: '100%' }}
      aria-label={main ? 'Design replay' : 'Worked replay'}
    >
      <div className={'project-spread' + (opening ? ' project-opening' : '')}>
        {opening}
        <div className="project-view">
          <Heading
            className="project-replay-title mono"
            id={main ? 'project-replay' : undefined}
            tabIndex={main ? -1 : undefined}
          >
            Replay the test
          </Heading>
          <Illustration
            c={c}
            v={v}
            t={t}
            pause={() => {
              if (player.playing) player.pause()
            }}
          />
          <div
            className="project-scrub row"
            style={{ display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto' }}
            role="group"
            aria-label="Test replay"
          >
            <button
              className="icon"
              type="button"
              aria-label={player.playing ? 'Pause' : complete ? 'Replay' : 'Play'}
              onClick={() => {
                setClip(null)
                setJump(null)
                player.toggle()
              }}
            >
              {player.playing ? (
                <Pause fill="currentColor" />
              ) : complete ? (
                <RotateCcw />
              ) : (
                <Play fill="currentColor" />
              )}
            </button>
            <input
              type="range"
              style={{ minWidth: 0 }}
              min="0"
              max="1"
              step=".0001"
              aria-label="Test replay position"
              aria-valuetext={time}
              value={t}
              onChange={(e) => seek(e.currentTarget.valueAsNumber)}
            />
            <span className="mono">{time}</span>
          </div>
        </div>
        {setup && (
          <aside aria-label="Project settings" className="project-settings stack-tight">
            {setup}
          </aside>
        )}
        <div className="project-run stack-tight">
          <div className="project-speed row">
            <button type="button" className="link" aria-pressed={player.rate < 0} onClick={reverse}>
              Reverse replay
            </button>
            <Select<number>
              label="Replay speed"
              value={Math.abs(player.rate)}
              set={(n) => {
                setClip(null)
                player.speed(Math.sign(player.rate) * n)
              }}
              options={[
                [0.25, '¼×'],
                [0.5, '½×'],
                [1, '1×'],
                [2, '2×'],
              ]}
            />
          </div>

          <small>{c.trace(c.playSeconds / Math.abs(player.rate))}</small>
          {c.id === 'rover' && <LiftLimits v={v} revised={c.revised} t={t} />}
        </div>
      </div>
      <div className="project-readings stack">
        <Metrics now={readings} base={old} />
        <p className="inkline">{report.caption(t)}</p>
        {c.id === 'ghost' && (
          <span className="sr" role="status" aria-atomic="true">
            {jump && jump.report === report && jump.at === t && !player.playing
              ? `${jump.name} · ${time}. ${report.caption(t)}`
              : ''}
          </span>
        )}
        {baseline && <p className="caption">Baseline at the same time · {baseline.caption(t)}</p>}
      </div>
      <div className="actions">
        {report.events?.map(([at, name]) => (
          <button type="button" key={name} className="link" onClick={() => seek(at, name)}>
            {name}
          </button>
        ))}
      </div>
      {main && (
        <div className="stack-tight">
          <div className="actions">
            <button
              type="button"
              className="secondary"
              onClick={() => seek(report.decision.at, 'Decisive frame')}
            >
              Inspect decisive frame
            </button>
            <button type="button" className="link" onClick={() => begin(t)}>
              Replay around this frame
            </button>
          </div>
          {clip && (
            <small role="status">
              Short replay · {physicalTime(report, clip.start)} to {physicalTime(report, clip.end)} at quarter
              speed
            </small>
          )}
          {review && <ReplayNote review={review} report={report} t={t} seek={seek} clip={begin} />}
        </div>
      )}
    </section>
  )
}
