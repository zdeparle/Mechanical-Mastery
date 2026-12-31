import { memo, useMemo, useState } from 'react'
import { Expand, ZoomIn, ZoomOut } from 'lucide-react'
import { digits } from '../../rigs/format'
import { Modal, useSize } from '../../ui/base'
import type { Case, ProjectKey, Values } from '../types'
import { lift } from '../rover'
import { cameraTest } from '../cooling'
import { printRun } from '../ghost'
import { CameraPlate } from './camera'
import { PrintPlate } from './print'
import { LiftPlate } from './lift'
import { Traces, traceFor, views, traceName } from './traces'
import type { MachineProps } from './engraving'

// The vault writes every keystroke of a learner's explanation. Keep
// those edits independent of path generation and SVG reconciliation.
const plates = { rover: memo(LiftPlate), ghost: memo(PrintPlate), cooling: memo(CameraPlate) }
const Plot = memo(Traces)
const captions = {
  rover:
    'The trolley stays at midspan. The bend is enlarged 25 times. Cable travel uses the scale of the rail.',
  ghost:
    'The tool cuts across the upright of the F. Compare the red edge with the dashed target. Height is enlarged twofold.',
  cooling:
    'Heat crosses the sealed case to the fins. The fan moves room air outside the camera. Blade motion is illustrative.',
}

export type StudioProps = MachineProps & { id: ProjectKey }

function description({ id, v, revised, t }: StudioProps) {
  if (id === 'rover') {
    const q = lift(v.section, revised, t)
    return 'Sag ' + digits(q.sag, 3) + ' mm · Lift ' + digits(q.travel * 1000, 1) + ' mm'
  }
  if (id === 'ghost') {
    const { actual, distance } = printRun(v, revised).edge(t * 0.12)
    return digits(distance, 3) + ' mm across · ' + digits(actual, 4) + ' mm high'
  }
  const q = cameraTest(v, revised)
  const reading = q.at(t * 1800)
  return (
    'Module ' +
    digits(reading.module, 2) +
    ' °C · Sink ' +
    digits(reading.sink, 2) +
    ' °C · ' +
    digits(q.flow * 1000, 2) +
    ' L/s'
  )
}

export function Plate({
  studio,
  view,
  mini = false,
  label,
  staticPlot = false,
}: {
  studio: StudioProps
  view: number
  mini?: boolean
  label: string
  staticPlot?: boolean
}) {
  const [ref, size] = useSize<HTMLDivElement>()
  const compact = size.width > 0 && size.width <= 490
  const small = !!view && compact
  const crop = compact && !view && studio.id === 'rover'
  const Machine = plates[studio.id]
  return (
    <div className={'project-plate' + (mini ? ' project-mini' : '')} ref={ref}>
      <svg
        role={mini ? undefined : 'img'}
        aria-hidden={mini || undefined}
        aria-label={mini ? undefined : label}
        viewBox={small ? '0 0 600 540' : crop ? '0 32 738 492' : '0 0 960 540'}
        focusable="false"
      >
        {view ? (
          <Plot {...studio} small={small} view={view} staticPlot={staticPlot} />
        ) : (
          <Machine {...studio} />
        )}
      </svg>
    </div>
  )
}

export function Preview({ c }: { c: Case }) {
  return <Plate studio={{ id: c.id, v: c.start, revised: false, t: 1 }} view={0} label={c.title} mini />
}

export function Illustration({ c, v, t, pause }: { c: Case; v: Values; t: number; pause: () => void }) {
  const [view, choose] = useState(0)
  const [expanded, enlarge] = useState(false)
  const [zoom, setZoom] = useState(false)
  const studio = { id: c.id, v, revised: c.revised, t }
  const title = traceName(c.id, view)
  // Static notes for the analytic views do not depend on the frame.
  const note = useMemo(() => (view ? traceFor(c.id, v, c.revised, view).note : captions[c.id]), [c, v, view])
  const reading = useMemo(() => (view ? '' : description(studio)), [c, v, t, view])
  const art = <Plate studio={studio} view={view} label={title + '. ' + note + ' ' + reading} />
  const legend = (
    <figcaption className="project-legend">
      {reading && <span className="mono project-reading">{reading}</span>}
      {reading && (
        <span className="project-caption-short">
          {c.id === 'rover'
            ? 'Bend shown ×25.'
            : c.id === 'ghost'
              ? 'Red edge, dashed target. Height shown ×2.'
              : 'The fan moves air outside the sealed camera.'}
        </span>
      )}
      <span className={reading ? 'project-caption-long' : undefined}>{note}</span>
    </figcaption>
  )
  return (
    <>
      <div className="project-switches">
        <div className="project-modes" role="group" aria-label="View the model">
          {views[c.id].map((name, i) => (
            <button key={name} type="button" aria-pressed={view === i} onClick={() => choose(i)}>
              {name}
            </button>
          ))}
        </div>
        <button
          className="icon"
          type="button"
          aria-label="Enlarge figure"
          onClick={() => {
            pause()
            setZoom(false)
            enlarge(true)
          }}
        >
          <Expand size={20} />
        </button>
      </div>
      <figure className="project-figure">
        {art}
        {legend}
      </figure>
      {expanded && (
        <Modal title={title + ' · ' + c.title} close={() => enlarge(false)} wide>
          <div className="stack-tight">
            <div className="row">
              <button type="button" className="subtle" data-initial-focus onClick={() => setZoom(!zoom)}>
                {zoom ? (
                  <>
                    <ZoomOut size={18} />
                    Fit to window
                  </>
                ) : (
                  <>
                    <ZoomIn size={18} />
                    Zoom in
                  </>
                )}
              </button>
              {zoom && <small>Scroll the drawing or use the arrow keys inside it.</small>}
            </div>
            <figure className="project-figure">
              <div
                className={'project-zoom' + (zoom ? ' project-zoom-in' : '')}
                role={zoom ? 'region' : undefined}
                tabIndex={zoom ? 0 : undefined}
                aria-label={zoom ? 'Magnified figure' : undefined}
              >
                {art}
              </div>
              {legend}
            </figure>
          </div>
        </Modal>
      )}
    </>
  )
}

export function ReleasePlot({ v }: { v: Values }) {
  return (
    <Plate
      studio={{ id: 'ghost', v, revised: false, t: 0 }}
      view={2}
      label="Positive and negative crests of the simulated release and your fit. Use the values below to compare their timing and height."
      staticPlot
    />
  )
}

/** Keep the constraint that was actually crossed in view during a lift.
 * Near a change of state, do not let display rounding imply equality. */
export function LiftLimits({ v, revised, t }: MachineProps) {
  const q = lift(v.section, revised, t)
  const checks = [
    { name: 'Stress', limit: 30, value: q.stress, ok: q.stressOk, unit: 'MPa' },
    { name: 'Sag', limit: 2, value: q.sag, ok: q.sagOk, unit: 'mm' },
  ]
  return (
    <dl className="project-limits">
      {checks.map(({ name, limit, value, ok, unit }) => {
        const reading = digits(value, 3)
        return (
          <div key={name} data-over={!ok}>
            <dt>
              {name} · {ok ? 'within limit' : 'over limit'}
            </dt>
            <dd>
              {!ok && Number(reading) === limit ? '>' : ''}
              {reading} {unit}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
