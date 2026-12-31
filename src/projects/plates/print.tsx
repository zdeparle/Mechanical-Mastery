import { memo, useMemo } from 'react'
import { printRun } from '../ghost'
import {
  Arrow,
  Bolt,
  Marks,
  Word,
  count,
  gray,
  ink,
  move,
  oxide,
  paper,
  px,
  red,
  teal,
  useEtching,
  wash,
  type MachineProps,
} from './engraving'

const start = 352
const width = 528
const base = 346
const vertical = (2 * width) / 12
const stepCount = 480
type Trial = ReturnType<typeof printRun>

/** The front edge is a sampled section of the actual scan. A true
 * vertical wall at the return belongs only to the intended profile. */
export function sectionOf(q: Trial) {
  const vertices = count(stepCount + 1).map((i) => {
    const point = q.edge((0.12 * i) / stepCount)
    return {
      x: px(start + (width * point.distance) / 12),
      y: px(base - point.actual * vertical),
      error: point.error,
    }
  })
  const outline = vertices.map((p) => p.x + ' ' + p.y)
  const curve = 'M' + outline.join('L')
  const back = vertices
    .map((p) => px(p.x + 15) + ' ' + px(p.y - 35))
    .reverse()
    .join('L')
  const target =
    'M' +
    (start - 31) +
    ' ' +
    base +
    'H' +
    start +
    'v-' +
    0.4 * vertical +
    (q.gap ? 'h' + (width * q.gap) / 0.12 + 'v' + 0.4 * vertical : '') +
    'H' +
    (start + width + 33)
  return { vertices, curve, top: curve + 'L' + back + 'z', target }
}

const Rail = memo(function Rail() {
  const f = useEtching()
  return (
    <g strokeWidth="2.2" fill={paper}>
      <Marks id={f.id} />
      <path d="M293 49l17 -13h615l17 13v77l-19 12H293z" fill={f.line} />
      <path d="M293 49h632v89H293z" fill={paper} />
      <path d="M309 65h593v49H309z" fill={f.dark} />
      <path d="M307 73h601v24H307z" fill={f.thread} />
      <path d="M307 94h601v5H307z" fill={ink} opacity=".7" />
      <path d="M307 77h601" fill="none" strokeWidth="3" stroke={paper} />
      <path d="M324 63h566v-8H324zM324 124h566v-9H324z" fill={f.light} />
      {count(12).map((i) => (
        <g key={i}>
          <Bolt x={349 + i * 47} y={59} r={3.75} />
          <Bolt x={349 + i * 47} y={120} r={3.75} />
        </g>
      ))}
      {[286, 895].map((x) => (
        <g transform={move(x, 0)} key={x}>
          <path d="M0 43l10 -9h36v91l-8 10H0z" fill={f.cross} />
          <path d="M0 43h38v92H0z" fill={f.light} />
          <path d="M4 68h30v44H4z" fill={f.line} />
          <path d="M6 71h7v37H6zM25 71h6v37h-6z" fill={ink} />
          <Bolt x={19} y={56} r={7} />
          <Bolt x={19} y={123} r={7} />
        </g>
      ))}
      <path d="M309 139h609" strokeWidth="2" />
      <path d="M294 456h635l13 13v28H299l-15 -14v-13z" fill={f.line} />
      <path d="M284 470h658v27H284z" fill={paper} />
      <path d="M305 496v14h86v-14m446 0v14h86v-14" fill={f.dark} />
      <path d="M344 477h537v12H344z" fill={f.dark} />
      {count(10).map((i) => (
        <path d={'M' + (362 + i * 55) + ' 478v10h8v-10'} fill={paper} key={i} />
      ))}
      <Bolt x={310} y={483} r={8} />
      <Bolt x={917} y={483} r={8} />
      <path d="M294 515H473M778 515H941" strokeWidth="2" />
      <path d="M294 522H360M877 521H928" strokeWidth="1" />
    </g>
  )
})

