import { useMemo } from 'react'
import { cameraTest } from '../cooling'
import { fitRelease, printRun } from '../ghost'
import { lift } from '../rover'
import { digits, readable } from '../../rigs/format'
import type { ProjectKey, Values } from '../types'
import { Word, count, gray, ink, oxide, paper, px, rule, teal, type MachineProps } from './engraving'

export const views = {
  rover: ['Hoist', 'Loads', 'Limits'],
  ghost: ['Cutter', 'Cut edge', 'Release'],
  cooling: ['Camera', 'Heating', 'Air path'],
} as const

/** The abscissa is a fraction of the labeled x-axis. Passing a sample
 * array preserves corners and intentional jumps at an exact instant. */
type Pair = [number, number]
type Trace = {
  label: string
  points: Pair[]
  at: (u: number) => number
}
type Axes = {
  yUnit: string
  xUnit: string
  maxX: number
  minY: number
  maxY: number
  series: Trace[]
  note: string
  marker?: number
  limit?: number
  limitLabel?: string
  xDigits?: number
  yDigits?: number
  stopped?: boolean
}
const series = (label: string, fn: (u: number) => number, steps = 160, until = 1): Trace => {
  const points: Pair[] = count(steps + 1).map((i) => {
    const u = (until * i) / steps
    return [u, fn(u)]
  })
  return { label, points, at: fn }
}

/** Only live readings and explicitly stated limits are used here.
 * No answer key, worked designs, optimum, or fault flags are passed in. */
export function traceFor(id: ProjectKey, v: Values, revised: boolean, view: number): Axes {
  if (id === 'rover') {
    const measure = (u: number) => lift(v.section, revised, u)
    if (view === 1)
      return {
        xUnit: 'Time (s)',
        maxX: 1,
        xDigits: 2,
        yUnit: 'Force (N)',
        minY: 1200,
        maxY: 2400,
        series: [
          series('Trolley load', (u) => measure(u).P, 4),
          series('Line tension', (u) => measure(u).tension, 4),
        ],
        note: 'The two forces differ by the weight of the stationary trolley. Both are shown in newtons.',
      }
    return {
      xUnit: 'Time (s)',
      maxX: 1,
      xDigits: 2,
      yUnit: 'Use of limit (%)',
      minY: 40,
      maxY: 120,
      series: [
        series('Bending', (u) => (100 * measure(u).stress) / 30, 4),
        series('Sag', (u) => (100 * measure(u).sag) / 2, 4),
      ],
      limit: 100,
      limitLabel: '100% limit',
      note: 'Each line shows the share of its own allowance. At 100%, bending stress is 30 MPa or sag is 2.00 mm.',
    }
  }
  if (id === 'ghost') {
    if (view === 1) {
      const q = printRun(v, revised)
      const target: Pair[] = [
        [0, 0],
        [0, 0.4],
      ]
      if (revised) target.push([q.gap / 0.12, 0.4], [q.gap / 0.12, 0])
      target.push([1, revised ? 0 : 0.4])
      return {
        xUnit: 'Travel (mm)',
        maxX: 12,
        yUnit: 'Height (mm)',
        minY: revised ? -0.8 : 0,
        maxY: 0.8,
        yDigits: 2,
        series: [
          series('Tool', (u) => q.edge(u * 0.12).actual, 480),
          { label: 'Target', at: (u) => q.edge(u * 0.12).height, points: target },
        ],
        note: revised
          ? 'The intended height drops at 1.30 mm. The actual edge stays continuous as the return command begins.'
          : 'At this scale one millimeter along the surface takes ten milliseconds. The intended face is 0.400 mm high.',
      }
    }
    const s = fitRelease(v.fitHz, v.fitZ)
    return {
      xUnit: 'Time (ms)',
      maxX: 120,
      yUnit: 'Offset (mm)',
      minY: -0.4,
      maxY: 0.4,
      yDigits: 2,
      series: [
        {
          label: 'Record',
          points: s.samples.map((p) => [p.time / 0.12, p.actual]),
          at: (u) => s.at(u * 0.12).actual,
        },
        {
          label: 'Your fit',
          points: s.samples.map((p) => [p.time / 0.12, p.guess]),
          at: (u) => s.at(u * 0.12).guess,
        },
      ],
      note: 'A separate release starts at rest, 0.400 mm above equilibrium. Compare the timing and heights of matching crests.',
    }
  }
  const q = cameraTest(v, revised)
  if (view === 1) {
    return {
      xUnit: 'Time (min)',
      maxX: 30,
      xDigits: 1,
      yUnit: 'Temperature (°C)',
      minY: 30,
      yDigits: 1,
      maxY: Math.max(60, Math.ceil((q.module - 30) / 10) * 10 + 30),
      series: [series('Module', (u) => q.at(u * 1800).module), series('Sink', (u) => q.at(u * 1800).sink)],
      limit: 55,
      limitLabel: '55 °C limit',
      note: 'The replay ends at 30 minutes. Check the steady reading as well before deciding whether the camera can run continuously.',
    }
  }
  // q.curves is defined only on the nonnegative fan branch. End the
  // system trace at the top of the plot instead of clipping a steep line.
  if (!q.maxFlow)
    return {
      xUnit: 'Flow (L/s)',
      maxX: 1,
      xDigits: 2,
      yUnit: 'Pressure (Pa)',
      minY: 0,
      maxY: 1,
      yDigits: 2,
      series: [],
      marker: 0,
      stopped: true,
      note: 'With the fan off, forced flow and fan pressure are both zero. The sink still loses heat to the room by natural convection.',
    }
  const maxY = q.curves(0).fan
  const stop = Math.min(1, Math.sqrt(maxY / q.curves(q.maxFlow).system))
  return {
    xUnit: 'Flow (L/s)',
    maxX: q.maxFlow * 1000,
    xDigits: 2,
    yUnit: 'Pressure (Pa)',
    minY: 0,
    maxY,
    yDigits: maxY < 1 ? 3 : 2,
    series: [
      series('Fan', (u) => q.curves(u * q.maxFlow).fan),
      series('System', (u) => q.curves(u * q.maxFlow).system, 160, stop),
    ],
    marker: q.flow / q.maxFlow,
    note:
      'At ' +
      digits(1000 * q.flow, 3) +
      ' L/s both curves give ' +
      digits(q.head, 3) +
      ' Pa. This operating point is constant during the take. The axes rescale with fan speed.',
  }
}

export function traceName(id: ProjectKey, view: number) {
  return views[id][view] ?? views[id][0]
}

export type TraceProps = MachineProps & { id: ProjectKey; view: number; small: boolean; staticPlot?: boolean }