function Surface({ q }: { q: Trial }) {
  const f = useEtching()
  const { vertices, curve, top, target } = useMemo(() => sectionOf(q), [q])
  const end = vertices[stepCount]
  return (
    <g strokeWidth="2" fill={paper}>
      <Marks id={f.id} />
      <path
        d={'M315 346h37v109h-37zM' + end.x + ' ' + end.y + 'l15 -35v' + (455 - end.y) + 'l-15 35z'}
        fill={f.cross}
      />
      <path d="M315 346l15 -35h37l-15 35z" fill={f.light} />
      <path d={curve + 'V455H' + start + 'z'} fill={f.light} />
      <path d={top} fill={paper} strokeWidth="1.6" />
      {vertices.map((p, i) => {
        if (i % 2 !== 1) return null
        const slope = vertices[i + 1].y - vertices[i - 1].y
        return (
          <path
            d={'M' + p.x + ' ' + p.y + 'l15 -35'}
            key={i}
            strokeWidth={px(Math.min(2.3, 0.5 + Math.abs(slope) * 0.18))}
            stroke={slope > 0 ? ink : gray}
            opacity={slope > 0.5 ? 0.75 : 0.43}
          />
        )
      })}
      <path d={curve} fill="none" strokeWidth="4.5" stroke={oxide} />
      <path d={target} fill="none" strokeWidth="2.7" stroke={teal} strokeDasharray="7 7" />
      <path d="M305 443h591l13 -6v16l-13 13H305z" fill={f.dark} />
      <path d="M305 453h590v13H305z" fill={wash} />
      {count(12).map((i) => (
        <Bolt key={i} x={322 + 49 * i} y={459} r={4} />
      ))}
      <g className="plate-measure">
        <path d="M352 396v33M880 396v33" stroke={gray} strokeWidth="1.3" />
        <Arrow x={557} y={416} X={352} Y={416} w={1.7} />
        <Arrow x={675} y={416} X={880} Y={416} w={1.7} />
        <rect x={558} y={398} width={116} height={34} fill={paper} stroke="none" />
        <Word x={616} y={424}>
          12.0 mm
        </Word>
      </g>
    </g>
  )
}

function Letter({ q }: { q: Trial }) {
  const f = useEtching()
  const stem = q.gap ? 30 : 58
  const rim = 46 + stem
  const marks = useMemo(() => sectionOf(q).vertices.filter((_, i) => i % 4 === 2), [q])
  return (
    <g strokeWidth="2.1">
      <Marks id={f.id} />
      <g transform="matrix(.94 .16 -.16 1 67 83)">
        <path d="M-2 0h230v294l-8 12H-10V12z" fill={f.line} />
        <path d="M-1 280h226l-4 26h-231v-20z" fill={f.cross} />
        <path d="M0 0h228v288H0z" fill={f.light} strokeWidth="3" />
        <path d="M8 8h212v272H8z" fill={paper} strokeWidth="1.25" />
        <path d={'M39 44H194v33H' + (rim - 6) + 'v46H166v36H' + (rim - 6) + 'v91H39z'} fill={f.cut} />
        <path d={'M46 29h154v34H' + rim + 'v46H172v35H' + rim + 'v92H46z'} fill={red} strokeWidth="3" />
        <path
          d={'M' + rim + ' 144h' + (172 - rim) + 'l-6 15H' + rim + 'M46 236h' + stem + 'l-7 14H39z'}
          fill={f.line}
          strokeWidth="1.45"
        />
        <path d={'M46 236l-7 14V42l7 -13zM' + rim + ' 63l-6 14H194l6 -14z'} fill={f.cut} />
        <path d="M51 229V34h142M52 113h112" stroke={paper} strokeWidth="1.6" fill="none" />
        {marks.map(({ error }, i) => {
          const x = 46 + i * 1.18
          return (
            <path
              key={i}
              d={'M' + px(x) + ' 176v44'}
              strokeWidth="1.1"
              stroke={error < 0 ? ink : x > rim ? gray : paper}
              opacity={Math.min(0.78, Math.abs(error) * 2.6)}
            />
          )
        })}
        <path d="M20 198H198" stroke={ink} strokeWidth="1.8" strokeDasharray="5 4" />
        <Arrow x={161} y={198} X={205} Y={198} head={14} w={2} />
        <ellipse cx="50" cy="198" rx="37" ry="37" fill="none" strokeWidth="2.4" />
        {[
          [21, 21],
          [206, 21],
          [206, 266],
          [21, 266],
        ].map(([x, y]) => (
          <Bolt key={x + ',' + y} x={x} y={y} r={6} />
        ))}
      </g>
      <path d="M107 281L331 311M106 317L315 346" strokeDasharray="7 6" strokeWidth="1.6" fill="none" />
      <g className="plate-measure">
        <Word x={29} y={43} color={oxide} align="start" size={20}>
          RAISED LETTER
        </Word>
        <Word x={29} y={70} color={gray} align="start" size={18}>
          Detail of stroke
        </Word>
        <path d="M31 450h33" strokeWidth="4" stroke={oxide} />
        <path d="M31 482h33" strokeDasharray="7 6" strokeWidth="3" stroke={teal} />
        <Word x={78} y={457} align="start">
          Cut edge
        </Word>
        <Word x={78} y={489} align="start">
          Target
        </Word>
        <Word x={28} y={523} size={18} color={gray} align="start">
          Height shown ×2
        </Word>
      </g>
    </g>
  )
}

function Tool({ x, y, adapter }: { x: number; y: number; adapter: boolean }) {
  const f = useEtching()
  return (
    <g transform={move(x, 0)} strokeWidth="2.35">
      <Marks id={f.id} />
      <path d="M-44 31l12 -13H52l9 12v119l-18 15h-87z" fill={f.line} />
      <path d="M-46 29h96v134h-96z" fill={wash} strokeWidth="3" />
      <path d="M-46 139h95v22h-95z" fill={f.cross} />
      <path d="M-30 154h62v54h-62z" fill={f.dark} />
      <g transform={move(0, y)}>
        <path d="M-12 0v-238h24V0z" fill={f.thread} />
        <path d="M-17 -145h34v76h-34z" fill={f.line} />
        <path d="M-17 -119h34v31h-34z" fill={paper} />
        <path d="M-18 -90h36v24l-5 11h-26l-5 -11z" fill={f.dark} />
        <path d="M-13 -55h26v22l-8 10h-10l-8 -10z" fill={wash} />
        <path d="M-10 -52h6v27l-6 -8zM8 -52h4v17L8 -28z" fill={f.line} />
        <path d="M-5 -23h10v12L0 0l-5 -11z" fill={ink} />
        <path d="M-3 -24l1 12" stroke={paper} strokeWidth="1.25" />
      </g>
      <path d="M-27 22h54v136l-7 11h-40l-7 -11z" fill={f.line} />
      <path d="M-20 27h40v111h-40z" fill={paper} />
      <path d="M-21 41h42v70h-42z" fill={f.dark} />
      {count(6).map((i) => (
        <path d={'M-18 ' + (49 + i * 10) + 'h36'} key={i} stroke={paper} strokeWidth="4" />
      ))}
      {[-36, 37].map((n) => (
        <g key={n}>
          {[43, 127, 150].map((yy) => (
            <Bolt x={n} key={yy} y={yy} r={6} />
          ))}
        </g>
      ))}
      <path d="M-30 169h60v35h-60z" fill={red} />
      <path d="M-22 177h44v19h-44z" fill={f.cut} />
      {[-19, 19].map((n) => (
        <Bolt x={n} y={187} r={6} key={n} />
      ))}
      <path d="M-25 204h50v12h-50z" fill={paper} />
      {adapter && <path d="M-34 204h68v26h-68z" fill={f.cross} />}
    </g>
  )
}

const Still = memo(function Still({ q }: { q: Trial }) {
  return (
    <>
      <Letter q={q} />
      <Rail />
      <Surface q={q} />
    </>
  )
})

export function PrintPlate({ v, revised, t }: MachineProps) {
  const q = useMemo(() => printRun(v, revised), [v, revised])
  const point = q.edge(t * 0.12)
  const x = start + (width * point.distance) / 12,
    y = base - vertical * point.actual
  return (
    <g fill={paper} stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <Still q={q} />
      <path d={'M' + x + ' ' + (y + 4) + 'V397'} stroke={oxide} strokeDasharray="4 4" strokeWidth="1.8" />
      <Tool x={x} y={y} adapter={revised} />
      <circle cx={x} cy={y} r="5" fill={oxide} stroke={paper} strokeWidth="1.6" />
    </g>
  )
}