const tickText = (n: number, places = 0) => readable(n, places)
export function Traces({ id, v, revised, t, view, small, staticPlot = false }: TraceProps) {
  const a = useMemo(() => traceFor(id, v, revised, view), [id, v, revised, view])
  const w = small ? 600 : 960
  const left = small ? 90 : 105,
    right = w - 42,
    top = 99,
    bottom = 446
  const X = (u: number) => px(left + (right - left) * u)
  const Y = (n: number) => px(bottom - ((bottom - top) * (n - a.minY)) / (a.maxY - a.minY))
  const d = (points: Pair[]) => 'M' + points.map(([u, v]) => X(u) + ' ' + Y(v)).join('L')
  const colors = [oxide, teal]
  const marker = a.marker ?? t
  const ticks = small ? 4 : a.maxX === 1 ? 5 : 6
  const font = small ? 25 : 22
  const curves = useMemo(() => a.series.map((s) => d(s.points)), [a, small])
  const gap = small ? 268 : 235
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <Word x={small ? 14 : 28} y={small ? 36 : 58} size={font} align="start">
        {a.yUnit}
      </Word>
      {a.series.map((s, i) => {
        const x = w - 2 * gap + i * gap - (small ? 26 : 34)
        const y = small ? 69 : 52
        return (
          <g key={s.label}>
            <path
              d={'M' + x + ' ' + y + 'h39'}
              stroke={colors[i]}
              strokeWidth="5"
              strokeDasharray={i ? '8 6' : undefined}
            />
            <Word x={x + 50} y={y + 7} size={font} align="start" color={colors[i]}>
              {s.label}
            </Word>
          </g>
        )
      })}
      {count(5).map((i) => {
        const value = a.minY + ((a.maxY - a.minY) * i) / 4
        const y = Y(value)
        return (
          <g key={i}>
            <path
              d={'M' + (left - 6) + ' ' + y + 'H' + right}
              stroke={value === 0 ? ink : rule}
              strokeWidth={value === 0 ? 1.75 : 1}
            />
            <Word x={left - 13} y={y + 7} size={font - 1} align="end">
              {tickText(value, a.yDigits)}
            </Word>
          </g>
        )
      })}
      {count(ticks + 1).map((i) => {
        const x = X(i / ticks)
        return (
          <g key={i}>
            <path
              d={'M' + x + ' ' + top + 'V' + (bottom + 6)}
              stroke={rule}
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <Word x={x} y={bottom + 35} size={font - 1}>
              {tickText((a.maxX * i) / ticks, a.xDigits)}
            </Word>
          </g>
        )
      })}
      <Word x={(left + right) / 2} y={522} size={font}>
        {a.xUnit}
      </Word>
      <path d={'M' + left + ' ' + top + 'V' + bottom + 'H' + right} stroke={ink} strokeWidth="2.25" />
      {a.limit !== undefined && (
        <g>
          <path
            d={'M' + left + ' ' + Y(a.limit) + 'H' + right}
            stroke={ink}
            strokeDasharray="16 7 4 7"
            strokeWidth="2.35"
          />
          <g transform={small ? 'translate(349,29)' : 'translate(247,51)'}>
            <path d="M0 0h34" strokeWidth="2.5" stroke={ink} strokeDasharray="12 5 4 5" />
            <Word x={43} align="start" y={7} size={font - 1}>
              {a.limitLabel}
            </Word>
          </g>
        </g>
      )}
      {curves.map((path, i) => (
        <path
          d={path}
          key={i}
          strokeWidth={i ? 4 : 4.4}
          stroke={colors[i]}
          strokeDasharray={i ? '10 7' : undefined}
        />
      ))}
      {a.stopped ? (
        <g>
          <circle cx={left} cy={bottom} r="8" fill={oxide} />
          <Word x={(left + right) / 2} y={258} size={font + 6}>
            Fan stopped
          </Word>
          <Word x={(left + right) / 2} y={300} size={font} color={gray}>
            0 L/s · 0 Pa
          </Word>
        </g>
      ) : (
        !staticPlot && (
          <g>
            <path
              d={
                'M' +
                X(marker) +
                ' ' +
                (a.marker !== undefined ? Y(a.series[0].at(marker)) : top) +
                'V' +
                bottom
              }
              stroke={ink}
              strokeWidth="2.1"
              strokeDasharray="5 4"
            />
            {a.marker !== undefined && (
              <path
                d={'M' + left + ' ' + Y(a.series[0].at(marker)) + 'H' + X(marker)}
                stroke={ink}
                strokeWidth="2.1"
                strokeDasharray="5 4"
              />
            )}
            {a.series.map((s, i) => (
              <circle
                key={s.label}
                cx={X(marker)}
                cy={Y(s.at(marker))}
                r={i ? 6 : 9}
                fill={colors[i]}
                stroke={paper}
                strokeWidth="2.5"
              />
            ))}
          </g>
        )
      )}
    </g>
  )
}
